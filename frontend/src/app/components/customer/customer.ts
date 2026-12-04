
import { Component, OnInit } from '@angular/core';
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

  constructor(private customerService: CustomerService) {}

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
      },
      error: () => {
        this.errorMessage = 'Unable to load customers.';
        this.loading = false;
      }
    });
  }

  saveCustomer(): void {

    if (!this.customerForm.customerName.trim() ||
        !this.customerForm.phone.trim()) {
      this.errorMessage = 'Customer name and phone are required.';
      return;
    }

    this.errorMessage = '';
    this.successMessage = '';

    if (this.editingCustomerId === null) {

      this.customerService.createCustomer(this.customerForm).subscribe({
        next: () => {
          this.successMessage = 'Customer added successfully!';
          this.resetForm();
          this.loadCustomers();
        },
        error: (error) => {
          this.errorMessage = error.error?.message ||
            'Unable to add customer. Phone number may already exist.';
        }
      });

    } else {

      this.customerService.updateCustomer(
        this.editingCustomerId,
        this.customerForm
      ).subscribe({
        next: () => {
          this.successMessage = 'Customer updated successfully!';
          this.resetForm();
          this.loadCustomers();
        },
        error: () => {
          this.errorMessage = 'Unable to update customer.';
        }
      });

    }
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
