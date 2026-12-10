import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { firstValueFrom } from 'rxjs';

export interface EmployeeRequest {
  name: string | null;
  matriculation: string | null;
  email: string | null;
  phone: string | null;
  birthDate: Date | null;
  cpf: string | null;
  salary: number | null;
  commission: number | null;
  employeeStatus: string | null;
  employeeType: string | null;
}

export interface EmployeeResponse {
  id: string | null;
  name: string | null;
  matriculation: string | null;
  email: string | null;
  phone: string | null;
  birthDate: Date | null;
  cpf: string | null;
  salary: number | null;
  commission: number | null;
  employeeStatus: string | null;
  employeeType: string | null;
}

@Injectable({
  providedIn: 'root',
})
export class EmployeeService {
  private apiUrl = 'http://localhost:8080/employees';

  constructor(private http: HttpClient) {}

  async registerEmployee(request: EmployeeRequest): Promise<EmployeeResponse> {
    try {
      return await firstValueFrom(this.http.post<EmployeeResponse>(this.apiUrl, request));
    } catch (error) {
      if (error instanceof HttpErrorResponse) {
        throw new Error(error.error.message);
      }
      
      throw new Error('O correu um erro na requisição.');
    }
  }
}
