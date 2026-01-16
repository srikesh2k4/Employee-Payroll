import { Component, computed, inject } from '@angular/core';
import { Router } from '@angular/router';
import { IEmployee, Payroll } from '../services/payroll';

@Component({
  selector: 'app-main',
  standalone: true,
  imports: [],
  templateUrl: './main.html',
  styleUrls: ['./main.scss'],
})
export class Main {
  payroll = inject(Payroll);
  router = inject(Router);
  loading = this.payroll.loading;
  error = this.payroll.error;

  filteredEmployees = computed(() => {
    const term = this.payroll.searchTerm().toLowerCase();
    const employees = this.payroll.employees();
    if (!term) return employees;
    return employees.filter(emp => emp.name.toLowerCase().includes(term));
  });

  constructor() {
    this.payroll.loadEmployee();
  }

  deleteEmployee(name: string) {
    this.payroll.deleteEmployee(name);
  }

  editEmployee(emp: IEmployee) {
    this.payroll.setEditEmployee(emp);
    this.router.navigate(['/add-employee']);
  }
}
