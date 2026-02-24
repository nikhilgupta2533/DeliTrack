package com.delitrack.dto.response;

import lombok.Data;

@Data
public class MenuItemDTO {
    private Long id;
    private String name;
    private String description;
    private String category;
    private Double price;
    private String imageUrl;
    private boolean isActive;
    private Long restaurantId;
}
