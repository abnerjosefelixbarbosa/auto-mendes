import { Component, inject } from '@angular/core';
import { Navbar } from '../../components/navbar/navbar';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ModelRequest, ModelService } from '../../service/model-service';
import { ToastService } from '../../service/toast-service';

@Component({
  imports: [Navbar, ReactiveFormsModule],
  standalone: true,
  selector: 'app-model-registration',
  styleUrl: './model-registration.css',
  templateUrl: './model-registration.html',
})
export class ModelRegistration {
  private modelService = inject(ModelService);
  private toastService = inject(ToastService);

  modelForm: FormGroup;

  constructor() {
    this.modelForm = new FormGroup({
      name: new FormControl<string>('', [
        Validators.required, 
        Validators.maxLength(30)
      ]),
      brandName: new FormControl<string>('', [
        Validators.required, 
        Validators.maxLength(30)
      ]),
    });
  }

  async registerModel() {
    try {
      const request: ModelRequest = {
        name: this.modelForm.value.name,
        brandName: this.modelForm.value.brandName,
      };

      await this.modelService.registerModel(request);

      this.toastService.success('Modelo registrado.');
    } catch (error) {
      if (error instanceof Error) {
        this.toastService.error(error.message);
      }
    }
  }
}
