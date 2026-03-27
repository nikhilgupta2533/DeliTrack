package com.delitrack.mapper;

import com.delitrack.dto.response.MenuItemDTO;
import com.delitrack.entity.MenuItem;
import com.delitrack.entity.Restaurant;
import org.springframework.stereotype.Component;

import java.util.ArrayList;
import java.util.List;

@Component
public class MenuItemMapper {

    public MenuItemDTO toDto(MenuItem menuItem) {
        if (menuItem == null)
            return null;
        MenuItemDTO dto = new MenuItemDTO();
        dto.setId(menuItem.getId());
        dto.setName(menuItem.getName());
        dto.setDescription(menuItem.getDescription());
        dto.setCategory(menuItem.getCategory());
        dto.setPrice(menuItem.getPrice());
        dto.setImageUrl(menuItem.getImageUrl());
        dto.setActive(menuItem.isActive());
        if (menuItem.getRestaurant() != null) {
            dto.setRestaurantId(menuItem.getRestaurant().getId());
        }
        return dto;
    }

    public List<MenuItemDTO> toDtoList(List<MenuItem> menuItems) {
        if (menuItems == null)
            return null;
        List<MenuItemDTO> list = new ArrayList<>(menuItems.size());
        for (MenuItem item : menuItems) {
            list.add(toDto(item));
        }
        return list;
    }

    public MenuItem toEntity(MenuItemDTO dto) {
        if (dto == null)
            return null;
        MenuItem entity = new MenuItem();
        entity.setId(dto.getId());
        entity.setName(dto.getName());
        entity.setDescription(dto.getDescription());
        entity.setCategory(dto.getCategory());
        entity.setPrice(dto.getPrice());
        entity.setImageUrl(dto.getImageUrl());
        entity.setActive(dto.isActive());
        if (dto.getRestaurantId() != null) {
            Restaurant r = new Restaurant();
            r.setId(dto.getRestaurantId());
            entity.setRestaurant(r);
        }
        return entity;
    }
}
