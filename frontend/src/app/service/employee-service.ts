import { HttpClient } from '@angular/common/http';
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

  registerEmployee(request: EmployeeRequest): Promise<EmployeeResponse> {
    return firstValueFrom(this.http.post<EmployeeResponse>(this.apiUrl, request));
  }
}
