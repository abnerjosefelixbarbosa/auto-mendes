import { Routes } from '@angular/router';
import { EmployeeRegistration } from './page/employee-registration/employee-registration';
import { BrandRegistration } from './page/brand-registration/brand-registration';
import { Home } from './page/home/home';
import { ModelRegistration } from './page/model-registration/model-registration';
import { VehicleRegistration } from './page/vehicle-registration/vehicle-registration';
import { CustomerRegistration } from './page/customer-registration/customer-registration';
import { BrandListing } from './page/brand-listing/brand-listing';

export const routes: Routes = [
    { path: '', component: Home },
    { path: 'employee-registration', component: EmployeeRegistration},
    { path: 'brand-registration', component: BrandRegistration },
    { path: 'brand-listing', component: BrandListing },
    { path: 'model-registration', component: ModelRegistration },
    { path: 'vehicle-registration', component: VehicleRegistration },
    { path: 'customer-registration', component: CustomerRegistration }
];
