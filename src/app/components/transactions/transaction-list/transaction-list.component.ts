import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { TransactionService } from '../../../services/api/transaction.service';
import { PropertyStateService } from '../../../services/state/property-state.service';
import { Transaction } from '../../../models/transaction.model';

@Component({
  selector: 'app-transaction-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './transaction-list.component.html',
  styleUrl: './transaction-list.component.css',
})
export class TransactionListComponent implements OnInit {
  transactions: Transaction[] = [];

  constructor(
    private txnService: TransactionService,
    private state: PropertyStateService,
  ) {}

  ngOnInit() {
    this.loadTransactions();
  }

  loadTransactions() {
    this.state.get().subscribe((id) =>
      this.txnService.getByProperty(id).subscribe((data) => {
        this.transactions = data.sort(
          (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
        );
      }),
    );
  }

  delete(id: number | undefined) {
    if (!id) return;
    if (confirm('Are you sure you want to delete this transaction?')) {
      this.txnService.delete(id).subscribe(() => {
        this.loadTransactions();
      });
    }
  }

  getCategoryClass(category: string): string {
    return category.toLowerCase().replace(/\s+/g, '-');
  }
}
