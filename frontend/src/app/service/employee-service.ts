import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Employee } from '../model/employee';
import { firstValueFrom } from 'rxjs';
import { EmployeeStatus } from '../model/employee-status';
import { EmployeeType } from '../model/employee-type';

interface EmployeeRequest {
  name: string | null;
  matriculation: string | null;
  email: string | null;
  phone: string | null;
  birthDate: Date | null;
  cpf: string | null;
  salary: number | string | null | undefined;
  commission: number | null;
  employeeStatus: EmployeeStatus | null;
  employeeType: EmployeeType | null;
}

@Injectable({
  providedIn: 'root',
})
export class EmployeeService {
  private apiUrl = 'http://localhost:8080/employees';

  constructor(private http: HttpClient) {}

  registerEmployee(employee: Employee): Promise<Employee> {
    let employeeRequest: EmployeeRequest = {
      name: employee.name,
      matriculation: employee.matriculation,
      email: employee.email,
      phone: employee.phone,
      birthDate: employee.birthDate,
      cpf: employee.cpf,
      salary: employee.salary?.toFixed(2),
      commission: employee.commission,
      employeeStatus: employee.employeeStatus,
      employeeType: employee.employeeType,
    };

    return firstValueFrom(this.http.post<Employee>(this.apiUrl, employeeRequest));
  }
}
