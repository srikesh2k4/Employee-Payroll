import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { Observable } from 'rxjs';

export interface IEmployee {
  id?: number;
  image: string;
  name: string;
  gender: string;
  departments: string[];
  salary: number;
  startDate: string;
  notes?: string;
}

@Injectable({
  providedIn: 'root',
})
export class Payroll {
  private http = inject(HttpClient);
  private _employee = signal<IEmployee[]>([]);
  private _editEmployee = signal<IEmployee | null>(null);
  private _searchTerm = signal<string>('');

  employees = this._employee.asReadonly();
  editEmployee = this._editEmployee.asReadonly();
  searchTerm = this._searchTerm.asReadonly();
  loading = signal(true);
  error = signal<string | null>(null);

  loadEmployee() {
    this.loading.set(true);
    this.http.get<IEmployee[]>('https://mocki.io/v1/0efd6a3e-2ada-4429-aa86-58d17bcbd822').subscribe({
      next: data => {
        this._employee.set(data);
        this.loading.set(false);
      },
      error: err => {
        this.error.set('Load failed');
        this.loading.set(false);
      }
    });
  }

  addPayroll(employee: IEmployee): Observable<IEmployee> {
    return this.http.post<IEmployee>('https://mocki.io/v1/0efd6a3e-2ada-4429-aa86-58d17bcbd822', employee);
  }

  addToLocal(employee: IEmployee) {
    this._employee.update(list => [...list, employee]);
  }

  updatePayroll(employee: IEmployee): Observable<IEmployee> {
    return this.http.put<IEmployee>(`https://mocki.io/v1/0efd6a3e-2ada-4429-aa86-58d17bcbd822/${employee.id}`, employee);
  }

  updateLocal(employee: IEmployee) {
    this._employee.update(list => list.map(e => e.name === employee.name ? employee : e));
  }

  deleteEmployee(name: string) {
    this._employee.update(emp => emp.filter(e => e.name !== name));
  }

  setEditEmployee(employee: IEmployee | null) {
    this._editEmployee.set(employee);
  }

  clearEditEmployee() {
    this._editEmployee.set(null);
  }

  setSearchTerm(term: string) {
    this._searchTerm.set(term);
  }
}
