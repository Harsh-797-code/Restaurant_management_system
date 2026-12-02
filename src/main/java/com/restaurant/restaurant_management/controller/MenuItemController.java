package com.restaurant.restaurant_management.controller;

import com.restaurant.restaurant_management.entity.MenuItem;
import com.restaurant.restaurant_management.service.MenuItemService;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/menu-items")
public class MenuItemController {

    private final MenuItemService service;

    // Constructor injection
    public MenuItemController(MenuItemService service) {
        this.service = service;
    }

    // 1. GET - Retrieve all menu items
    @GetMapping
    public ResponseEntity<List<MenuItem>> getAllItems() {

        return ResponseEntity.ok(service.getAllItems());
    }

    // 2. GET - Retrieve menu item by ID
    @GetMapping("/{id}")
    public ResponseEntity<MenuItem> getItemById(
            @PathVariable Long id) {

        return ResponseEntity.ok(service.getItemById(id));
    }

    // 3. POST - Create a new menu item
    @PostMapping
    public ResponseEntity<MenuItem> createItem(
            @RequestBody MenuItem item) {

        MenuItem savedItem = service.createItem(item);

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(savedItem);
    }

    // 4. PUT - Update menu item
    @PutMapping("/{id}")
    public ResponseEntity<MenuItem> updateItem(
            @PathVariable Long id,
            @RequestBody MenuItem item) {

        return ResponseEntity.ok(
                service.updateItem(id, item));
    }

    // 5. DELETE - Delete menu item
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteItem(
            @PathVariable Long id) {

        service.deleteItem(id);

        return ResponseEntity.noContent().build();
    }

    // 6. GET - Retrieve menu items by category
    @GetMapping("/category/{categoryId}")
    public ResponseEntity<List<MenuItem>> getItemsByCategory(
            @PathVariable Long categoryId) {

        return ResponseEntity.ok(
                service.getItemsByCategory(categoryId));
    }
}