import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Navbar } from '../../components/navbar/navbar';
import { ToastService } from '../../service/toast-service';
import { VehicleRequest, VehicleService } from '../../service/vehicle-service';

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
      price: new FormControl<string | null>(null, [Validators.required]),
      modelName: new FormControl<string>('', [Validators.required, Validators.maxLength(30)]),
      transmissionType: new FormControl<string>('', [Validators.required]),
      vehicleStatus: new FormControl<string>('', [Validators.required]),
    });
  }

  registerVehicle() {
    const request: VehicleRequest = {
      plate: this.vehicleForm.value.plate,
      color: this.vehicleForm.value.color,
      price: Number(this.vehicleForm.value.price).toFixed(2),
      modelName: this.vehicleForm.value.modelName,
      transmissionType: this.vehicleForm.value.transmissionType,
      vehicleStatus: this.vehicleForm.value.vehicleStatus,
    };

    this.vehicleService
      .registerVehicle(request)
      .then(() => {
        this.toastService.success('Veículo registrado.');
      })
      .catch((error) => {
        let message = error.error.message;
        this.toastService.error(message);
      });
  }
}
