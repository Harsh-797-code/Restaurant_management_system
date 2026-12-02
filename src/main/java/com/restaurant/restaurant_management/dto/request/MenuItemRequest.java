package com.restaurant.restaurant_management.dto.request;

import jakarta.validation.constraints.*;

import java.math.BigDecimal;

public class MenuItemRequest {

    @NotBlank(message = "Item name is required")
    private String itemName;

    @NotBlank(message = "Item code is required")
    private String itemCode;

    @NotNull
    @Positive
    private BigDecimal price;

    private String dietaryLabel;

    private String availabilityStatus;

    @NotNull
    private Long categoryId;

    // Generate getters and setters
}