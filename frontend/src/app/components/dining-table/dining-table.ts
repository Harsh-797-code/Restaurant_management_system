
import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DiningTable as DiningTableService } from '../../services/dining-table';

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

  loadTables(): void {
  this.loading = true;
  this.errorMessage = '';

  this.diningTableService.getAllTables().subscribe({
    next: (data) => {
      this.diningTables = data;
      console.log('Dining tables received:', data);
console.log('Number of tables:', this.diningTables.length);
      this.loading = false;
      this.cdr.detectChanges();
    },
    error: () => {
      this.errorMessage = 'Unable to load dining tables.';
      this.loading = false;
      this.cdr.detectChanges();
    }
  });
}


  saveTable(): void {
  if (this.saving) {
    return;
  }

  if (
    !this.tableForm.tableNumber.trim() ||
    this.tableForm.seatingCapacity <= 0 ||
    !this.tableForm.sectionName.trim()
  ) {
    this.errorMessage = 'Please enter all required table details.';
    this.successMessage = '';
    return;
  }

  this.errorMessage = '';
  this.successMessage = '';
  this.saving = true;

  const isEditing = this.editingTableId !== null;

  const request = isEditing
    ? this.diningTableService.updateTable(
        this.editingTableId!,
        this.tableForm
      )
    : this.diningTableService.createTable(this.tableForm);

  request.subscribe({
    next: () => {
      this.successMessage = isEditing
        ? 'Dining table updated successfully!'
        : 'Dining table added successfully!';

      this.saving = false;
      this.resetForm();
      this.loadTables();
    },

    error: (error) => {
  this.saving = false;
  this.errorMessage =
    error.error?.message || 'Unable to save dining table.';
}
  });
}

  editTable(table: any): void {
    this.editingTableId = table.tableId;

    this.tableForm = {
      tableNumber: table.tableNumber,
      seatingCapacity: table.seatingCapacity,
      sectionName: table.sectionName,
      tableStatus: table.tableStatus
    };

    this.errorMessage = '';
    this.successMessage = '';
  }

  deleteTable(id: number): void {
    if (!confirm('Are you sure you want to delete this dining table?')) {
      return;
    }

    this.diningTableService.deleteTable(id).subscribe({
      next: () => {
        this.successMessage = 'Dining table deleted successfully!';
        this.loadTables();
      },
      error: () => {
        this.errorMessage = 'Unable to delete dining table.';
      }
    });
  }

  resetForm(): void {
    this.tableForm = {
      tableNumber: '',
      seatingCapacity: 1,
      sectionName: '',
      tableStatus: true
    };

    this.editingTableId = null;
    this.errorMessage = '';
  }

  cancelEdit(): void {
    this.resetForm();
  }
}
