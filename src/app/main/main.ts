import { Component } from '@angular/core';
import { EmployeeListTemplate } from '../employee-list-template/employee-list-template';

@Component({
  selector: 'app-main',
  imports: [EmployeeListTemplate],
  templateUrl: './main.html',
  styleUrl: './main.scss',
})
export class Main {

}
