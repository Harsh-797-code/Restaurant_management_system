package com.restaurant.restaurant_management.repository;

import com.restaurant.restaurant_management.entity.DiningTable;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface DiningTableRepository extends JpaRepository<DiningTable, Long> {

    boolean existsByTableNumber(String tableNumber);

    List<DiningTable> findByTableStatus(String status);
}