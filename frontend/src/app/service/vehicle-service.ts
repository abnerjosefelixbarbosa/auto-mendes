import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { firstValueFrom } from "rxjs";
import { TransmissionType } from "../model/transmission-type";
import { VehicleStatus } from "../model/vehicle-status";
import { Vehicle } from "../model/vehicle";

interface VehicleRequest {
  plate: string | null,
  transmissionType: TransmissionType | null,
  vehicleStatus: VehicleStatus | null,
  color: string | null,
  price: number | string | undefined | null,
  modelName: string | null | undefined
}

@Injectable({
  providedIn: 'root',
})
export class VehicleService {
  private url = 'http://localhost:8080';

  constructor(private http: HttpClient) {}

  registerVehicle(vehicle: Vehicle): Promise<Vehicle> {
    const request: VehicleRequest = {
      color: vehicle.color,
      modelName: vehicle.model?.name,
      plate: vehicle.plate,
      price: vehicle.price?.toFixed(2),
      transmissionType: vehicle.transmissionType,
      vehicleStatus: vehicle.vehicleStatus
    };

    return firstValueFrom(this.http.post<Vehicle>(`${this.url}/vehicles`, request));
  }
}