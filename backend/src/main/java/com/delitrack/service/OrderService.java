package com.delitrack.service;

import com.delitrack.dto.response.OrderDTO;
import com.delitrack.entity.Order;
import com.delitrack.mapper.OrderMapper;
import com.delitrack.repository.OrderRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

@Service
public class OrderService {

    @Autowired
    private OrderRepository orderRepository;

    @Autowired
    private OrderMapper orderMapper;

    @Autowired
    private OrderTrackingService orderTrackingService;

    public OrderDTO getOrderById(Long id) {
        Order order = orderRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Order not found: " + id));
        return orderMapper.toDto(order);
    }

    public Page<OrderDTO> getCustomerOrders(Long customerId, Pageable pageable) {
        Page<Order> orders = orderRepository.findByCustomerId(customerId, pageable);
        return orders.map(orderMapper::toDto);
    }

    public Page<OrderDTO> getRestaurantOrders(Long restaurantId, Pageable pageable) {
        Page<Order> orders = orderRepository.findByRestaurantId(restaurantId, pageable);
        return orders.map(orderMapper::toDto);
    }

    public Page<OrderDTO> getDeliveryOrders(Long deliveryPartnerId, Pageable pageable) {
        Page<Order> orders = orderRepository.findByDeliveryPartnerId(deliveryPartnerId, pageable);
        return orders.map(orderMapper::toDto);
    }

    public Page<OrderDTO> getAvailableOrders(Pageable pageable) {
        Page<Order> orders = orderRepository.findByStatus(Order.OrderStatus.READY_FOR_PICKUP, pageable);
        return orders.map(orderMapper::toDto);
    }

    public OrderDTO updateOrderStatus(Long orderId, Order.OrderStatus status) {
        Order order = orderRepository.findById(orderId)
                .orElseThrow(() -> new RuntimeException("Order not found: " + orderId));

        order.setStatus(status);
        OrderDTO orderDTO = orderMapper.toDto(orderRepository.save(order));
        orderTrackingService.broadcastOrderStatus(orderDTO);
        return orderDTO;
    }
}
