import { Injectable } from '@angular/core';
import { Transaction } from '../../models/transaction.model';
import { ReportSummary, TimeRange } from '../../models/report.model';

@Injectable({ providedIn: 'root' })
export class ReportService {
  generate(transactions: Transaction[], timeRange?: TimeRange): ReportSummary {
    let filtered = transactions;

    if (timeRange) {
      filtered = this.filterByTimeRange(transactions, timeRange);
    }

    const income = filtered
      .filter((t) => t.type === 'income')
      .reduce((a, b) => a + b.amount, 0);

    const expense = filtered
      .filter((t) => t.type === 'expense')
      .reduce((a, b) => a + b.amount, 0);

    return { income, expense, profit: income - expense };
  }

  private filterByTimeRange(
    transactions: Transaction[],
    timeRange: TimeRange,
  ): Transaction[] {
    return transactions.filter((txn) => {
      const date = new Date(txn.date);
      const year = date.getFullYear();
      const month = date.getMonth() + 1;
      const quarter = Math.ceil(month / 3);

      switch (timeRange.type) {
        case 'monthly':
          return year === timeRange.year && month === timeRange.month;
        case 'quarterly':
          return year === timeRange.year && quarter === timeRange.quarter;
        case 'yearly':
          return year === timeRange.year;
        case 'all':
        default:
          return true;
      }
    });
  }

  getMonthlyBreakdown(transactions: Transaction[], year: number) {
    const breakdown: { [key: string]: ReportSummary } = {};

    for (let month = 1; month <= 12; month++) {
      breakdown[`${this.getMonthName(month)}`] = this.generate(transactions, {
        type: 'monthly',
        month,
        year,
      });
    }

    return breakdown;
  }

  private getMonthName(month: number): string {
    const months = [
      'January',
      'February',
      'March',
      'April',
      'May',
      'June',
      'July',
      'August',
      'September',
      'October',
      'November',
      'December',
    ];
    return months[month - 1];
  }
}
