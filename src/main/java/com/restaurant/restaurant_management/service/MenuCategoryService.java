package com.restaurant.restaurant_management.service;

import com.restaurant.restaurant_management.entity.MenuCategory;
import com.restaurant.restaurant_management.repository.MenuCategoryRepository;

import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class MenuCategoryService {

    private final MenuCategoryRepository repository;

    public MenuCategoryService(MenuCategoryRepository repository) {
        this.repository = repository;
    }

    // Get all categories
    public List<MenuCategory> getAllCategories() {
        return repository.findAll();
    }

    // Create a new category
    public MenuCategory createCategory(MenuCategory category) {
        return repository.save(category);
    }

    // Get category by ID
    public MenuCategory getCategoryById(Long id) {
        return repository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Category not found"));
    }

    // Update category
    public MenuCategory updateCategory(
            Long id, MenuCategory category) {

        MenuCategory existing = getCategoryById(id);

        existing.setCategoryName(category.getCategoryName());
        existing.setDescription(category.getDescription());
        existing.setActive(category.getActive());

        return repository.save(existing);
    }

    // Delete category
    public void deleteCategory(Long id) {

        MenuCategory existing = getCategoryById(id);

        repository.delete(existing);
    }
}