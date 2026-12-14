import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { firstValueFrom } from 'rxjs';

export interface CustomerRequest {
  name: string | null,
  document: string | null,
  email: string | null,
  phone: string | null,
  customerType: string | null
}

export interface CustomerResponse {
  id: string,
  name: string,
  document: string,
  email: string,
  phone: string,
  customerType: string
}

@Injectable({
  providedIn: 'root',
})
export class CustomerService {
  private url = 'http://localhost:8080';

  constructor(private http: HttpClient) {}

  async registerCustomer(request: CustomerRequest) : Promise<CustomerResponse> {
    try {
      return await firstValueFrom(this.http.post<CustomerResponse>(`${this.url}/customers`, request));
    } catch (error) {
      if (error instanceof HttpErrorResponse) {
        throw new Error(error.error.message);
      }

      throw new Error('O correu um erro na requisição.');
    }
  }
}
