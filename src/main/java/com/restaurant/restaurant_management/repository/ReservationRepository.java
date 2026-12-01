package com.restaurant.restaurant_management.repository;

import com.restaurant.restaurant_management.entity.Reservation;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ReservationRepository
        extends JpaRepository<Reservation, Long> {

}