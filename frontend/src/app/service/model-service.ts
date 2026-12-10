import { HttpClient, HttpErrorResponse } from "@angular/common/http";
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

  async registerModel(request: ModelRequest): Promise<ModelResponse> {
    try {
      return await firstValueFrom(this.http.post<ModelResponse>(`${this.url}/models`, request));
    } catch (error) {
      if (error instanceof HttpErrorResponse) {
        throw new Error(error.error.message);
      }
      
      throw new Error('O correu um erro na requisição.');
    }
  }
}