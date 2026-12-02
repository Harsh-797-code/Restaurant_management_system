package com.restaurant.restaurant_management.dto.response;

import java.time.LocalDate;
import java.time.LocalTime;

public class ReservationResponse {

    private Long reservationId;
    private String reservationCode;

    private Long customerId;
    private String customerName;

    private Long tableId;
    private String tableNumber;

    private LocalDate reservationDate;
    private LocalTime startTime;
    private LocalTime endTime;

    private Integer guestCount;
    private String specialRequest;
    private String status;

    // Generate getters and setters
}