package com.delitrack.mapper;

import com.delitrack.dto.response.RestaurantDTO;
import com.delitrack.entity.Restaurant;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;

import java.util.List;

@Mapper(componentModel = "spring")
public interface RestaurantMapper {

    @Mapping(source = "owner.id", target = "ownerId")
    RestaurantDTO toDto(Restaurant restaurant);

    List<RestaurantDTO> toDtoList(List<Restaurant> restaurants);

    @Mapping(source = "ownerId", target = "owner.id")
    Restaurant toEntity(RestaurantDTO restaurantDTO);
}
