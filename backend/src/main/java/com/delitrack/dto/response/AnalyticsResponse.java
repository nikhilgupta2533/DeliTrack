package com.delitrack.dto.response;

import lombok.Data;

@Data
public class AnalyticsResponse {
    private Double totalRevenue;
    private Long totalOrders;
    private Long activeUsers;
    private Long totalRestaurants;
}
