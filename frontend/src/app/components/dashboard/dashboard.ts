
import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { Reservation } from '../../services/reservation';
import { DiningTable } from '../../services/dining-table';
import { CommonModule } from '@angular/common';
import { forkJoin } from 'rxjs';
import { finalize } from 'rxjs/operators';

@Component({
  selector: 'app-dashboard',
  imports: [CommonModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard implements OnInit {

  totalReservations = 0;
  todayReservations = 0;
  totalTables = 0;
  activeTables = 0;

  loading = true;
  errorMessage = '';

  constructor(
    private reservationService: Reservation,
    private tableService: DiningTable,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadDashboardData();
  }

  loadDashboardData(): void {

    this.loading = true;
    this.errorMessage = '';

    const today = new Date();
    const date = [
      today.getFullYear(),
      String(today.getMonth() + 1).padStart(2, '0'),
      String(today.getDate()).padStart(2, '0')
    ].join('-');

    forkJoin({
      allReservations: this.reservationService.getAllReservations(),
      todayReservations: this.reservationService.getReservationsByDate(date),
      allTables: this.tableService.getAllTables(),
      activeTables: this.tableService.getActiveTables()
    })
    .pipe(
      finalize(() => {
        this.loading = false;
        this.cdr.detectChanges();
      })
    )
    .subscribe({
      next: (data) => {
        this.totalReservations = data.allReservations.length;
        this.todayReservations = data.todayReservations.length;
        this.totalTables = data.allTables.length;
        this.activeTables = data.activeTables.length;
      },
      error: (error) => {
        console.error('Dashboard loading error:', error);
        this.errorMessage = 'Unable to load dashboard data. Please check the backend.';
      }
    });
  }
}
