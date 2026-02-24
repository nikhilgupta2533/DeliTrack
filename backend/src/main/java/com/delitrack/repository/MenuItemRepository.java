package com.delitrack.repository;

import com.delitrack.entity.MenuItem;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface MenuItemRepository extends JpaRepository<MenuItem, Long> {
    List<MenuItem> findByRestaurantIdAndIsActiveTrue(Long restaurantId);

    List<MenuItem> findByRestaurantId(Long restaurantId); // For owners to see all items
}
