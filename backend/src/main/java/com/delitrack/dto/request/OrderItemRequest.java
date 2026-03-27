package com.delitrack.dto.request;

import lombok.Data;

@Data
public class OrderItemRequest {
    private Long menuItemId;
    private Integer quantity;
    private Double priceAtTime;
}
