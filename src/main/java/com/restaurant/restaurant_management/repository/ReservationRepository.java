package com.restaurant.restaurant_management.repository;

import com.restaurant.restaurant_management.entity.Reservation;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDate;
import java.time.LocalTime;
import java.util.Collection;

public interface ReservationRepository
        extends JpaRepository<Reservation, Long> {


    boolean existsByDiningTable_TableIdAndReservationDateAndStatusInAndStartTimeLessThanAndEndTimeGreaterThan(
            Long tableId,
            LocalDate date,
            Collection<String> statuses,
            LocalTime requestedEnd,
            LocalTime requestedStart
    );
}