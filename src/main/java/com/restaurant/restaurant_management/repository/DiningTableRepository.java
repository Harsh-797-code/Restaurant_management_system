package com.restaurant.restaurant_management.repository;

import com.restaurant.restaurant_management.entity.DiningTable;
import org.springframework.data.jpa.repository.JpaRepository;

public interface DiningTableRepository
        extends JpaRepository<DiningTable, Long> {

}