package com.restaurant.restaurant_management.dto.request;

import jakarta.validation.constraints.NotBlank;

public class MenuCategoryRequest {

    @NotBlank(message = "Category name is required")
    private String categoryName;

    private String description;

    private Boolean active;

    // Generate getters and setters
}