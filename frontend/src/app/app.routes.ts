import { Routes } from '@angular/router';
import { EmployeeRegistration } from './page/employee-registration/employee-registration';
import { BrandRegistration } from './page/brand-registration/brand-registration';
import { Home } from './page/home/home';
import { ModelRegistration } from './page/model-registration/model-registration';
import { VehicleRegistration } from './page/vehicle-registration/vehicle-registration';

export const routes: Routes = [
    { path: '', component: Home },
    { path: 'employee-registration', component: EmployeeRegistration},
    { path: 'brand-registration', component: BrandRegistration },
    { path: 'model-registration', component: ModelRegistration },
    { path: 'vehicle-registration', component: VehicleRegistration }
];
