import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { finalize } from 'rxjs';
import { MenuItem as MenuItemService } from '../../services/menu-item';
import { MenuCategory as MenuCategoryService } from '../../services/menu-category';

@Component({
  selector: 'app-menu-item',
  imports: [CommonModule, FormsModule],
  templateUrl: './menu-item.html',
  styleUrl: './menu-item.css'
})
export class MenuItem implements OnInit {

  menuItems: any[] = [];
  categories: any[] = [];

  itemForm = {
    itemCode: '',
    itemName: '',
    category: {
      categoryId: 0
    },
    price: 0,
    dietaryLabel: false,
    availabilityStatus: true
  };

  editingMenuItemId: number | null = null;

  selectedCategoryId = '';

  loading = false;
  errorMessage = '';
  successMessage = '';

  constructor(
  private menuItemService: MenuItemService,
  private categoryService: MenuCategoryService,
  private cdr: ChangeDetectorRef
) {}

  ngOnInit(): void {
    this.loadCategories();
    this.loadMenuItems();
  }

  loadCategories(): void {
    this.categoryService.getAllCategories().subscribe({
      next: (data) => {
        this.categories = data;
      },
      error: () => {
        this.errorMessage = 'Unable to load menu categories.';
      }
    });
  }

  loadMenuItems(): void {
  this.loading = true;
  this.errorMessage = '';
  this.cdr.markForCheck();

  this.menuItemService.getAllMenuItems()
    .pipe(
      finalize(() => {
        this.loading = false;
        this.cdr.markForCheck();
      })
    )
    .subscribe({
      next: (data) => {
        this.menuItems = Array.isArray(data) ? data : [];
        console.log('MENU ITEMS LOADED:', this.menuItems);
        this.cdr.markForCheck();
      },
      error: (error) => {
        console.error('ERROR LOADING MENU ITEMS:', error);
        this.menuItems = [];
        this.errorMessage = 'Unable to load menu items.';
        this.cdr.markForCheck();
      }
    });
}

  saveMenuItem(): void {

    if (
      !this.itemForm.itemCode.trim() ||
      !this.itemForm.itemName.trim() ||
      this.itemForm.category.categoryId <= 0 ||
      this.itemForm.price <= 0
    ) {
      this.errorMessage = 'Please enter all required menu item details.';
      return;
    }

    this.errorMessage = '';
    this.successMessage = '';

    if (this.editingMenuItemId === null) {

      this.menuItemService.createMenuItem(this.itemForm).subscribe({
        next: () => {
          this.successMessage = 'Menu item added successfully!';
          this.resetForm();
          this.loadMenuItems();
        },
        error: () => {
          this.errorMessage = 'Unable to add menu item. Check the item code and category.';
        }
      });

    } else {

      this.menuItemService.updateMenuItem(
        this.editingMenuItemId,
        this.itemForm
      ).subscribe({
        next: () => {
          this.successMessage = 'Menu item updated successfully!';
          this.resetForm();
          this.loadMenuItems();
        },
        error: () => {
          this.errorMessage = 'Unable to update menu item.';
        }
      });

    }
  }

  editMenuItem(item: any): void {

    this.editingMenuItemId = item.menuItemId;

    this.itemForm = {
      itemCode: item.itemCode,
      itemName: item.itemName,
      category: {
        categoryId: item.category?.categoryId || 0
      },
      price: item.price,
      dietaryLabel: item.dietaryLabel,
      availabilityStatus: item.availabilityStatus
    };

    this.errorMessage = '';
    this.successMessage = '';
  }

  deleteMenuItem(id: number): void {

    if (!confirm('Are you sure you want to delete this menu item?')) {
      return;
    }

    this.menuItemService.deleteMenuItem(id).subscribe({
      next: () => {
        this.successMessage = 'Menu item deleted successfully!';
        this.loadMenuItems();
      },
      error: () => {
        this.errorMessage = 'Unable to delete menu item.';
      }
    });
  }

  filterByCategory(): void {
  if (!this.selectedCategoryId) {
    this.loadMenuItems();
    return;
  }

  this.loading = true;
  this.errorMessage = '';
  this.cdr.markForCheck();

  this.menuItemService.getMenuItemsByCategory(
    Number(this.selectedCategoryId)
  )
  .pipe(
    finalize(() => {
      this.loading = false;
      this.cdr.markForCheck();
    })
  )
  .subscribe({
    next: (data) => {
      this.menuItems = Array.isArray(data) ? data : [];
      this.cdr.markForCheck();
    },
    error: (error) => {
      console.error('Error filtering menu items:', error);
      this.errorMessage = 'Unable to filter menu items.';
      this.cdr.markForCheck();
    }
  });
}

  resetForm(): void {

    this.itemForm = {
      itemCode: '',
      itemName: '',
      category: {
        categoryId: 0
      },
      price: 0,
      dietaryLabel: false,
      availabilityStatus: true
    };

    this.editingMenuItemId = null;
    this.errorMessage = '';
  }

  cancelEdit(): void {
    this.resetForm();
  }
}
