import { Component, signal } from '@angular/core';

interface Employee {
  image: string;
  name: string;
  gender: string;
  departments: string[];
  salary: number;
  startDate: string;
}

@Component({
  selector: 'app-main',
  standalone: true,
  imports: [],
  templateUrl: './main.html',
  styleUrls: ['./main.scss'],
})
export class Main {
  employees = signal<Employee[]>([
    {
      image: 'https://img.freepik.com/free-photo/young-beautiful-girl-posing-black-leather-jacket-park_1153-8104.jpg',
      name: 'Alexa Kumari',
      gender: 'Female',
      departments: ['Sales', 'HR', 'Finance'],
      salary: 50000,
      startDate: '1 Nov 2026'
    },
    {
      image: 'https://randomuser.me/api/portraits/men/32.jpg',
      name: 'Rahul Sharma',
      gender: 'Male',
      departments: ['IT', 'HR', 'Finance','Sales'],
      salary: 65000,
      startDate: '12 Aug 2025'
    }
  ])

}
