
import { Component, OnInit } from '@angular/core';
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
  errorMessage = '';
  successMessage = '';

  constructor(private diningTableService: DiningTableService) {}

  ngOnInit(): void {
    this.loadTables();
  }

  loadTables(): void {
    this.loading = true;
    this.errorMessage = '';

    this.diningTableService.getAllTables().subscribe({
      next: (data) => {
        this.diningTables = data;
        this.loading = false;
      },
      error: () => {
        this.errorMessage = 'Unable to load dining tables.';
        this.loading = false;
      }
    });
  }

  saveTable(): void {
    if (
      !this.tableForm.tableNumber.trim() ||
      this.tableForm.seatingCapacity <= 0 ||
      !this.tableForm.sectionName.trim()
    ) {
      this.errorMessage = 'Please enter all required table details.';
      return;
    }

    this.errorMessage = '';
    this.successMessage = '';

    if (this.editingTableId === null) {
      this.diningTableService.createTable(this.tableForm).subscribe({
        next: () => {
          this.successMessage = 'Dining table added successfully!';
          this.resetForm();
          this.loadTables();
        },
        error: () => {
          this.errorMessage = 'Unable to add dining table.';
        }
      });
    } else {
      this.diningTableService.updateTable(
        this.editingTableId,
        this.tableForm
      ).subscribe({
        next: () => {
          this.successMessage = 'Dining table updated successfully!';
          this.resetForm();
          this.loadTables();
        },
        error: () => {
          this.errorMessage = 'Unable to update dining table.';
        }
      });
    }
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
