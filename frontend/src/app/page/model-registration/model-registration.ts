import { Component, inject } from '@angular/core';
import { Navbar } from '../../components/navbar/navbar';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Model } from '../../model/model';
import { Brand } from '../../model/brand';
import { ModelService } from '../../service/model-service';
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
      name: new FormControl<string>('', [Validators.required, Validators.maxLength(30)]),
      brandName: new FormControl<string>('', [Validators.required, Validators.maxLength(30)]),
    });
  }

  registerModel() {
    const brand: Brand = { 
      id: null, 
      name: this.modelForm.value.brandName, 
      models: null
    }

    const model: Model = { 
      id: null, 
      name: this.modelForm.value.name, 
      brand: brand, 
      vehicles: null 
    };

    this.modelService.registerModel(model).then(() => {
      this.toastService.success('Model registrado.');
    }).catch((error) => {
      let message = error.error.message;
      this.toastService.error(message);
    });
  }
}
