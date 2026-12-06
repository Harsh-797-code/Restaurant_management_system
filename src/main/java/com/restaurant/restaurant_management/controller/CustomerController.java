package com.restaurant.restaurant_management.controller;

import com.restaurant.restaurant_management.entity.Customer;
import com.restaurant.restaurant_management.service.CustomerService;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
@CrossOrigin(origins = "http://localhost:4200")
@RestController
@RequestMapping("/api/customers")
public class CustomerController {

    private final CustomerService service;

    // Constructor injection
    public CustomerController(CustomerService service) {
        this.service = service;
    }

    // 1. GET - Retrieve all customers
    @GetMapping
    public ResponseEntity<List<Customer>> getAllCustomers() {

        return ResponseEntity.ok(service.getAllCustomers());
    }

    // 2. GET - Retrieve customer by ID
    @GetMapping("/{id}")
    public ResponseEntity<Customer> getCustomerById(
            @PathVariable Long id) {

        return ResponseEntity.ok(service.getCustomerById(id));
    }

    // 3. POST - Register a customer
    @PostMapping
    public ResponseEntity<Customer> createCustomer(
            @RequestBody Customer customer) {

        Customer savedCustomer = service.createCustomer(customer);

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(savedCustomer);
    }

    // 4. PUT - Update customer details
    @PutMapping("/{id}")
    public ResponseEntity<Customer> updateCustomer(
            @PathVariable Long id,
            @RequestBody Customer customer) {

        return ResponseEntity.ok(
                service.updateCustomer(id, customer));
    }

    // 5. DELETE - Delete customer
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteCustomer(
            @PathVariable Long id) {

        service.deleteCustomer(id);

        return ResponseEntity.noContent().build();
    }

    // 6. GET - Search customer using phone number
    @GetMapping("/search")
    public ResponseEntity<Customer> searchByPhone(
            @RequestParam String phone) {

        return ResponseEntity.ok(
                service.searchByPhone(phone));
    }
}