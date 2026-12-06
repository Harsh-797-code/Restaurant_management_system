
import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Customer as CustomerService } from '../../services/customer';

@Component({
  selector: 'app-customer',
  imports: [CommonModule, FormsModule],
  templateUrl: './customer.html',
  styleUrl: './customer.css'
})
export class Customer implements OnInit {

  customers: any[] = [];

  customerForm = {
    customerName: '',
    phone: '',
    email: ''
  };

  editingCustomerId: number | null = null;

  searchPhone = '';

  loading = false;
  errorMessage = '';
  successMessage = '';
  saving = false;

 constructor(private customerService: CustomerService,
  private cdr: ChangeDetectorRef) {}

  ngOnInit(): void {
    this.loadCustomers();
  }

 loadCustomers(): void {
  this.loading = true;
  this.errorMessage = '';

  this.customerService.getAllCustomers().subscribe({
    next: (data) => {
      this.customers = data;
      this.loading = false;
      this.cdr.detectChanges();
    },
    error: () => {
      this.errorMessage = 'Unable to load customers.';
      this.loading = false;
      this.cdr.detectChanges();
    }
  });
}
  saveCustomer(): void {
  if (this.saving) {
    return;
  }

  if (
    !this.customerForm.customerName.trim() ||
    !this.customerForm.phone.trim()
  ) {
    this.errorMessage = 'Customer name and phone are required.';
    this.successMessage = '';
    return;
  }

  this.errorMessage = '';
  this.successMessage = '';
  this.saving = true;

  const isEditing = this.editingCustomerId !== null;

  const request = isEditing
    ? this.customerService.updateCustomer(
        this.editingCustomerId!,
        this.customerForm
      )
    : this.customerService.createCustomer(this.customerForm);

  request.subscribe({
    next: () => {
      this.successMessage = isEditing
        ? 'Customer updated successfully!'
        : 'Customer added successfully!';

      this.saving = false;
      this.resetForm();
      this.loadCustomers();
    },

    error: (error) => {
      this.saving = false;
      this.errorMessage =
        error.error?.message || 'Unable to save customer.';
    }
  });
}


  editCustomer(customer: any): void {
    this.editingCustomerId = customer.customerId;

    this.customerForm = {
      customerName: customer.customerName,
      phone: customer.phone,
      email: customer.email || ''
    };

    this.errorMessage = '';
    this.successMessage = '';
  }

  deleteCustomer(id: number): void {

    if (!confirm('Are you sure you want to delete this customer?')) {
      return;
    }

    this.customerService.deleteCustomer(id).subscribe({
      next: () => {
        this.successMessage = 'Customer deleted successfully!';
        this.loadCustomers();
      },
      error: () => {
        this.errorMessage = 'Unable to delete customer.';
      }
    });
  }

  searchCustomer(): void {

    if (!this.searchPhone.trim()) {
      this.loadCustomers();
      return;
    }

    this.loading = true;
    this.errorMessage = '';

    this.customerService.searchCustomerByPhone(this.searchPhone).subscribe({
      next: (customer) => {
        this.customers = customer ? [customer] : [];
        this.loading = false;
      },
      error: () => {
        this.customers = [];
        this.errorMessage = 'No customer found with this phone number.';
        this.loading = false;
      }
    });
  }

  resetForm(): void {
    this.customerForm = {
      customerName: '',
      phone: '',
      email: ''
    };

    this.editingCustomerId = null;
    this.errorMessage = '';
  }

  cancelEdit(): void {
    this.resetForm();
  }
}
