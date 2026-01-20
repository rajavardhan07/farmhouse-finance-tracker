import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TransactionService } from '../../services/api/transaction.service';
import { PropertyStateService } from '../../services/state/property-state.service';
import { ReportService } from '../../services/api/report.service';
import { ExportService } from '../../services/util/export.service';
import { TimeRange } from '../../models/report.model';
import { Transaction } from '../../models/transaction.model';
import { PropertyService } from '../../services/api/property.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css',
})
export class DashboardComponent implements OnInit {
  summary = { income: 0, expense: 0, profit: 0 };
  transactions: Transaction[] = [];
  propertyId = 1;
  propertyName = 'Earthy Escape';

  timeRangeType: 'all' | 'monthly' | 'quarterly' | 'yearly' = 'all';
  selectedMonth = new Date().getMonth() + 1;
  selectedQuarter = 1;
  selectedYear = new Date().getFullYear();

  constructor(
    private txnService: TransactionService,
    private state: PropertyStateService,
    private reportService: ReportService,
    private exportService: ExportService,
    private propertyService: PropertyService,
  ) {}

  ngOnInit() {
    this.loadData();
  }

  private loadData() {
    this.state.get().subscribe((id) => {
      this.propertyId = id;
      this.propertyService.getAll().subscribe((props) => {
        const prop = props.find((p) => p.id === id);
        this.propertyName = prop?.name || 'Property';
      });
      this.txnService.getByProperty(id).subscribe((txns) => {
        this.transactions = txns;
        this.updateSummary();
      });
    });
  }

  updateSummary() {
    const timeRange = this.buildTimeRange();
    this.summary = this.reportService.generate(this.transactions, timeRange);
  }

  private buildTimeRange(): TimeRange | undefined {
    if (this.timeRangeType === 'all') return undefined;

    return {
      type: this.timeRangeType,
      month: this.timeRangeType === 'monthly' ? this.selectedMonth : undefined,
      quarter:
        this.timeRangeType === 'quarterly' ? this.selectedQuarter : undefined,
      year: this.selectedYear,
    };
  }

  exportAsCSV() {
    this.exportService.exportToCSV(this.transactions, this.propertyName);
  }

  exportAsJSON() {
    this.exportService.exportToJSON(this.transactions, this.propertyName);
  }
}
