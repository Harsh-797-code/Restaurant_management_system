package com.restaurant.restaurant_management.repository;

import com.restaurant.restaurant_management.entity.Reservation;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDate;
import java.time.LocalTime;
import java.util.Collection;
import java.util.List;

public interface ReservationRepository
        extends JpaRepository<Reservation, Long> {

    List<Reservation> findByReservationDate(LocalDate date);

    List<Reservation> findByCustomer_CustomerId(Long customerId);

    List<Reservation> findByDiningTable_TableId(Long tableId);

    boolean existsByDiningTable_TableIdAndReservationDateAndStatusInAndStartTimeLessThanAndEndTimeGreaterThan(
            Long tableId,
            LocalDate date,
            Collection<String> statuses,
            LocalTime requestedEnd,
            LocalTime requestedStart
    );

}