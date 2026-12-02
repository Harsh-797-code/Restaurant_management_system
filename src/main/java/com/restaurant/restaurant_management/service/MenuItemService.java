package com.restaurant.restaurant_management.service;

import com.restaurant.restaurant_management.entity.MenuItem;
import com.restaurant.restaurant_management.entity.MenuCategory;

import com.restaurant.restaurant_management.repository.MenuItemRepository;
import com.restaurant.restaurant_management.repository.MenuCategoryRepository;

import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class MenuItemService {

    private final MenuItemRepository repository;
    private final MenuCategoryRepository categoryRepository;

    // Constructor injection
    public MenuItemService(
            MenuItemRepository repository,
            MenuCategoryRepository categoryRepository) {

        this.repository = repository;
        this.categoryRepository = categoryRepository;
    }

    // 1. Get all menu items
    public List<MenuItem> getAllItems() {

        return repository.findAll();
    }

    // 2. Get menu item by ID
    public MenuItem getItemById(Long id) {

        return repository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Menu item not found"));
    }

    // 3. Create a new menu item
    public MenuItem createItem(MenuItem item) {

        if (item.getCategory() == null ||
                item.getCategory().getCategoryId() == null) {

            throw new RuntimeException("Category is required");
        }

        Long categoryId = item.getCategory().getCategoryId();

        MenuCategory category = categoryRepository
                .findById(categoryId)
                .orElseThrow(() ->
                        new RuntimeException("Category not found"));

        item.setCategory(category);

        return repository.save(item);
    }

    // 4. Update an existing menu item
    public MenuItem updateItem(Long id, MenuItem item) {

        MenuItem existing = getItemById(id);

        existing.setItemCode(item.getItemCode());
        existing.setItemName(item.getItemName());
        existing.setPrice(item.getPrice());
        existing.setDietaryLabel(item.getDietaryLabel());
        existing.setAvailabilityStatus(item.getAvailabilityStatus());

        if (item.getCategory() != null &&
                item.getCategory().getCategoryId() != null) {

            MenuCategory category = categoryRepository
                    .findById(item.getCategory().getCategoryId())
                    .orElseThrow(() ->
                            new RuntimeException("Category not found"));

            existing.setCategory(category);
        }

        return repository.save(existing);
    }

    // 5. Delete menu item
    public void deleteItem(Long id) {

        MenuItem existing = getItemById(id);

        repository.delete(existing);
    }

    // 6. Get menu items by category
    public List<MenuItem> getItemsByCategory(Long categoryId) {

        return repository.findByCategory_CategoryId(categoryId);
    }
}