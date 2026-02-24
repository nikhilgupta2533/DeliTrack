package com.delitrack.service;

import com.delitrack.dto.response.AnalyticsResponse;
import com.delitrack.repository.OrderRepository;
import com.delitrack.repository.RestaurantRepository;
import com.delitrack.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class AnalyticsService {

    @Autowired
    private OrderRepository orderRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private RestaurantRepository restaurantRepository;

    public AnalyticsResponse getSystemAnalytics() {
        AnalyticsResponse response = new AnalyticsResponse();
        response.setTotalOrders(orderRepository.count());
        response.setTotalRevenue(orderRepository.sumTotalRevenue());
        response.setActiveUsers(userRepository.count());
        response.setTotalRestaurants(restaurantRepository.count());
        return response;
    }
}
