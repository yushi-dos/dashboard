// English strings for the CAD Exchange Rate Dashboard.
// Keep this file's shape (keys, nesting, and the two function values
// under lineCard.title / barCard.title) identical to locales/fr.js —
// CurrencyDashboard.jsx expects both locales to match exactly.
export default {
  locale: "en-CA",
  kicker: "Bank of Canada · Monthly averages · 2025",
  title: "CAD Exchange Rate Dashboard",
  intro: "How the Canadian dollar moved against major currencies throughout 2025. Every value on this page shows how much one unit of a foreign currency was worth in Canadian dollars. Pick a currency to trace its trend, overlay all of them to compare at once, or click a bar in the snapshot to jump straight to that currency's trend.",
  switchTo: "FR",
  kpis: {
    current: "Current rate",
    highest: "Highest in 2025",
    lowest: "Lowest in 2025",
    change: "Change since January",
  },
  lineCard: {
    eyebrow: "Trend over time",
    title: (cur) => `${cur} to CAD`,
    titleAll: "All currencies to CAD",
    caption: "The line shows the monthly average rate — a rising line means the Canadian dollar weakened against that currency.",
    captionAll: "All four currencies overlaid. The selected currency is bold; use the dropdown to bring another one to the front.",
    selectLabel: "Select a currency",
    overlayLabel: "Overlay all currencies",
    axisLabel: "CAD per unit",
  },
  barCard: {
    eyebrow: "Snapshot comparison",
    title: (monthLabel) => `Currency comparison — ${monthLabel}`,
    caption: "Click a bar to jump to that currency's trend on the left. Bar height is the CAD value of one unit of each currency that month.",
    selectLabel: "Select month",
    axisLabel: "CAD per unit",
  },
  currency: {
    USD: "US Dollar",
    EUR: "Euro",
    JPY: "Japanese Yen",
    GBP: "British Pound",
  },
  currencyNote: "Yen shown per 100 ¥ for readability.",
  axisCAD: "CAD",
  source: "Source: Bank of Canada, monthly average exchange rates — bankofcanada.ca",
  footerNote: "Rates are monthly averages, not end-of-day quotes. Amounts are in Canadian dollars (CAD).",
  loading: "Fetching live rates from the Bank of Canada…",
  errorTitle: "Couldn't load live exchange rates",
  retry: "Try again",
  infoLabel: "About this dashboard",
};
