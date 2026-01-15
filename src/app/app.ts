import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './header/header';
import { Main } from './main/main';
import { Navbar } from './navbar/navbar';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header,Navbar],
  templateUrl: './app.html',
  styleUrls: ['./app.scss'],
  
})
export class App {
  protected readonly title = signal('Frontend');
}
