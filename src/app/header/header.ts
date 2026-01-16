import { Component, inject, signal } from '@angular/core';
import { RouterLink } from "@angular/router";
import { Payroll } from '../services/payroll';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './header.html',
  styleUrls: ['./header.scss'],
})
export class Header {
  payroll = inject(Payroll);
  isSearchOpen = signal(false);
  searchText = signal('');

  toggleSearch() {
    this.isSearchOpen.update(v => !v);
    if (!this.isSearchOpen()) {
      this.searchText.set('');
      this.payroll.setSearchTerm('');
    }
  }

  onSearch(event: Event) {
    const value = (event.target as HTMLInputElement).value;
    this.searchText.set(value);
    this.payroll.setSearchTerm(value);
  }
}
