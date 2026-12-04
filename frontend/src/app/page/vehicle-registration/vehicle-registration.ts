import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Navbar } from '../../components/navbar/navbar';
import { Vehicle } from '../../model/vehicle';
import { Model } from '../../model/model';
import { ToastService } from '../../service/toast-service';
import { VehicleService } from '../../service/vehicle-service';

@Component({
  standalone: true,
  imports: [Navbar, ReactiveFormsModule],
  selector: 'app-vehicle-registration',
  styleUrl: './vehicle-registration.css',
  templateUrl: './vehicle-registration.html',
})
export class VehicleRegistration {
  private vehicleService = inject(VehicleService);
  private toastService = inject(ToastService);

  vehicleForm: FormGroup;

  constructor() {
    this.vehicleForm = new FormGroup({
      plate: new FormControl<string>('', [Validators.required, Validators.maxLength(10)]),
      color: new FormControl<string>('', [Validators.required, Validators.maxLength(30)]),
      price: new FormControl<string>('', [Validators.required]),
      modelName: new FormControl<string>('', [Validators.required, Validators.maxLength(30)]),
      transmissionType: new FormControl<string>('', [Validators.required]),
      vehicleStatus: new FormControl<string>('', [Validators.required]) 
    })
  }

  registerVehicle() {
    const model: Model = { 
      id: null, 
      name: this.vehicleForm.value.modelName,
      brand: null, 
      vehicles: null 
    }

    const vehicle: Vehicle = { 
      id: null,
      plate: this.vehicleForm.value.plate,
      transmissionType: this.vehicleForm.value.transmissionType,
      vehicleStatus: this.vehicleForm.value.vehicleStatus,
      color: this.vehicleForm.value.color,
      price: this.vehicleForm.value.price,
      model: model,
      items: null
    }

    this.vehicleService.registerVehicle(vehicle)
    .then(() => { 
      this.toastService.success('Veículo registrado.') 
    })
    .catch((error) => { 
      let message = error.error.message;
      this.toastService.error(message); 
    });
  }
}
