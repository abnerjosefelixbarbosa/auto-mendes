import { Component, inject } from '@angular/core';
import { Navbar } from '../../components/navbar/navbar';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ToastService } from '../../service/toast-service';
import { CustomerRequest, CustomerService } from '../../service/customer-service';

@Component({
  standalone: true,
  imports: [ReactiveFormsModule, Navbar],
  selector: 'app-customer-registration',
  styleUrl: './customer-registration.css',
  templateUrl: './customer-registration.html',
})
export class CustomerRegistration {
  private toastService: ToastService = inject(ToastService);
  private customerService: CustomerService = inject(CustomerService);

  customerForm: FormGroup;

  constructor() {
    this.customerForm = new FormGroup({
      name: new FormControl('', [Validators.required, Validators.maxLength(100)]),
      document: new FormControl('', [Validators.required, Validators.maxLength(14)]),
      email: new FormControl('', [Validators.required, Validators.email, Validators.maxLength(30)]),
      phone: new FormControl('', [Validators.required, Validators.maxLength(30)]),
      customerType: new FormControl('', [Validators.required]),
    });
  }

  async registerCustomer() {
    try {
      const request: CustomerRequest = {
        name: this.customerForm.value.name,
        document: this.customerForm.value.document,
        email: this.customerForm.value.email,
        phone: this.customerForm.value.phone,
        customerType: this.customerForm.value.customerType,
      };

      await this.customerService.registerCustomer(request);

      this.toastService.success('Cliente registrado.');
    } catch (error) {
      if (error instanceof Error) {
        this.toastService.error(error.message);
      }
    }
  }
}
