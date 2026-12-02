package com.restaurant.restaurant_management.controller;

import com.restaurant.restaurant_management.entity.MenuCategory;
import com.restaurant.restaurant_management.service.MenuCategoryService;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/menu-categories")
public class MenuCategoryController {

    private final MenuCategoryService service;

    // Constructor injection
    public MenuCategoryController(MenuCategoryService service) {
        this.service = service;
    }

    // 1. GET - Retrieve all categories
    @GetMapping
    public ResponseEntity<List<MenuCategory>> getAllCategories() {

        return ResponseEntity.ok(service.getAllCategories());
    }

    // 2. GET - Retrieve category by ID
    @GetMapping("/{id}")
    public ResponseEntity<MenuCategory> getCategoryById(
            @PathVariable Long id) {

        return ResponseEntity.ok(service.getCategoryById(id));
    }

    // 3. POST - Create a new category
    @PostMapping
    public ResponseEntity<MenuCategory> createCategory(
            @RequestBody MenuCategory category) {

        MenuCategory savedCategory = service.createCategory(category);

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(savedCategory);
    }

    // 4. PUT - Update an existing category
    @PutMapping("/{id}")
    public ResponseEntity<MenuCategory> updateCategory(
            @PathVariable Long id,
            @RequestBody MenuCategory category) {

        return ResponseEntity.ok(
                service.updateCategory(id, category));
    }

    // 5. DELETE - Delete a category
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteCategory(
            @PathVariable Long id) {

        service.deleteCategory(id);

        return ResponseEntity.noContent().build();
    }
}