import { finalize } from 'rxjs';
import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Reservation as ReservationService } from '../../services/reservation';
import { Customer as CustomerService } from '../../services/customer';
import { DiningTable as DiningTableService } from '../../services/dining-table';

@Component({
  selector: 'app-reservation',
  imports: [CommonModule, FormsModule],
  templateUrl: './reservation.html',
  styleUrl: './reservation.css'
})
export class Reservation implements OnInit {

  reservations: any[] = [];
  customers: any[] = [];
  diningTables: any[] = [];

  reservationForm = {
    customer: { customerId: 0 },
    diningTable: { tableId: 0 },
    reservationDate: '',
    startTime: '',
    endTime: '',
    guestCount: 1,
    status: 'BOOKED',
    specialRequest: ''
  };

  editingReservationId: number | null = null;
  loading = false;
  errorMessage = '';
  successMessage = '';

 constructor(
  private reservationService: ReservationService,
  private customerService: CustomerService,
  private diningTableService: DiningTableService,
  private cdr: ChangeDetectorRef
) {}

  ngOnInit(): void {
    this.loadReservations();
    this.loadCustomers();
    this.loadDiningTables();
  }

  loadReservations(): void {
  this.loading = true;
  this.errorMessage = '';
  this.cdr.markForCheck();

  this.reservationService.getAllReservations()
    .pipe(
      finalize(() => {
        this.loading = false;
        this.cdr.markForCheck();
      })
    )
    .subscribe({
      next: (data) => {
        this.reservations = Array.isArray(data) ? data : [];
        console.log('RESERVATIONS LOADED:', this.reservations);
        this.cdr.markForCheck();
      },
      error: (error) => {
        console.error('ERROR LOADING RESERVATIONS:', error);
        this.reservations = [];
        this.errorMessage = 'Unable to load reservations.';
        this.cdr.markForCheck();
      }
    });
}

  loadCustomers(): void {
  this.customerService.getAllCustomers().subscribe({
    next: (data) => {
      this.customers = Array.isArray(data) ? data : [];

      console.log('CUSTOMERS LOADED:', this.customers);
      console.log('CUSTOMER COUNT:', this.customers.length);

      this.cdr.detectChanges();
    },
    error: (error) => {
      console.error('ERROR LOADING CUSTOMERS:', error);
      this.customers = [];
      this.errorMessage = 'Unable to load customers.';
      this.cdr.detectChanges();
    }
  });
}
  loadDiningTables(): void {
    this.diningTableService.getAllTables().subscribe({
      next: (data) => {
        this.diningTables = data;
      },
      error: () => {
        this.errorMessage = 'Unable to load dining tables.';
      }
    });
  }

  saveReservation(): void {
    if (
      this.reservationForm.customer.customerId <= 0 ||
      this.reservationForm.diningTable.tableId <= 0 ||
      !this.reservationForm.reservationDate ||
      !this.reservationForm.startTime ||
      !this.reservationForm.endTime ||
      this.reservationForm.guestCount <= 0
    ) {
      this.errorMessage = 'Please enter all required reservation details.';
      return;
    }

    this.errorMessage = '';
    this.successMessage = '';

    if (this.editingReservationId === null) {
      this.reservationService.createReservation(
        this.reservationForm
      ).subscribe({
        next: () => {
          this.successMessage = 'Reservation created successfully!';
          this.resetForm();
          this.loadReservations();
        },
        error: () => {
          this.errorMessage =
            'Unable to create reservation. Check customer, table, date and time.';
        }
      });
    } else {
      const updateData = {
        reservationDate: this.reservationForm.reservationDate,
        startTime: this.reservationForm.startTime,
        endTime: this.reservationForm.endTime,
        guestCount: this.reservationForm.guestCount,
        specialRequest: this.reservationForm.specialRequest
      };

      this.reservationService.updateReservation(
        this.editingReservationId,
        updateData
      ).subscribe({
        next: () => {
          this.successMessage = 'Reservation updated successfully!';
          this.resetForm();
          this.loadReservations();
        },
        error: () => {
          this.errorMessage = 'Unable to update reservation.';
        }
      });
    }
  }

  editReservation(reservation: any): void {
    this.editingReservationId = reservation.reservationId;

    this.reservationForm = {
      customer: {
        customerId: reservation.customer?.customerId || 0
      },
      diningTable: {
        tableId: reservation.diningTable?.tableId || 0
      },
      reservationDate: reservation.reservationDate,
      startTime: reservation.startTime,
      endTime: reservation.endTime,
      guestCount: reservation.guestCount,
      status: reservation.status,
      specialRequest: reservation.specialRequest || ''
    };

    this.errorMessage = '';
    this.successMessage = '';
  }

  deleteReservation(id: number): void {
    if (!confirm('Are you sure you want to delete this reservation?')) {
      return;
    }

    this.reservationService.deleteReservation(id).subscribe({
      next: () => {
        this.successMessage = 'Reservation deleted successfully!';
        this.loadReservations();
      },
      error: () => {
        this.errorMessage = 'Unable to delete reservation.';
      }
    });
  }

  cancelReservation(id: number): void {
    if (!confirm('Are you sure you want to cancel this reservation?')) {
      return;
    }

    this.reservationService.cancelReservation(id).subscribe({
      next: () => {
        this.successMessage = 'Reservation cancelled successfully!';
        this.loadReservations();
      },
      error: () => {
        this.errorMessage = 'Unable to cancel reservation.';
      }
    });
  }

  checkInReservation(id: number): void {
    this.reservationService.checkInReservation(id).subscribe({
      next: () => {
        this.successMessage = 'Customer checked in successfully!';
        this.loadReservations();
      },
      error: () => {
        this.errorMessage = 'Unable to check in customer.';
      }
    });
  }

  resetForm(): void {
    this.reservationForm = {
      customer: { customerId: 0 },
      diningTable: { tableId: 0 },
      reservationDate: '',
      startTime: '',
      endTime: '',
      guestCount: 1,
      status: 'BOOKED',
      specialRequest: ''
    };

    this.editingReservationId = null;
    this.errorMessage = '';
  }

  cancelEdit(): void {
    this.resetForm();
  }
}
