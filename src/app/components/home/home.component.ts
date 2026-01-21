import { Component } from '@angular/core';
import { DashboardComponent } from '../dashboard/dashboard.component';
import { TransactionListComponent } from '../transactions/transaction-list/transaction-list.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [DashboardComponent, TransactionListComponent],
  template: `
    <app-dashboard></app-dashboard>
    <app-transaction-list></app-transaction-list>
  `,
  styles: [],
})
export class HomeComponent {}
