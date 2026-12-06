
import {
  Component,
  OnInit,
  ChangeDetectorRef
} from '@angular/core';

import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import {
  DiningTable as DiningTableService
} from '../../services/dining-table';

@Component({
  selector: 'app-dining-table',
  imports: [CommonModule, FormsModule],
  templateUrl: './dining-table.html',
  styleUrl: './dining-table.css'
})
export class DiningTable implements OnInit {

  diningTables: any[] = [];

  tableForm = {
    tableNumber: '',
    seatingCapacity: 1,
    sectionName: '',
    tableStatus: true
  };

  editingTableId: number | null = null;

  loading = false;
  saving = false;

  errorMessage = '';
  successMessage = '';

  constructor(
    private diningTableService: DiningTableService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadTables();
  }

  // Load all dining tables
  loadTables(): void {

    this.loading = true;
    this.errorMessage = '';

    this.diningTableService.getAllTables().subscribe({

      next: (data) => {

        console.log('DINING TABLES LOADED:', data);

        this.diningTables = data;
        this.loading = false;

        this.cdr.detectChanges();
      },

      error: (error) => {

        console.error('ERROR LOADING DINING TABLES:', error);

        this.errorMessage = 'Unable to load dining tables.';
        this.loading = false;

        this.cdr.detectChanges();
      }
    });
  }

  // Add or update a dining table
  
saveTable(): void {
  if (this.saving) {
    return;
  }

  const tableNumber = this.tableForm.tableNumber.trim();
  const sectionName = this.tableForm.sectionName.trim();

  if (!tableNumber || !sectionName || this.tableForm.seatingCapacity <= 0) {
    this.errorMessage = 'Please enter all required table details.';
    this.successMessage = '';
    return;
  }

  this.saving = true;
  this.errorMessage = '';
  this.successMessage = '';

  const isEditing = this.editingTableId !== null;

  const payload = {
    tableNumber,
    seatingCapacity: Number(this.tableForm.seatingCapacity),
    sectionName,
    tableStatus: this.tableForm.tableStatus
  };

  const request = isEditing
    ? this.diningTableService.updateTable(this.editingTableId!, payload)
    : this.diningTableService.createTable(payload);

  request.subscribe({
    next: (savedTable) => {
      this.saving = false;

      this.successMessage = isEditing
        ? 'Dining table updated successfully!'
        : 'Dining table added successfully!';

      this.resetForm();

      // Refresh the table list after saving.
      this.diningTableService.getAllTables().subscribe({
        next: (data) => {
          this.diningTables = data;
        },
        error: (error) => {
          console.error('Error refreshing dining tables:', error);
          this.errorMessage = 'Saved successfully, but unable to refresh the table list.';
        }
      });
    },

    error: (error) => {
      console.error('Error saving dining table:', error);

      this.saving = false;
      this.errorMessage = error.status === 0
        ? 'Cannot connect to the backend.'
        : error.error?.message || 'Unable to save dining table.';
    }
  });
}


  // Edit a dining table
  editTable(table: any): void {

    this.editingTableId = table.tableId;

    this.tableForm = {
      tableNumber: String(table.tableNumber),
      seatingCapacity: table.seatingCapacity,
      sectionName: table.sectionName,
      tableStatus: table.tableStatus
    };

    this.errorMessage = '';
    this.successMessage = '';

    this.cdr.detectChanges();
  }

  // Delete a dining table
  deleteTable(id: number): void {

    if (!confirm('Are you sure you want to delete this dining table?')) {
      return;
    }

    this.errorMessage = '';
    this.successMessage = '';

    this.diningTableService.deleteTable(id).subscribe({

      next: () => {

        console.log('DINING TABLE DELETED:', id);

        this.successMessage = 'Dining table deleted successfully!';

        this.cdr.detectChanges();

        this.loadTables();
      },

      error: (error) => {

        console.error('ERROR DELETING DINING TABLE:', error);

        this.errorMessage = 'Unable to delete dining table.';

        this.cdr.detectChanges();
      }
    });
  }

  // Reset the form
  resetForm(): void {

    this.tableForm = {
      tableNumber: '',
      seatingCapacity: 1,
      sectionName: '',
      tableStatus: true
    };

    this.editingTableId = null;
    this.errorMessage = '';

    this.cdr.detectChanges();
  }

  // Cancel editing
  cancelEdit(): void {

    this.resetForm();

    this.successMessage = '';

    this.cdr.detectChanges();
  }
}
