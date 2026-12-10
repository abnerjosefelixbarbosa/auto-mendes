import { HttpClient, HttpErrorResponse } from "@angular/common/http";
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

  async registerVehicle(request: VehicleRequest): Promise<VehicleResponse> {
    try {
      return await firstValueFrom(this.http.post<VehicleResponse>(`${this.url}/vehicles`, request));
    } catch (error) {
      if (error instanceof HttpErrorResponse) {
        throw new Error(error.error.message);  
      }
      
      throw new Error('O correu um erro na requisição.');
    }
  }
}