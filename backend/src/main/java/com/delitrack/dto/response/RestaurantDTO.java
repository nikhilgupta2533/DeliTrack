package com.delitrack.dto.response;

import lombok.Data;

@Data
public class RestaurantDTO {
    private Long id;
    private String name;
    private String description;
    private String category;
    private String priceRange;
    private Double rating;
    private boolean isActive;
    private Long ownerId;
}
