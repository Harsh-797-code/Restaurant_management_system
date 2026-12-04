
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MenuCategory as MenuCategoryService } from '../../services/menu-category';

@Component({
  selector: 'app-menu-category',
  imports: [CommonModule, FormsModule],
  templateUrl: './menu-category.html',
  styleUrl: './menu-category.css'
})
export class MenuCategory implements OnInit {

  categories: any[] = [];

  categoryForm = {
    categoryName: '',
    description: '',
    active: true
  };

  editingCategoryId: number | null = null;

  loading = false;
  errorMessage = '';
  successMessage = '';

  constructor(private categoryService: MenuCategoryService) {}

  ngOnInit(): void {
    this.loadCategories();
  }

  loadCategories(): void {
    this.loading = true;
    this.errorMessage = '';

    this.categoryService.getAllCategories().subscribe({
      next: (data) => {
        this.categories = data;
        this.loading = false;
      },
      error: () => {
        this.errorMessage = 'Unable to load menu categories.';
        this.loading = false;
      }
    });
  }

  saveCategory(): void {

    if (!this.categoryForm.categoryName.trim()) {
      this.errorMessage = 'Category name is required.';
      return;
    }

    this.errorMessage = '';
    this.successMessage = '';

    if (this.editingCategoryId === null) {

      this.categoryService.createCategory(this.categoryForm).subscribe({
        next: () => {
          this.successMessage = 'Category added successfully!';
          this.resetForm();
          this.loadCategories();
        },
        error: () => {
          this.errorMessage = 'Unable to add category. Category name may already exist.';
        }
      });

    } else {

      this.categoryService.updateCategory(
        this.editingCategoryId,
        this.categoryForm
      ).subscribe({
        next: () => {
          this.successMessage = 'Category updated successfully!';
          this.resetForm();
          this.loadCategories();
        },
        error: () => {
          this.errorMessage = 'Unable to update category.';
        }
      });

    }
  }

  editCategory(category: any): void {

    this.editingCategoryId = category.categoryId;

    this.categoryForm = {
      categoryName: category.categoryName,
      description: category.description || '',
      active: category.active
    };

    this.errorMessage = '';
    this.successMessage = '';
  }

  deleteCategory(id: number): void {

    if (!confirm('Are you sure you want to delete this category?')) {
      return;
    }

    this.categoryService.deleteCategory(id).subscribe({
      next: () => {
        this.successMessage = 'Category deleted successfully!';
        this.loadCategories();
      },
      error: () => {
        this.errorMessage = 'Unable to delete category.';
      }
    });
  }

  resetForm(): void {

    this.categoryForm = {
      categoryName: '',
      description: '',
      active: true
    };

    this.editingCategoryId = null;
    this.errorMessage = '';
  }

  cancelEdit(): void {
    this.resetForm();
  }
}
