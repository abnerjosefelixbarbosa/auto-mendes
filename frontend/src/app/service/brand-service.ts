import { HttpClient } from '@angular/common/http';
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

  registerBrand(request: BrandRequest): Promise<BrandResponse> {
    return firstValueFrom(this.http.post<BrandResponse>(`${this.url}/brands`, request));
  }
}
