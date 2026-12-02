
package com.restaurant.restaurant_management.service;

import com.restaurant.restaurant_management.entity.DiningTable;
import com.restaurant.restaurant_management.entity.Reservation;
import com.restaurant.restaurant_management.repository.ReservationRepository;

import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ReservationService {

    private final ReservationRepository repository;

    public ReservationService(ReservationRepository repository) {
        this.repository = repository;
    }

    // Get all reservations
    public List<Reservation> getAllReservations() {
        return repository.findAll();
    }

    // Create a new reservation
    public Reservation createReservation(Reservation reservation) {

        // Check whether reservation is provided
        if (reservation == null) {
            throw new RuntimeException("Reservation cannot be null");
        }

        // Check dining table
        DiningTable table = reservation.getDiningTable();

        if (table == null) {
            throw new RuntimeException("Dining table must be selected");
        }

        // Check whether table is active
        if (!"ACTIVE".equalsIgnoreCase(table.getTableStatus())) {
            throw new RuntimeException("Table is inactive");
        }

        // Check guest count
        if (reservation.getGuestCount() == null ||
                reservation.getGuestCount() <= 0) {

            throw new RuntimeException(
                    "Guest count must be greater than zero");
        }

        // Check table seating capacity
        if (reservation.getGuestCount() > table.getSeatingCapacity()) {
            throw new RuntimeException(
                    "Guest count exceeds table capacity");
        }

        // Check reservation date
        if (reservation.getReservationDate() == null) {
            throw new RuntimeException("Reservation date is required");
        }

        // Check reservation time
        if (reservation.getStartTime() == null ||
                reservation.getEndTime() == null ||
                !reservation.getEndTime().isAfter(
                        reservation.getStartTime())) {

            throw new RuntimeException("Invalid reservation time");
        }

        // Check whether table is already reserved
        boolean conflict = repository
                .existsByDiningTable_TableIdAndReservationDateAndStatusInAndStartTimeLessThanAndEndTimeGreaterThan(
                        table.getTableId(),
                        reservation.getReservationDate(),
                        List.of("BOOKED", "CHECKED_IN"),
                        reservation.getEndTime(),
                        reservation.getStartTime()
                );

        if (conflict) {
            throw new RuntimeException("Table already reserved");
        }

        // Set reservation status
        reservation.setStatus("BOOKED");

        // Save reservation
        return repository.save(reservation);
    }

    // Get reservation by ID
    public Reservation getReservationById(Long id) {

        return repository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Reservation not found"));
    }

    // Update reservation
    public Reservation updateReservation(
            Long id, Reservation reservation) {

        Reservation existing = getReservationById(id);

        if (reservation.getGuestCount() == null ||
                reservation.getGuestCount() <= 0) {

            throw new RuntimeException(
                    "Guest count must be greater than zero");
        }

        if (reservation.getStartTime() == null ||
                reservation.getEndTime() == null ||
                !reservation.getEndTime().isAfter(
                        reservation.getStartTime())) {

            throw new RuntimeException("Invalid reservation time");
        }

        if (reservation.getReservationDate() == null) {
            throw new RuntimeException("Reservation date is required");
        }

        existing.setReservationDate(reservation.getReservationDate());
        existing.setStartTime(reservation.getStartTime());
        existing.setEndTime(reservation.getEndTime());
        existing.setGuestCount(reservation.getGuestCount());
        existing.setSpecialRequest(reservation.getSpecialRequest());

        return repository.save(existing);
    }

    // Cancel reservation
    public Reservation cancelReservation(Long id) {

        Reservation existing = getReservationById(id);

        existing.setStatus("CANCELLED");

        return repository.save(existing);
    }

    // Check-in customer
    public Reservation checkIn(Long id) {

        Reservation existing = getReservationById(id);

        if (!"BOOKED".equalsIgnoreCase(existing.getStatus())) {
            throw new RuntimeException(
                    "Only booked reservations can be checked in");
        }

        existing.setStatus("CHECKED_IN");

        return repository.save(existing);
    }

    // Delete reservation
    public void deleteReservation(Long id) {

        Reservation existing = getReservationById(id);

        repository.delete(existing);
    }

    // Get reservations by date
    public List<Reservation> getReservationsByDate(
            java.time.LocalDate date) {

        return repository.findByReservationDate(date);
    }
}
