package com.restaurant.restaurant_management.service;

import com.restaurant.restaurant_management.entity.MenuItem;
import com.restaurant.restaurant_management.repository.MenuItemRepository;

import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class MenuItemService {

    private final MenuItemRepository repository;

    public MenuItemService(MenuItemRepository repository) {
        this.repository = repository;
    }

    public List<MenuItem> getAllMenuItems() {
        return repository.findAll();
    }

    public MenuItem createMenuItem(MenuItem item) {
        return repository.save(item);
    }

    public MenuItem getMenuItemById(Long id) {
        return repository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Menu item not found"));
    }

    public MenuItem updateMenuItem(Long id, MenuItem item) {

        MenuItem existing = getMenuItemById(id);

        existing.setItemCode(item.getItemCode());
        existing.setItemName(item.getItemName());
        existing.setCategory(item.getCategory());
        existing.setPrice(item.getPrice());
        existing.setDietaryLabel(item.getDietaryLabel());
        existing.setAvailabilityStatus(item.getAvailabilityStatus());

        return repository.save(existing);
    }

    public void deleteMenuItem(Long id) {

        MenuItem existing = getMenuItemById(id);

        repository.delete(existing);
    }
}