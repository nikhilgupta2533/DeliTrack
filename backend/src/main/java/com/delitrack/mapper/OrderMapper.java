package com.delitrack.mapper;

import com.delitrack.dto.response.OrderDTO;
import com.delitrack.dto.response.OrderItemDTO;
import com.delitrack.entity.Order;
import com.delitrack.entity.OrderItem;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;

import java.util.List;

@Mapper(componentModel = "spring")
public interface OrderMapper {

    @Mapping(source = "customer.id", target = "customerId")
    @Mapping(source = "restaurant.id", target = "restaurantId")
    @Mapping(source = "deliveryPartner.id", target = "deliveryPartnerId")
    @Mapping(source = "deliveryAddress.id", target = "deliveryAddressId")
    @Mapping(source = "payment.status", target = "paymentStatus")
    @Mapping(source = "payment.method", target = "paymentMethod")
    @Mapping(source = "payment.transactionId", target = "transactionId")
    OrderDTO toDto(Order order);

    List<OrderDTO> toDtoList(List<Order> orders);

    @Mapping(source = "menuItem.id", target = "menuItemId")
    @Mapping(source = "menuItem.name", target = "menuItemName")
    OrderItemDTO toDto(OrderItem orderItem);

    // We omit toEntity mappings since Order creation uses custom construction logic
}
