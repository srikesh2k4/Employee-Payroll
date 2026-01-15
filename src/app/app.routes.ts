import { Routes } from '@angular/router';
import { Main } from './main/main';
import { Addemployee } from './addemployee/addemployee';

export const routes: Routes = [
  {
    'path': '',
    component:Main,
    title: 'Employee Payroll Home'
  },
  {
    'path': 'add-employee',
    component:Addemployee,
    title: 'Add Employee'
  },
  {
    'path': '**',
    redirectTo: ''
  }
];
