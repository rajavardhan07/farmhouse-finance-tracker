import { Injectable } from '@angular/core';
import { Transaction } from '../../models/transaction.model';

@Injectable({ providedIn: 'root' })
export class ExportService {
  exportToCSV(
    transactions: Transaction[],
    propertyName: string,
    filename?: string,
  ) {
    const headers = ['ID', 'Type', 'Category', 'Amount', 'Date', 'Note'];
    const rows = transactions.map((t) => [
      t.id,
      t.type,
      t.category,
      t.amount,
      t.date,
      t.note || '',
    ]);

    const csvContent = [
      headers.join(','),
      ...rows.map((row) => row.join(',')),
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download =
      filename ||
      `${propertyName}-transactions-${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
  }

  exportToJSON(
    transactions: Transaction[],
    propertyName: string,
    filename?: string,
  ) {
    const jsonContent = JSON.stringify(transactions, null, 2);
    const blob = new Blob([jsonContent], { type: 'application/json' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download =
      filename ||
      `${propertyName}-transactions-${new Date().toISOString().split('T')[0]}.json`;
    link.click();
  }
}
