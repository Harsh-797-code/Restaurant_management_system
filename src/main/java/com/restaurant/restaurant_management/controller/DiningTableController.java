package com.restaurant.restaurant_management.controller;

import com.restaurant.restaurant_management.entity.DiningTable;
import com.restaurant.restaurant_management.service.DiningTableService;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
@CrossOrigin(origins = "http://localhost:4200")
@RestController
@RequestMapping("/api/dining-tables")
public class DiningTableController {

    private final DiningTableService service;

    // Constructor injection
    public DiningTableController(DiningTableService service) {
        this.service = service;
    }

    // 1. GET - Retrieve all dining tables
    @GetMapping
    public ResponseEntity<List<DiningTable>> getAllTables() {

        return ResponseEntity.ok(service.getAllTables());
    }

    // 2. GET - Retrieve dining table by ID
    @GetMapping("/{id}")
    public ResponseEntity<DiningTable> getTableById(
            @PathVariable Long id) {

        return ResponseEntity.ok(service.getTableById(id));
    }

    // 3. POST - Create a dining table
    @PostMapping
    public ResponseEntity<DiningTable> createTable(
            @RequestBody DiningTable table) {

        DiningTable savedTable = service.createTable(table);

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(savedTable);
    }

    // 4. PUT - Update dining table
    @PutMapping("/{id}")
    public ResponseEntity<DiningTable> updateTable(
            @PathVariable Long id,
            @RequestBody DiningTable table) {

        return ResponseEntity.ok(
                service.updateTable(id, table));
    }

    // 5. DELETE - Delete dining table
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteTable(
            @PathVariable Long id) {

        service.deleteTable(id);

        return ResponseEntity.noContent().build();
    }

    // 6. GET - Retrieve active dining tables
    @GetMapping("/active")
    public ResponseEntity<List<DiningTable>> getActiveTables() {

        return ResponseEntity.ok(service.getActiveTables());
    }
}