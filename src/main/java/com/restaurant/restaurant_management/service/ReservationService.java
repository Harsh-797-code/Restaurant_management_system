package com.restaurant.restaurant_management.service;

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

    public List<Reservation> getAllReservations() {
        return repository.findAll();
    }

    public Reservation createReservation(Reservation reservation) {

        if (reservation.getGuestCount() == null ||
                reservation.getGuestCount() <= 0) {

            throw new RuntimeException(
                    "Guest count must be greater than zero");
        }

        if (reservation.getStartTime() == null ||
                reservation.getEndTime() == null ||
                !reservation.getEndTime().isAfter(
                        reservation.getStartTime())) {

            throw new RuntimeException(
                    "Invalid reservation time");
        }

        reservation.setStatus("BOOKED");

        return repository.save(reservation);
    }

    public Reservation getReservationById(Long id) {
        return repository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Reservation not found"));
    }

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

            throw new RuntimeException(
                    "Invalid reservation time");
        }

        existing.setReservationDate(reservation.getReservationDate());
        existing.setStartTime(reservation.getStartTime());
        existing.setEndTime(reservation.getEndTime());
        existing.setGuestCount(reservation.getGuestCount());
        existing.setSpecialRequest(reservation.getSpecialRequest());

        return repository.save(existing);
    }

    public Reservation cancelReservation(Long id) {

        Reservation existing = getReservationById(id);

        existing.setStatus("CANCELLED");

        return repository.save(existing);
    }
}