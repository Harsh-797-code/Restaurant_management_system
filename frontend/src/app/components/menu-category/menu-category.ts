
import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { finalize } from 'rxjs';

import {
  MenuCategory as MenuCategoryService
} from '../../services/menu-category';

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
  saving = false;

  errorMessage = '';
  successMessage = '';

  constructor(
    private categoryService: MenuCategoryService,
  private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadCategories();
  }

  // Load all menu categories
  loadCategories(): void {
  this.loading = true;
  this.errorMessage = '';
  this.cdr.markForCheck();

  this.categoryService.getAllCategories()
    .pipe(
      finalize(() => {
        this.loading = false;
        this.cdr.markForCheck();
      })
    )
    .subscribe({
      next: (data) => {
        this.categories = Array.isArray(data) ? data : [];
        console.log('Categories loaded:', this.categories);
        this.cdr.markForCheck();
      },
      error: (error) => {
        console.error('Error loading categories:', error);
        this.categories = [];
        this.errorMessage = 'Unable to load menu categories.';
        this.cdr.markForCheck();
      }
    });
}

  // Add or update a category
  saveCategory(): void {
    if (this.saving) {
      return;
    }

    const categoryName = this.categoryForm.categoryName.trim();

    if (!categoryName) {
      this.errorMessage = 'Category name is required.';
      this.successMessage = '';
      return;
    }

    this.errorMessage = '';
    this.successMessage = '';
    this.saving = true;

    const payload = {
      categoryName: categoryName,
      description: this.categoryForm.description.trim(),
      active: this.categoryForm.active
    };

    const isEditing = this.editingCategoryId !== null;

    const request = isEditing
      ? this.categoryService.updateCategory(
          this.editingCategoryId!,
          payload
        )
      : this.categoryService.createCategory(payload);

    request.pipe(
      finalize(() => {
        this.saving = false;
      })
    ).subscribe({
      next: () => {
        this.successMessage = isEditing
          ? 'Category updated successfully!'
          : 'Category added successfully!';

        this.resetForm();
        this.loadCategories();
      },

      error: (error) => {
        console.error('ERROR SAVING CATEGORY:', error);

        this.errorMessage = isEditing
          ? 'Unable to update category.'
          : 'Unable to add category. Category name may already exist.';
      }
    });
  }

  // Load category details into the form
  editCategory(category: any): void {
    this.editingCategoryId = category.categoryId;

    this.categoryForm = {
      categoryName: category.categoryName || '',
      description: category.description || '',
      active: category.active ?? true
    };

    this.errorMessage = '';
    this.successMessage = '';
  }

  // Delete a category
  deleteCategory(id: number): void {
    if (!confirm('Are you sure you want to delete this category?')) {
      return;
    }

    this.errorMessage = '';
    this.successMessage = '';

    this.categoryService.deleteCategory(id).subscribe({
      next: () => {
        this.successMessage = 'Category deleted successfully!';
        this.loadCategories();
      },

      error: (error) => {
        console.error('ERROR DELETING CATEGORY:', error);
        this.errorMessage = 'Unable to delete category.';
      }
    });
  }

  // Reset the form
  resetForm(): void {
    this.categoryForm = {
      categoryName: '',
      description: '',
      active: true
    };

    this.editingCategoryId = null;
    this.errorMessage = '';
  }

  // Cancel editing
  cancelEdit(): void {
    this.resetForm();
    this.successMessage = '';
  }
}
