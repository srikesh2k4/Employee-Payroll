import { Component, effect, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { IEmployee, Payroll } from '../services/payroll';

@Component({
  selector: 'app-addemployee',
  standalone: true,
  imports: [],
  templateUrl: './addemployee.html',
  styleUrls: ['./addemployee.scss'],
})
export class Addemployee {
  private payroll = inject(Payroll);
  private router = inject(Router);

  isEditMode = signal(false);
  name = signal<string>('');
  image = signal<string>('');
  gender = signal<string>('');
  departments = signal<string[]>([]);
  salary = signal<number>(0);
  startDate = signal<string>('');
  notes = signal<string>('');

  constructor() {
    effect(() => {
      const emp = this.payroll.editEmployee();
      if (emp) {
        this.isEditMode.set(true);
        this.name.set(emp.name);
        this.image.set(emp.image);
        this.gender.set(emp.gender);
        this.departments.set([...emp.departments]);
        this.salary.set(emp.salary);
        this.startDate.set(emp.startDate);
        this.notes.set(emp.notes || '');
      }
    });
  }

  toggleDepartment(dept: string): void {
    const current = this.departments();
    if (current.includes(dept)) {
      this.departments.set(current.filter(d => d !== dept));
    } else {
      this.departments.set([...current, dept]);
    }
  }

  isDeptChecked(dept: string): boolean {
    return this.departments().includes(dept);
  }

  onSubmit(event: Event) {
    event.preventDefault();
    const employee: IEmployee = {
      name: this.name(),
      image: this.image(),
      gender: this.gender(),
      departments: this.departments(),
      salary: this.salary(),
      startDate: this.startDate(),
      notes: this.notes()
    };

    if (this.isEditMode()) {
      this.payroll.updatePayroll(employee).subscribe({
        next: () => {
          this.payroll.updateLocal(employee);
          this.payroll.clearEditEmployee();
          this.router.navigate(['/']);
        },
        error: () => {
          this.payroll.updateLocal(employee);
          this.payroll.clearEditEmployee();
          this.router.navigate(['/']);
        }
      });
    } else {
      this.payroll.addPayroll(employee).subscribe({
        next: () => {
          this.payroll.addToLocal(employee);
          this.router.navigate(['/']);
        },
        error: () => {
          this.payroll.addToLocal(employee);
          this.router.navigate(['/']);
        }
      });
    }
  }

  cancel() {
    this.payroll.clearEditEmployee();
    this.router.navigate(['/']);
  }

  reset() {
    this.name.set('');
    this.image.set('');
    this.gender.set('');
    this.departments.set([]);
    this.salary.set(0);
    this.startDate.set('');
    this.notes.set('');
  }
}
