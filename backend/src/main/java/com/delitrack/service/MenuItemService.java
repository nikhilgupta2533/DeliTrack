package com.delitrack.service;

import com.delitrack.dto.response.MenuItemDTO;
import com.delitrack.entity.MenuItem;
import com.delitrack.mapper.MenuItemMapper;
import com.delitrack.repository.MenuItemRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.cache.annotation.CacheEvict;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class MenuItemService {

    @Autowired
    private MenuItemRepository menuItemRepository;

    @Autowired
    private MenuItemMapper menuItemMapper;

    @Cacheable(value = "menuItems", key = "#restaurantId")
    public List<MenuItemDTO> getActiveMenuItemsByRestaurant(Long restaurantId) {
        List<MenuItem> items = menuItemRepository.findByRestaurantIdAndIsActiveTrue(restaurantId);
        return menuItemMapper.toDtoList(items);
    }

    public List<MenuItemDTO> getAllMenuItemsByRestaurant(Long restaurantId) {
        List<MenuItem> items = menuItemRepository.findByRestaurantId(restaurantId);
        return menuItemMapper.toDtoList(items);
    }

    @CacheEvict(value = "menuItems", key = "#menuItemDTO.restaurantId")
    public MenuItemDTO createMenuItem(MenuItemDTO menuItemDTO) {
        MenuItem menuItem = menuItemMapper.toEntity(menuItemDTO);
        MenuItem savedItem = menuItemRepository.save(menuItem);
        return menuItemMapper.toDto(savedItem);
    }
}
