import { Component } from '@angular/core';
import { Navbar } from '../../components/navbar/navbar';
import { ReactiveFormsModule } from '@angular/forms';

@Component({
  standalone: true,
  imports: [ReactiveFormsModule, Navbar],
  selector: 'app-customer-registration',
  styleUrl: './customer-registration.css',
  templateUrl: './customer-registration.html',
})
export class CustomerRegistration {
  
}
