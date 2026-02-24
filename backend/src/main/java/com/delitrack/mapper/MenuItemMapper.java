package com.delitrack.mapper;

import com.delitrack.dto.response.MenuItemDTO;
import com.delitrack.entity.MenuItem;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;

import java.util.List;

@Mapper(componentModel = "spring")
public interface MenuItemMapper {

    @Mapping(source = "restaurant.id", target = "restaurantId")
    MenuItemDTO toDto(MenuItem menuItem);

    List<MenuItemDTO> toDtoList(List<MenuItem> menuItems);

    @Mapping(source = "restaurantId", target = "restaurant.id")
    MenuItem toEntity(MenuItemDTO menuItemDTO);
}
