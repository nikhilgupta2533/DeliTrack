package com.delitrack.service;

import com.delitrack.dto.response.RestaurantDTO;
import com.delitrack.entity.Restaurant;
import com.delitrack.mapper.RestaurantMapper;
import com.delitrack.repository.RestaurantRepository;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
public class RestaurantServiceTest {

    @Mock
    private RestaurantRepository restaurantRepository;

    @Mock
    private RestaurantMapper restaurantMapper;

    @InjectMocks
    private RestaurantService restaurantService;

    @Test
    void createRestaurant_Success() {
        RestaurantDTO dto = new RestaurantDTO();
        dto.setName("Test Restaurant");

        Restaurant restaurant = new Restaurant();
        restaurant.setName("Test Restaurant");

        when(restaurantMapper.toEntity(dto)).thenReturn(restaurant);
        when(restaurantRepository.save(any(Restaurant.class))).thenReturn(restaurant);
        when(restaurantMapper.toDto(restaurant)).thenReturn(dto);

        RestaurantDTO result = restaurantService.createRestaurant(dto);

        assertNotNull(result);
        assertEquals("Test Restaurant", result.getName());
        verify(restaurantRepository, times(1)).save(any(Restaurant.class));
    }
}
