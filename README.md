# StockSense — AI-Powered Inventory Management System

Modern full-stack SaaS inventory management application with a dark navy sidebar, white workspace, teal accents, persistent SQLite database, real-time demand forecasting, smart replenishment, purchase order workflows, and a live-database AI inventory assistant.

## Features

- **Interactive Dashboard**: Real-time KPI cards, 30-day stock movement area chart, category valuation donut chart, low-stock watchlist, and recent ledger activity.
- **Product Management**: Full CRUD (add, edit, delete), search, category/status filters, sorting, CSV export, and a slide-over product detail panel with movement history and 30-day forecast.
- **Stock-In / Stock-Out & Adjustments**: Atomic inventory transactions with real-time balance preview, negative-stock validation, automatic status recalculation, and ledger logging.
- **Low-Stock Alerts**: Auto-generated Critical, Warning, and Overstock alerts with sidebar/topbar live counters, acknowledge/resolve controls, and automatic clearing on restock.
- **Demand Forecasting**: Holt's linear exponential smoothing with weekday seasonality (7 / 14 / 30 / 60 / 90-day horizons), 80% confidence band, stockout projection, and trend velocity.
- **Replenishment & Purchase Orders**: Smart recommended order quantities factoring lead time, safety stock, demand velocity, and open POs. One-click PO creation and receiving directly into stock.
- **Supplier Management**: Full vendor CRUD tracking lead time, reliability score, payment terms, linked SKUs, and total PO spend.
- **AI Inventory Assistant**: Conversational intelligence engine querying the live SQLite database with embedded metric cards, interactive tables, quick-action buttons, and persisted chat history.
- **Reports & Analytics**: Valuation by category, movement throughput, supplier spend, ABC Pareto classification, printable executive summary, and CSV downloads.

## Quick Start

Double-click `start-stocksense.bat`, **or** run from PowerShell/Terminal:

```bash
npm start
```

Then open **http://localhost:3001** in your browser.

### Development Mode

Run the API server and Vite dev server separately:

```bash
npm run dev:server
npm run dev
```

### Reset Demo Data

Click **Reset Demo Data** at the bottom of the sidebar, or run:

```bash
node server/seed-cli.js --force
```

## Tech Stack

- **Frontend**: React 18, Vite, Tailwind CSS, Recharts, Lucide Icons
- **Backend**: Node.js, Express.js
- **Database**: SQLite via `sql.js` (persisted to `server/data/stocksense.db`)
