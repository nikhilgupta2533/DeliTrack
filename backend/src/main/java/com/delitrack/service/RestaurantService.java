package com.delitrack.service;

import com.delitrack.dto.response.RestaurantDTO;
import com.delitrack.entity.Restaurant;
import com.delitrack.mapper.RestaurantMapper;
import com.delitrack.repository.RestaurantRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.cache.annotation.CacheEvict;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class RestaurantService {

    @Autowired
    private RestaurantRepository restaurantRepository;

    @Autowired
    private RestaurantMapper restaurantMapper;

    public Page<RestaurantDTO> getAllActiveRestaurants(Pageable pageable) {
        Page<Restaurant> restaurants = restaurantRepository.findByIsActiveTrue(pageable);
        return restaurants.map(restaurantMapper::toDto);
    }

    public Page<RestaurantDTO> getRestaurantsByCategory(String category, Pageable pageable) {
        Page<Restaurant> restaurants = restaurantRepository.findByCategoryAndIsActiveTrue(category, pageable);
        return restaurants.map(restaurantMapper::toDto);
    }

    @Cacheable(value = "restaurants", key = "#id")
    public RestaurantDTO getRestaurantById(Long id) {
        Restaurant restaurant = restaurantRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Restaurant not found with id: " + id));
        return restaurantMapper.toDto(restaurant);
    }

    public List<RestaurantDTO> getRestaurantsByOwner(Long ownerId) {
        List<Restaurant> restaurants = restaurantRepository.findByOwnerId(ownerId);
        return restaurantMapper.toDtoList(restaurants);
    }

    @CacheEvict(value = "restaurants", allEntries = true)
    public RestaurantDTO createRestaurant(RestaurantDTO restaurantDTO) {
        Restaurant restaurant = restaurantMapper.toEntity(restaurantDTO);
        Restaurant savedRestaurant = restaurantRepository.save(restaurant);
        return restaurantMapper.toDto(savedRestaurant);
    }
}
