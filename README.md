# CAD Exchange Rate Dashboard

A bilingual (EN/FR), interactive React dashboard comparing the Canadian dollar
to the US dollar, euro, Japanese yen, and British pound throughout 2025.
Built with Vite + React + Recharts.

Data source: Bank of Canada, monthly average exchange rates
(bankofcanada.ca/valet).

## Run it locally

```bash
npm install
npm run dev
```

Then open the local URL Vite prints (usually http://localhost:5173).

## Build for production

```bash
npm run build
npm run preview
```

## Features

- **Line chart** — trend of a selected currency across 2025, with an
  "overlay all currencies" mode that superimposes all four lines on a shared
  axis (the focused currency renders bold, the rest are dimmed).
- **Bar chart** — side-by-side comparison of all four currencies for a
  selected month, with previous/next month navigation.
- **Cross-filtering** — clicking a bar in the snapshot chart jumps the line
  chart (and KPI cards) to that currency.
- **KPI cards** — current rate, 2025 high/low, and % change since January
  for the focused currency.
- **Language toggle** — a single button flips the entire UI, including chart
  axis labels, month names, and number formatting, between English and
  French using `Intl` locale formatting (`en-CA` / `fr-CA`).

## Project structure

```
index.html
src/
  main.jsx              — React entry point
  App.jsx                — app shell
  CurrencyDashboard.jsx   — dashboard component (all logic + data lives here)
  index.css              — minimal reset
```
