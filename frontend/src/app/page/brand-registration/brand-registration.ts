import { Component, inject } from '@angular/core';
import { BrandRequest, BrandService } from '../../service/brand-service';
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
      name: new FormControl<string>('', [
        Validators.required, 
        Validators.maxLength(30)
      ]),
    });
  }

  async registerBrand() {
    try {
      const request: BrandRequest = {
        name: this.brandForm.value.name,
      };

      await this.brandService.registerBrand(request);

      this.toastService.success('Marca registrada.');
    } catch (error) {
      if (error instanceof Error) {
        this.toastService.error(error.message);
      }
    }
  }
}
