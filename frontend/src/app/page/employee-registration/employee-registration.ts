import { Component, inject } from '@angular/core';
import { EmployeeService } from '../../service/employee-service';
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';
import { Navbar } from '../../components/navbar/navbar';
import { Employee } from '../../model/employee';
import { EmployeeType } from '../../model/employee-type';
import { ToastService } from '../../service/toast-service';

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
      name: new FormControl<string>('', [Validators.required, Validators.maxLength(100)]),
      matriculation: new FormControl<string>('', [Validators.required, Validators.minLength(10), Validators.maxLength(10)]),
      email: new FormControl<string>('', [Validators.required, Validators.maxLength(30), Validators.email]),
      phone: new FormControl<string>('', [Validators.required, Validators.maxLength(30)]),
      birthDate: new FormControl<string>('', [Validators.required]),
      cpf: new FormControl<string>('', [Validators.required, Validators.maxLength(11)]),
      salary: new FormControl<string>('', [Validators.required]),
      commission: new FormControl<string>('', []),
      employeeStatus: new FormControl<string>('', [Validators.required]),
      employeeType: new FormControl<string>('', [Validators.required])
    })
  }


  registerEmployee() {
    let employee: Employee = {
      id: null,
      name: this.employeeForm.value.name,
      matriculation: this.employeeForm.value.matriculation,
      email: this.employeeForm.value.email,
      phone: this.employeeForm.value.phone,
      birthDate: this.employeeForm.value.birthDate,
      cpf: this.employeeForm.value.cpf,
      salary: this.employeeForm.value.salary,
      commission: this.employeeForm.value.commission,
      employeeStatus: this.employeeForm.value.employeeStatus,
      employeeType: this.employeeForm.value.employeeType,
      sales: null
    };

    this.employeeService.registerEmployee(employee)
    .then(() => {
      this.toastService.success('Funcionário registrado.');
    }).catch((error) => {
      let messsage: string = error.error.message;
      this.toastService.error(messsage);
    });
  }
}
