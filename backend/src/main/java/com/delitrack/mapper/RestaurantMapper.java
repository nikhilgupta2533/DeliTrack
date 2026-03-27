package com.delitrack.mapper;

import com.delitrack.dto.response.RestaurantDTO;
import com.delitrack.entity.Restaurant;
import com.delitrack.entity.User;
import org.springframework.stereotype.Component;

import java.util.ArrayList;
import java.util.List;

@Component
public class RestaurantMapper {

    public RestaurantDTO toDto(Restaurant restaurant) {
        if (restaurant == null)
            return null;
        RestaurantDTO dto = new RestaurantDTO();
        dto.setId(restaurant.getId());
        dto.setName(restaurant.getName());
        dto.setDescription(restaurant.getDescription());
        dto.setCategory(restaurant.getCategory());
        dto.setPriceRange(restaurant.getPriceRange());
        dto.setRating(restaurant.getRating());
        dto.setActive(restaurant.isActive());
        if (restaurant.getOwner() != null) {
            dto.setOwnerId(restaurant.getOwner().getId());
        }
        return dto;
    }

    public List<RestaurantDTO> toDtoList(List<Restaurant> restaurants) {
        if (restaurants == null)
            return null;
        List<RestaurantDTO> list = new ArrayList<>(restaurants.size());
        for (Restaurant r : restaurants) {
            list.add(toDto(r));
        }
        return list;
    }

    public Restaurant toEntity(RestaurantDTO dto) {
        if (dto == null)
            return null;
        Restaurant entity = new Restaurant();
        entity.setId(dto.getId());
        entity.setName(dto.getName());
        entity.setDescription(dto.getDescription());
        entity.setCategory(dto.getCategory());
        entity.setPriceRange(dto.getPriceRange());
        if (dto.getRating() != null) {
            entity.setRating(dto.getRating());
        }
        entity.setActive(dto.isActive());
        if (dto.getOwnerId() != null) {
            User owner = new User();
            owner.setId(dto.getOwnerId());
            entity.setOwner(owner);
        }
        return entity;
    }
}
