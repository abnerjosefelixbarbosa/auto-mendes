import { Component, inject } from '@angular/core';
import { Brand } from '../../model/brand';
import { BrandService } from '../../service/brand-service';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ToastService } from '../../service/toast-service';
import { Navbar } from '../../components/navbar/navbar';

@Component({
  selector: 'app-brand-registration',
  standalone: true,
  imports: [ReactiveFormsModule, Navbar],
  styleUrl: './brand-registration.css',
  templateUrl: './brand-registration.html',
})
export class BrandRegistration {
  private brandService = inject(BrandService);
  private toastService = inject(ToastService);

  brandForm: FormGroup;

  constructor() {
    this.brandForm = new FormGroup({
      name: new FormControl<string>('', [Validators.required, Validators.maxLength(30)]),
    });
  }

  registerBrand() {
    const brand: Brand = { 
      id: null, 
      name: this.brandForm.value.name, 
      models: null 
    };

    this.brandService
      .registerBrand(brand)
      .then(() => {
        this.toastService.success('Marca registrada.');
      })
      .catch((error) => {
        let message = error.error.message;
        this.toastService.error(message);
      });
  }
}
