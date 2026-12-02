package com.restaurant.restaurant_management.dto.response;

import java.math.BigDecimal;

public class MenuItemResponse {

    private Long itemId;
    private String itemName;
    private String itemCode;
    private BigDecimal price;
    private String dietaryLabel;
    private String availabilityStatus;

    private Long categoryId;
    private String categoryName;

    // Generate getters and setters
}