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
      plate: new FormControl<string>('', [
        Validators.required, 
        Validators.maxLength(10)
      ]),
      color: new FormControl<string>('', [
        Validators.required, 
        Validators.maxLength(30)
      ]),
      price: new FormControl<string | null>(null, [
        Validators.required
      ]),
      modelName: new FormControl<string>('', [
        Validators.required, 
        Validators.maxLength(30)
      ]),
      transmissionType: new FormControl<string>('', [
        Validators.required
      ]),
      vehicleStatus: new FormControl<string>('', [
        Validators.required
      ]),
    });
  }

  async registerVehicle() {
    try {
      const request: VehicleRequest = {
        plate: this.vehicleForm.value.plate,
        color: this.vehicleForm.value.color,
        price: Number(this.vehicleForm.value.price).toFixed(2),
        modelName: this.vehicleForm.value.modelName,
        transmissionType: this.vehicleForm.value.transmissionType,
        vehicleStatus: this.vehicleForm.value.vehicleStatus,
      };

      await this.vehicleService.registerVehicle(request);

      this.toastService.success('Veículo registrado.');
    } catch (error) {
      if (error instanceof Error) {
        this.toastService.error(error.message);
      }
    }
  }
}
