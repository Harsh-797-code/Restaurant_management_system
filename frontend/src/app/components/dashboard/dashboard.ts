import { Component, OnInit } from '@angular/core';
import { Reservation } from '../../services/reservation';
import { DiningTable } from '../../services/dining-table';
import { CommonModule } from '@angular/common';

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
    private tableService: DiningTable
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

    this.reservationService.getAllReservations().subscribe({
      next: (reservations) => {
        this.totalReservations = reservations.length;
      },
      error: () => {
        this.errorMessage = 'Unable to load reservations.';
      }
    });

    this.reservationService.getReservationsByDate(date).subscribe({
      next: (reservations) => {
        this.todayReservations = reservations.length;
      },
      error: () => {
        this.errorMessage = 'Unable to load today’s reservations.';
      }
    });

    this.tableService.getAllTables().subscribe({
      next: (tables) => {
        this.totalTables = tables.length;
      },
      error: () => {
        this.errorMessage = 'Unable to load dining tables.';
      }
    });

    this.tableService.getActiveTables().subscribe({
      next: (tables) => {
        this.activeTables = tables.length;
        this.loading = false;
      },
      error: () => {
        this.errorMessage = 'Unable to load active tables.';
        this.loading = false;
      }
    });
  }
}