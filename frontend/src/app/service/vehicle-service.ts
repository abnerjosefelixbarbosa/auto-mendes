import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { firstValueFrom } from "rxjs";
import { ModelResponse } from "./model-service";

export interface VehicleRequest {
  plate: string | null,
  transmissionType: string | null,
  vehicleStatus: string | null,
  color: string | null,
  price: number | string | null,
  modelName: string | null
}

export interface VehicleResponse {
  id: string | null,
  plate: string | null,
  transmissionType: string | null,
  vehicleStatus: string | null,
  color: string | null,
  price: number | null,
  model: ModelResponse | null
}

@Injectable({
  providedIn: 'root',
})
export class VehicleService {
  private url = 'http://localhost:8080';

  constructor(private http: HttpClient) {}

  registerVehicle(request: VehicleRequest): Promise<VehicleResponse> {
    return firstValueFrom(this.http.post<VehicleResponse>(`${this.url}/vehicles`, request));
  }
}