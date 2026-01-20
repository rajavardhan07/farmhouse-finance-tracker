import { Component } from '@angular/core';
import { HeaderComponent } from './components/header/header.component';
import { PropertySwitcherComponent } from './components/property-switcher/property-switcher.component';
import { TransactionFormComponent } from './components/transactions/transaction-form/transaction-form.component';
import { TransactionListComponent } from './components/transactions/transaction-list/transaction-list.component';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    HeaderComponent,
    PropertySwitcherComponent,
    DashboardComponent,
    TransactionFormComponent,
    TransactionListComponent,
    RouterOutlet,
  ],
  template: `
    <app-header />
    <app-property-switcher />
    <app-dashboard />
    <app-transaction-form />
    <app-transaction-list />
    <router-outlet />
  `,
})
export class AppComponent {}
