export interface ReportSummary {
  income: number;
  expense: number;
  profit: number;
}

export interface TimeRange {
  type: 'monthly' | 'quarterly' | 'yearly' | 'all';
  month?: number;
  quarter?: number;
  year?: number;
}

export interface PropertyReport {
  propertyId: number;
  propertyName: string;
  summary: ReportSummary;
  timeRange: TimeRange;
}
