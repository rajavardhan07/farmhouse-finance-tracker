# XYZ Company Farmhouse Finance Tracker

A comprehensive financial management system for tracking expenses and income across multiple properties: **Earthy Escape** and **Millennium Farm House**.

## Features

### 🏠 Property Switching

- Toggle between different farmhouse properties
- Individual ledgers for each property
- Easy property selection from the header

### 💰 Dashboard with Analytics

- Real-time financial summary (Income, Expense, Profit)
- **Temporal Reporting**: Filter by:
  - All Time
  - Monthly (specific month & year)
  - Quarterly (Q1-Q4)
  - Yearly (specific year)
- Color-coded cards with visual indicators
- Responsive design that works on all devices

### 📝 Transaction Management

- **Add Transactions**: Create income and expense entries
- **Edit Transactions**: Modify existing transactions
- **Delete Transactions**: Remove unwanted entries with confirmation
- Transaction categories: Booking, Event, Maintenance, Staff, Utilities, etc.
- Date tracking and optional notes

### 📊 Enhanced Transaction List

- Sortable transaction history (newest first)
- Clear visual indicators for income vs. expense
- Searchable categories and amounts
- Quick edit and delete buttons

### 📥 Data Export

- **Export as CSV**: For use in Excel or other spreadsheet applications
- **Export as JSON**: For backup and integration purposes

### 🎨 Modern UI/UX

- Beautiful gradient cards for financial metrics
- Responsive design for mobile, tablet, and desktop
- Smooth animations and transitions
- Clean, intuitive interface

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- Angular CLI 17+

### Installation

1. **Clone or extract the project**

```bash
cd Farmhouse-finance-tracker
```

2. **Install dependencies**

```bash
npm install
```

3. **Start JSON Server** (Backend Database)

```bash
npx json-server --watch db.json --port 3000
```

Keep this terminal open. This provides your REST API.

4. **Start Angular Development Server** (in a new terminal)

```bash
ng serve
```

5. **Open in Browser**
   Navigate to `http://localhost:4200`

## Usage Guide

### Switching Between Properties

1. Use the "Select Property" dropdown at the top
2. Choose between "Earthy Escape" or "Millennium Farm House"
3. Dashboard and transactions will update automatically

### Adding a Transaction

1. Fill in the transaction form:
   - **Type**: Select Income or Expense
   - **Category**: Enter transaction category (e.g., Booking, Maintenance)
   - **Amount**: Enter the transaction amount
   - **Date**: Select the transaction date
   - **Note**: (Optional) Add additional details
2. Click "Add Transaction"
3. The transaction appears in the list below

### Editing a Transaction

1. Scroll to the transaction list
2. Click the ✏️ (Edit) button on the transaction row
3. The form will populate with transaction details
4. Make your changes
5. Click "Update Transaction"

### Deleting a Transaction

1. Click the 🗑️ (Delete) button on the transaction row
2. Confirm the deletion in the popup
3. Transaction will be removed

### Filtering Reports

1. In the Dashboard section, select a time range:
   - **All Time**: View all transactions
   - **Monthly**: Select specific month and year
   - **Quarterly**: Select quarter (Q1-Q4) and year
   - **Yearly**: Select year only
2. The summary cards update automatically
3. Profit turns red if negative

### Exporting Data

1. Click "📥 Export CSV" to download as CSV file
2. Click "📥 Export JSON" to download as JSON file
3. Files are named: `PropertyName-transactions-YYYY-MM-DD.ext`

## Project Structure

```
src/
├── app/
│   ├── components/
│   │   ├── dashboard/           # Financial analytics & reporting
│   │   ├── header/              # App header
│   │   ├── property-switcher/   # Property selection
│   │   └── transactions/
│   │       ├── transaction-form/ # Add/Edit form
│   │       └── transaction-list/ # View & manage transactions
│   ├── models/
│   │   ├── property.model.ts
│   │   ├── report.model.ts      # TimeRange, ReportSummary interfaces
│   │   └── transaction.model.ts
│   ├── services/
│   │   ├── api/
│   │   │   ├── property.service.ts
│   │   │   ├── report.service.ts    # Temporal filtering logic
│   │   │   └── transaction.service.ts # CRUD operations
│   │   ├── state/
│   │   │   └── property-state.service.ts # Property management
│   │   └── util/
│   │       ├── date-utils.service.ts
│   │       └── export.service.ts    # CSV/JSON export
│   └── app.component.ts
├── db.json                  # Mock database
└── styles.css              # Global styles
```

## Core Services

### ReportService

Handles temporal filtering and financial calculations:

- `generate(transactions, timeRange)`: Calculate income/expense/profit
- `getMonthlyBreakdown()`: Get breakdown by month
- Supports: Monthly, Quarterly, Yearly filters

### TransactionService

CRUD operations for transactions:

- `getByProperty()`: Fetch transactions for a property
- `add()`: Create new transaction
- `update()`: Modify existing transaction
- `delete()`: Remove transaction
- `getById()`: Fetch single transaction

### ExportService

Data export functionality:

- `exportToCSV()`: Export as comma-separated values
- `exportToJSON()`: Export as JSON format

## Data Models

### Transaction

```typescript
interface Transaction {
  id?: number;
  propertyId: number;
  type: "income" | "expense";
  category: string;
  amount: number;
  date: string;
  note?: string;
}
```

### TimeRange

```typescript
interface TimeRange {
  type: "monthly" | "quarterly" | "yearly" | "all";
  month?: number;
  quarter?: number;
  year?: number;
}
```

## Sample Data

The application comes with sample data for both properties:

- **Earthy Escape**: Booking, Event income and Maintenance, Utilities expenses
- **Millennium Farm House**: Booking income and Staff expenses

All sample transactions are from January 2025 for easy testing.

## Styling

- **Modern Gradient Cards**: Beautiful visual hierarchy
- **Responsive Design**: Mobile-first approach
- **Color Coding**: Income (Purple), Expense (Pink), Profit (Blue)
- **Smooth Animations**: Hover effects and transitions
- **Accessibility**: Clear contrast and readable fonts

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Future Enhancements

- 📈 Advanced charts and graphs
- 📧 Email reports
- 🔐 User authentication
- 💾 Database persistence
- 📱 Native mobile app

## Troubleshooting

**Port 3000 already in use?**

```bash
npx json-server --watch db.json --port 3001
```

Then update the API URLs in services to use port 3001.

**Port 4200 already in use?**

```bash
ng serve --port 4201
```

**Changes not reflecting?**

- Clear browser cache (Ctrl+Shift+Del)
- Hard refresh (Ctrl+F5)
- Restart both servers

## License

This project is licensed under the MIT License.

---

**Built with ❤️ using Angular 17 and JSON Server**
