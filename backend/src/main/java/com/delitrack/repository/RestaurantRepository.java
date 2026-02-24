package com.delitrack.repository;

import com.delitrack.entity.Restaurant;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface RestaurantRepository extends JpaRepository<Restaurant, Long> {
    Page<Restaurant> findByIsActiveTrue(Pageable pageable);

    Page<Restaurant> findByCategoryAndIsActiveTrue(String category, Pageable pageable);

    Page<Restaurant> findByPriceRangeAndIsActiveTrue(String priceRange, Pageable pageable);

    Page<Restaurant> findByRatingGreaterThanEqualAndIsActiveTrue(Double rating, Pageable pageable);

    // For Owner
    List<Restaurant> findByOwnerId(Long ownerId);
}
