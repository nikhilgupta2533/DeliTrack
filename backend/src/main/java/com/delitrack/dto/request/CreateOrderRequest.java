package com.delitrack.dto.request;

import lombok.Data;
import java.util.List;

@Data
public class CreateOrderRequest {
    private Long restaurantId;
    private Long customerId;
    private Long deliveryAddressId;
    private List<OrderItemRequest> orderItems;
}
