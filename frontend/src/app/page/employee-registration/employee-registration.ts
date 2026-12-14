import { Component, inject } from '@angular/core';
import { EmployeeRequest, EmployeeService } from '../../service/employee-service';
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';
import { Navbar } from '../../components/navbar/navbar';
import { ToastService } from '../../service/toast-service';
import { cpfValidator } from '../../utils/cpfValidator';

@Component({
  selector: 'app-employee-registration',
  standalone: true,
  imports: [Navbar, ReactiveFormsModule],
  styleUrl: './employee-registration.css',
  templateUrl: './employee-registration.html',
})
export class EmployeeRegistration {
  private employeeService: EmployeeService = inject(EmployeeService);
  private toastService: ToastService = inject(ToastService);

  employeeForm: FormGroup;

  constructor() {
    this.employeeForm = new FormGroup({
      name: new FormControl<string>('', [
        Validators.required, 
        Validators.maxLength(100)
      ]),
      matriculation: new FormControl<string>('', [
        Validators.required,
        Validators.minLength(10),
        Validators.maxLength(10),
      ]),
      email: new FormControl<string>('', [
        Validators.required,
        Validators.maxLength(30),
        Validators.email,
      ]),
      phone: new FormControl<string>('', [
        Validators.required, 
        Validators.maxLength(30)
      ]),
      birthDate: new FormControl<string>('', [
        Validators.required
      ]),
      cpf: new FormControl<string>('', [
        cpfValidator(),
        Validators.required, 
        Validators.maxLength(11)
      ]),
      salary: new FormControl<string>('', [
        Validators.required
      ]),
      commission: new FormControl<string | null>(null),
      employeeStatus: new FormControl<string>('', [
        Validators.required
      ]),
      employeeType: new FormControl<string>('', [
        Validators.required
      ]),
    });
  }

  async registerEmployee() {
    try {
      const request: EmployeeRequest = {
        name: this.employeeForm.value.name,
        matriculation: this.employeeForm.value.matriculation,
        email: this.employeeForm.value.email,
        phone: this.employeeForm.value.phone,
        birthDate: this.employeeForm.value.birthDate,
        cpf: this.employeeForm.value.cpf,
        salary: Number(this.employeeForm.value.salary).toFixed(2) as unknown as number,
        commission: this.employeeForm.value.commission,
        employeeStatus: this.employeeForm.value.employeeStatus,
        employeeType: this.employeeForm.value.employeeType,
      };

      await this.employeeService.registerEmployee(request);

      this.toastService.success('Funcionário registrado.');
    } catch (error) {
      if (error instanceof Error) {
        this.toastService.error(error.message);
      }
    }
  }
}
