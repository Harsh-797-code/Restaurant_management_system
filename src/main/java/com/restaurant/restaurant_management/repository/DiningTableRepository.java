package com.restaurant.management.repository;

import com.restaurant.management.entity.DiningTable;
import org.springframework.data.jpa.repository.JpaRepository;

public interface DiningTableRepository
        extends JpaRepository<DiningTable, Long> {

}