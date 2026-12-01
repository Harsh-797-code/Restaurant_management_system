package com.restaurant.restaurant_management.repository;

import com.restaurant.restaurant_management.entity.MenuCategory;
import org.springframework.data.jpa.repository.JpaRepository;

public interface MenuCategoryRepository
        extends JpaRepository<MenuCategory, Long> {

}