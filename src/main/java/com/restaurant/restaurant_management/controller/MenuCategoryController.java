package com.restaurant.restaurant_management.controller;

import com.restaurant.restaurant_management.entity.MenuCategory;
import com.restaurant.restaurant_management.service.MenuCategoryService;

import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/menu-categories")
@CrossOrigin(origins = "http://localhost:4200")
public class MenuCategoryController {

    private final MenuCategoryService service;

    public MenuCategoryController(MenuCategoryService service) {
        this.service = service;
    }

    @GetMapping
    public List<MenuCategory> getAllCategories() {
        return service.getAllCategories();
    }

    @PostMapping
    public MenuCategory createCategory(
            @RequestBody MenuCategory category) {

        return service.createCategory(category);
    }

    @GetMapping("/{id}")
    public MenuCategory getCategory(@PathVariable Long id) {
        return service.getCategoryById(id);
    }

    @PutMapping("/{id}")
    public MenuCategory updateCategory(
            @PathVariable Long id,
            @RequestBody MenuCategory category) {

        return service.updateCategory(id, category);
    }

    @DeleteMapping("/{id}")
    public void deleteCategory(@PathVariable Long id) {
        service.deleteCategory(id);
    }
}