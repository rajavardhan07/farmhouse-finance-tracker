import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { TransactionFormComponent } from './components/transactions/transaction-form/transaction-form.component';

export const routes: Routes = [
  {
    path: '',
    component: HomeComponent,
  },
  {
    path: 'add-transaction',
    component: TransactionFormComponent,
  },
  {
    path: '**',
    redirectTo: '',
  },
];
