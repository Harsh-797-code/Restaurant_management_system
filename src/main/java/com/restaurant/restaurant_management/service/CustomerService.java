package com.restaurant.restaurant_management.service;

import com.restaurant.restaurant_management.entity.Customer;
import com.restaurant.restaurant_management.repository.CustomerRepository;

import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class CustomerService {

    private final CustomerRepository repository;

    public CustomerService(CustomerRepository repository) {
        this.repository = repository;
    }

    public List<Customer> getAllCustomers() {
        return repository.findAll();
    }

    public Customer createCustomer(Customer customer) {

        if (repository.existsByPhone(customer.getPhone())) {
            throw new RuntimeException(
                    "Phone number already registered");
        }

        return repository.save(customer);
    }

    public Customer getCustomerById(Long id) {
        return repository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Customer not found"));
    }

    public Customer updateCustomer(Long id, Customer customer) {

        Customer existing = getCustomerById(id);

        existing.setCustomerName(customer.getCustomerName());
        existing.setPhone(customer.getPhone());
        existing.setEmail(customer.getEmail());

        return repository.save(existing);
    }

    public void deleteCustomer(Long id) {

        Customer existing = getCustomerById(id);

        repository.delete(existing);
    }
    // Search customer using phone number
    public Customer searchByPhone(String phone) {

        return repository.findByPhone(phone)
                .orElseThrow(() ->
                        new RuntimeException("Customer not found"));
    }
}