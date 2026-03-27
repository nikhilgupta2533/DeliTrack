package com.delitrack.service;

import com.delitrack.dto.response.OrderDTO;
import com.delitrack.entity.Order;
import com.delitrack.entity.OrderStatus;
import com.delitrack.mapper.OrderMapper;
import com.delitrack.repository.OrderRepository;
import com.delitrack.repository.UserRepository;
import com.delitrack.repository.RestaurantRepository;
import com.delitrack.repository.MenuItemRepository;
import com.delitrack.repository.DeliveryPartnerRepository;
import com.delitrack.dto.request.CreateOrderRequest;
import com.delitrack.dto.request.OrderItemRequest;
import com.delitrack.entity.User;
import com.delitrack.entity.Restaurant;
import com.delitrack.entity.DeliveryPartner;
import com.delitrack.entity.MenuItem;
import com.delitrack.entity.OrderItem;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class OrderService {

    @Autowired
    private OrderRepository orderRepository;

    @Autowired
    private OrderMapper orderMapper;

    @Autowired
    private OrderTrackingService orderTrackingService;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private RestaurantRepository restaurantRepository;

    @Autowired
    private MenuItemRepository menuItemRepository;

    @Autowired
    private DeliveryPartnerRepository deliveryPartnerRepository;

    public OrderDTO getOrderById(Long id) {
        Order order = orderRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Order not found: " + id));
        return orderMapper.toDto(order);
    }

    @Transactional
    public OrderDTO createOrder(CreateOrderRequest request) {
        Order order = new Order();

        User customer = userRepository.findById(request.getCustomerId())
                .orElseThrow(() -> new RuntimeException("Customer not found"));
        order.setCustomer(customer);

        Restaurant restaurant = restaurantRepository.findById(request.getRestaurantId())
                .orElseThrow(() -> new RuntimeException("Restaurant not found"));
        order.setRestaurant(restaurant);

        // Skip address for now since UI Mocks ID 1 which might not exist
        order.setDeliveryAddress(null);

        double totalAmount = 0.0;

        for (OrderItemRequest itemReq : request.getOrderItems()) {
            OrderItem item = new OrderItem();
            item.setOrder(order);

            MenuItem menuItem = menuItemRepository.findById(itemReq.getMenuItemId())
                    .orElseThrow(() -> new RuntimeException("Menu item not found"));
            item.setMenuItem(menuItem);

            item.setQuantity(itemReq.getQuantity());
            item.setPrice(itemReq.getPriceAtTime());

            order.getOrderItems().add(item);
            totalAmount += (itemReq.getPriceAtTime() * itemReq.getQuantity());
        }

        order.setTotalAmount(totalAmount);
        order.setStatus(OrderStatus.PENDING);

        Order savedOrder = orderRepository.save(order);
        OrderDTO orderDTO = orderMapper.toDto(savedOrder);

        // Notify tracking service
        // orderTrackingService.broadcastOrderStatus(orderDTO);

        return orderDTO;
    }

    public Page<OrderDTO> getCustomerOrders(Long customerId, Pageable pageable) {
        Page<Order> orders = orderRepository.findByCustomerId(customerId, pageable);
        return orders.map(orderMapper::toDto);
    }

    public Page<OrderDTO> getRestaurantOrders(Long restaurantId, Pageable pageable) {
        Page<Order> orders = orderRepository.findByRestaurantId(restaurantId, pageable);
        return orders.map(orderMapper::toDto);
    }

    public Page<OrderDTO> getDeliveryOrders(Long deliveryPartnerUserId, Pageable pageable) {
        Page<Order> orders = orderRepository.findByDeliveryPartnerUserId(deliveryPartnerUserId, pageable);
        return orders.map(orderMapper::toDto);
    }

    public Page<OrderDTO> getAvailableOrders(Pageable pageable) {
        Page<Order> orders = orderRepository.findByStatus(OrderStatus.READY_FOR_PICKUP, pageable);
        return orders.map(orderMapper::toDto);
    }

    public OrderDTO updateOrderStatus(Long orderId, OrderStatus status, String updaterEmail) {
        Order order = orderRepository.findById(orderId)
                .orElseThrow(() -> new RuntimeException("Order not found: " + orderId));

        if (status == OrderStatus.OUT_FOR_DELIVERY && updaterEmail != null) {
            User currentOperator = userRepository.findByEmail(updaterEmail)
                    .orElseThrow(() -> new RuntimeException("Updater not found"));
            DeliveryPartner partner = deliveryPartnerRepository.findByUserId(currentOperator.getId())
                    .orElseThrow(() -> new RuntimeException("Delivery Partner not found for this user"));
            order.setDeliveryPartner(partner);
        }

        order.setStatus(status);
        OrderDTO orderDTO = orderMapper.toDto(orderRepository.save(order));
        orderTrackingService.broadcastOrderStatus(orderDTO);
        return orderDTO;
    }
}
