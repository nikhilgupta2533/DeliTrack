package com.delitrack.controller;

import com.delitrack.dto.response.MenuItemDTO;
import com.delitrack.dto.response.RestaurantDTO;
import com.delitrack.service.MenuItemService;
import com.delitrack.service.RestaurantService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "*", maxAge = 3600)
@RestController
@RequestMapping("/api/restaurants")
public class RestaurantController {

    @Autowired
    private RestaurantService restaurantService;

    @Autowired
    private MenuItemService menuItemService;

    @GetMapping
    public ResponseEntity<Page<RestaurantDTO>> getAllRestaurants(
            @RequestParam(required = false) String category,
            Pageable pageable) {

        Page<RestaurantDTO> restaurants;
        if (category != null && !category.isEmpty()) {
            restaurants = restaurantService.getRestaurantsByCategory(category, pageable);
        } else {
            restaurants = restaurantService.getAllActiveRestaurants(pageable);
        }
        return ResponseEntity.ok(restaurants);
    }

    @GetMapping("/{id}")
    public ResponseEntity<RestaurantDTO> getRestaurantById(@PathVariable Long id) {
        return ResponseEntity.ok(restaurantService.getRestaurantById(id));
    }

    @GetMapping("/{id}/menu")
    public ResponseEntity<List<MenuItemDTO>> getRestaurantMenu(@PathVariable Long id) {
        return ResponseEntity.ok(menuItemService.getActiveMenuItemsByRestaurant(id));
    }

    // Owner specific endpoints
    @PostMapping
    @PreAuthorize("hasRole('OWNER')")
    public ResponseEntity<RestaurantDTO> createRestaurant(@RequestBody RestaurantDTO restaurantDTO) {
        return ResponseEntity.ok(restaurantService.createRestaurant(restaurantDTO));
    }

    @GetMapping("/owner/{ownerId}")
    @PreAuthorize("hasRole('OWNER')")
    public ResponseEntity<List<RestaurantDTO>> getRestaurantsByOwner(@PathVariable Long ownerId) {
        return ResponseEntity.ok(restaurantService.getRestaurantsByOwner(ownerId));
    }

    @PostMapping("/{id}/menu")
    @PreAuthorize("hasRole('OWNER')")
    public ResponseEntity<MenuItemDTO> addMenuItem(@PathVariable Long id, @RequestBody MenuItemDTO menuItemDTO) {
        menuItemDTO.setRestaurantId(id);
        return ResponseEntity.ok(menuItemService.createMenuItem(menuItemDTO));
    }
}
