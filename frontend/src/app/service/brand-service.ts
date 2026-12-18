import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { firstValueFrom } from 'rxjs';

export interface BrandRequest {
  name: string | null;
}

export interface BrandResponse {
  id: string | null;
  name: string | null;
}

@Injectable({
  providedIn: 'root',
})
export class BrandService {
  private url = 'http://localhost:8080';

  constructor(private http: HttpClient) {}

  async registerBrand(request: BrandRequest): Promise<BrandResponse> {
    try {
      return await firstValueFrom(this.http.post<BrandResponse>(`${this.url}/brands`, request));
    } catch (error) {
      if (error instanceof HttpErrorResponse) {
        throw new Error(error.error.message);
      }

      throw new Error('O correu um erro na requisição.');
    }
  }

  async listBrands(): Promise<BrandResponse[]> {
    try {
      return await firstValueFrom(this.http.get<BrandResponse[]>(`${this.url}/brands`)).then((value: any) => value.content);
    } catch (error) {
      if (error instanceof HttpErrorResponse) {
        throw new Error(error.error.message);
      }

      throw new Error('O correu um erro na requisição.');
    }
  }
}
