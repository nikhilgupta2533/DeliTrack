package com.delitrack.dto.response;

import lombok.Data;
import java.io.Serializable;

@Data
public class RestaurantDTO implements Serializable {
    private static final long serialVersionUID = 1L;
    private Long id;
    private String name;
    private String description;
    private String category;
    private String priceRange;
    private Double rating;
    private boolean isActive;
    private Long ownerId;
}
