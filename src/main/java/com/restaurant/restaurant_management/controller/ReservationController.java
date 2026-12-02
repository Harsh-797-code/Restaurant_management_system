package com.restaurant.restaurant_management.controller;

import com.restaurant.restaurant_management.dto.ReservationRequest;
import com.restaurant.restaurant_management.entity.Reservation;
import com.restaurant.restaurant_management.service.ReservationService;

import jakarta.validation.Valid;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/reservations")
public class ReservationController {

    private final ReservationService service;

    // Constructor injection
    public ReservationController(ReservationService service) {
        this.service = service;
    }

    // 1. GET - Retrieve all reservations
    @GetMapping
    public ResponseEntity<List<Reservation>> getAllReservations() {

        return ResponseEntity.ok(service.getAllReservations());
    }

    // 2. GET - Retrieve reservation by ID
    @GetMapping("/{id}")
    public ResponseEntity<Reservation> getReservationById(
            @PathVariable Long id) {

        return ResponseEntity.ok(service.getReservationById(id));
    }

    // 3. POST - Create reservation
    @PostMapping
    public ResponseEntity<Reservation> createReservation(
            @Valid @RequestBody ReservationRequest request) {

        Reservation savedReservation =
                service.createReservation(request);

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(savedReservation);
    }

    // 4. PUT - Update reservation
    @PutMapping("/{id}")
    public ResponseEntity<Reservation> updateReservation(
            @PathVariable Long id,
            @Valid @RequestBody ReservationRequest request) {

        return ResponseEntity.ok(
                service.updateReservation(id, request));
    }

    // 5. DELETE - Delete reservation
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteReservation(
            @PathVariable Long id) {

        service.deleteReservation(id);

        return ResponseEntity.noContent().build();
    }

    // 6. GET - Retrieve reservations by date
    @GetMapping("/date/{date}")
    public ResponseEntity<List<Reservation>> getReservationsByDate(
            @PathVariable LocalDate date) {

        return ResponseEntity.ok(
                service.getReservationsByDate(date));
    }

    // 7. PUT - Cancel reservation
    @PutMapping("/{id}/cancel")
    public ResponseEntity<Reservation> cancelReservation(
            @PathVariable Long id) {

        return ResponseEntity.ok(
                service.cancelReservation(id));
    }

    // 8. PUT - Check in customer
    @PutMapping("/{id}/check-in")
    public ResponseEntity<Reservation> checkIn(
            @PathVariable Long id) {

        return ResponseEntity.ok(
                service.checkIn(id));
    }
}