package com.restaurant.restaurant_management.dto.request;

import jakarta.validation.constraints.*;

public class CustomerRequest {

    @NotBlank
    private String customerName;

    @NotBlank
    private String phone;

    @Email
    private String email;

    // Generate getters and setters
}