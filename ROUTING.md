# Routing Structure

## Application Routes

### Home Route (`/`)

Displays:

- Dashboard (with time range filtering)
- Transaction List

Access via:

- Navigation: "📊 Dashboard" button in header
- Direct URL: `http://localhost:4200/`

### Add Transaction Route (`/add-transaction`)

Displays:

- Transaction Form (to add new transactions)

Access via:

- Navigation: "➕ Add Transaction" button in header
- Direct URL: `http://localhost:4200/add-transaction`

---

## Navigation Structure

```
Header (Always Visible)
├── Title: 🏠 FarmHouse Finance Tracker
├── Navigation Links:
│   ├── 📊 Dashboard → /
│   └── ➕ Add Transaction → /add-transaction
└── Property Switcher (Always Visible)
    └── Allows switching between properties

Router Outlet (Changes based on route)
├── Home Component (/)
│   ├── Dashboard Component (Financial Summary + Filtering)
│   └── Transaction List Component (View/Delete Transactions)
└── Transaction Form Component (/add-transaction)
    └── Form to add new transactions

```

---

## Component Hierarchy

```
AppComponent (Root)
├── HeaderComponent
│   └── Navigation Links (Router)
│
├── PropertySwitcherComponent
│   └── Property Selection
│
└── RouterOutlet
    ├── HomeComponent (path: '')
    │   ├── DashboardComponent
    │   └── TransactionListComponent
    │
    └── TransactionFormComponent (path: 'add-transaction')
```

---

## Key Features

✅ Dashboard and Transaction List shown together on home route
✅ Form on separate route to avoid duplication
✅ Easy navigation with header links
✅ Property switcher always visible
✅ No duplicate dashboards
✅ Clean routing structure

---

## To Navigate

- **View Dashboard & Transactions**: Click "📊 Dashboard" or go to `/`
- **Add New Transaction**: Click "➕ Add Transaction" or go to `/add-transaction`
- **Switch Properties**: Use the property selector dropdown
