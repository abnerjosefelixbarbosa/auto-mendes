import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { firstValueFrom } from "rxjs";
import { BrandResponse } from "./brand-service";

export interface ModelRequest {
  name: string | null;
  brandName: string | null;
}

export interface ModelResponse {
  id: string | null;
  name: string | null;
  brand: BrandResponse | null;
}

@Injectable({
  providedIn: 'root',
})
export class ModelService {
  private url = 'http://localhost:8080';

  constructor(private http: HttpClient) {}

  registerModel(request: ModelRequest): Promise<ModelResponse> {
    return firstValueFrom(this.http.post<ModelResponse>(`${this.url}/models`, request));
  }
}