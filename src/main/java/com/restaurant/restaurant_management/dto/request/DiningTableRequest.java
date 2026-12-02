package com.restaurant.restaurant_management.dto.request;

import jakarta.validation.constraints.*;

public class DiningTableRequest {

    @NotBlank
    private String tableNumber;

    @NotNull
    @Positive
    private Integer seatingCapacity;

    private String sectionName;

    private String tableStatus;

    // Generate getters and setters
}