package com.restaurant.restaurant_management.service;

import com.restaurant.restaurant_management.entity.DiningTable;
import com.restaurant.restaurant_management.repository.DiningTableRepository;

import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class DiningTableService {

    private final DiningTableRepository repository;

    public DiningTableService(DiningTableRepository repository) {
        this.repository = repository;
    }

    public List<DiningTable> getAllTables() {
        return repository.findAll();
    }

    public DiningTable createTable(DiningTable table) {

    if (table.getSeatingCapacity() <= 0) {
        throw new RuntimeException(
                "Seating capacity must be greater than zero");
    }

    if (repository.existsByTableNumber(table.getTableNumber())) {
        throw new RuntimeException(
                "Table number already exists. Please use another number.");
    }

    return repository.save(table);
}

    public DiningTable getTableById(Long id) {
        return repository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Dining table not found"));
    }

    public DiningTable updateTable(Long id, DiningTable table) {

        DiningTable existing = getTableById(id);

        if (table.getSeatingCapacity() <= 0) {

            throw new RuntimeException(
                    "Seating capacity must be greater than zero");
        }

        existing.setTableNumber(table.getTableNumber());
        existing.setSeatingCapacity(table.getSeatingCapacity());
        existing.setSectionName(table.getSectionName());
        existing.setTableStatus(table.getTableStatus());

        return repository.save(existing);
    }

    public void deleteTable(Long id) {

        DiningTable existing = getTableById(id);

        repository.delete(existing);
    }
    // Get all active dining tables
    public List<DiningTable> getActiveTables() {
    return repository.findByTableStatus("true");
}
}