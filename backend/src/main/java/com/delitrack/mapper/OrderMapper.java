package com.delitrack.mapper;

import com.delitrack.dto.response.OrderDTO;
import com.delitrack.dto.response.OrderItemDTO;
import com.delitrack.entity.Order;
import com.delitrack.entity.OrderItem;
import org.springframework.stereotype.Component;

import java.util.ArrayList;
import java.util.List;

@Component
public class OrderMapper {

    public OrderDTO toDto(Order order) {
        if (order == null)
            return null;
        OrderDTO dto = new OrderDTO();
        dto.setId(order.getId());
        if (order.getCustomer() != null) {
            dto.setCustomerId(order.getCustomer().getId());
        }
        if (order.getRestaurant() != null) {
            dto.setRestaurantId(order.getRestaurant().getId());
        }
        if (order.getDeliveryPartner() != null) {
            dto.setDeliveryPartnerId(order.getDeliveryPartner().getId());
        }
        if (order.getDeliveryAddress() != null) {
            dto.setDeliveryAddressId(order.getDeliveryAddress().getId());
        }
        if (order.getPayment() != null) {
            dto.setPaymentStatus(order.getPayment().getStatus());
            dto.setPaymentMethod(order.getPayment().getMethod());
            dto.setTransactionId(order.getPayment().getTransactionId());
        }
        dto.setTotalAmount(order.getTotalAmount());
        dto.setStatus(order.getStatus());
        dto.setCreatedAt(order.getCreatedAt());

        if (order.getOrderItems() != null) {
            List<OrderItemDTO> items = new ArrayList<>();
            for (OrderItem oi : order.getOrderItems()) {
                items.add(toDto(oi));
            }
            dto.setOrderItems(items);
        }

        return dto;
    }

    public List<OrderDTO> toDtoList(List<Order> orders) {
        if (orders == null)
            return null;
        List<OrderDTO> list = new ArrayList<>(orders.size());
        for (Order o : orders) {
            list.add(toDto(o));
        }
        return list;
    }

    public OrderItemDTO toDto(OrderItem orderItem) {
        if (orderItem == null)
            return null;
        OrderItemDTO dto = new OrderItemDTO();
        dto.setId(orderItem.getId());
        dto.setQuantity(orderItem.getQuantity());
        dto.setPrice(orderItem.getPrice());
        if (orderItem.getMenuItem() != null) {
            dto.setMenuItemId(orderItem.getMenuItem().getId());
            dto.setMenuItemName(orderItem.getMenuItem().getName());
        }
        return dto;
    }
}
