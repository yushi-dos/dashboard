import React, { useState, useEffect, useCallback, useMemo } from "react";
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, BarChart, Bar, Cell, Label
} from "recharts";
import { Globe, ChevronLeft, ChevronRight, Layers, AlertTriangle, Loader2 } from "lucide-react";
import "./CurrencyDashboard.css";

// ---------------------------------------------------------------------------
// Data fetched from the Bank of Canada Valet API
// (bankofcanada.ca/valet — FXMUSDCAD, FXMEURCAD, FXMJPYCAD, FXMGBPCAD)
// JPY is converted to CAD per 100 JPY for readability (raw series is CAD/JPY)
// ---------------------------------------------------------------------------
const VALET_SERIES = ["FXMUSDCAD", "FXMEURCAD", "FXMJPYCAD", "FXMGBPCAD"];
const VALET_URL = `https://www.bankofcanada.ca/valet/observations/${VALET_SERIES.join(",")}/json?start_date=2025-01-01&end_date=2025-12-31`;

function useCurrencyData() {
  const [data, setData] = useState([]);
  const [status, setStatus] = useState("loading"); // 'loading' | 'ready' | 'error'
  const [error, setError] = useState(null);

  const load = useCallback(async () => {
    setStatus("loading");
    setError(null);
    try {
      const res = await fetch(VALET_URL);
      if (!res.ok) throw new Error(`Bank of Canada API responded with ${res.status}`);
      const json = await res.json();
      const rows = (json.observations || [])
        .map((obs) => ({
          m: parseInt(obs.d.slice(5, 7), 10) - 1,
          usd: obs.FXMUSDCAD ? parseFloat(obs.FXMUSDCAD.v) : null,
          eur: obs.FXMEURCAD ? parseFloat(obs.FXMEURCAD.v) : null,
          jpy: obs.FXMJPYCAD ? parseFloat(obs.FXMJPYCAD.v) * 100 : null, // CAD per 100 JPY
          gbp: obs.FXMGBPCAD ? parseFloat(obs.FXMGBPCAD.v) : null,
        }))
        .filter((row) => row.usd && row.eur && row.jpy && row.gbp);
      if (rows.length === 0) throw new Error("No observations returned for 2025");
      setData(rows);
      setStatus("ready");
    } catch (err) {
      setError(err.message || "Unknown error");
      setStatus("error");
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  return { data, status, error, retry: load };
}

const COLORS = {
  bg: "#F5F7FA",
  surface: "#FFFFFF",
  border: "#E2E6EC",
  ink: "#1C2733",
  accent: "#2A5FA5",
};

const CUR_COLORS = {
  USD: "#2A5FA5", // steel blue
  EUR: "#2F9E6B", // teal green
  JPY: "#D97B29", // warm amber
  GBP: "#8A5FBE", // muted violet
};

const T = {
  en: {
    locale: "en-CA",
    title: "CAD Exchange Rate Dashboard",
    intro: "This dashboard shows how the Canadian dollar exchange rates moves against major currencies throughout the year 2025. Every value shows how much one unit of a foreign currency was worth in Canadian dollars. Pick a currency to trace its trend, overlay all of them to compare at once, or click a bar in the snapshot to jump straight to that currency's trend.",
    switchTo: "FR",
    kpis: {
      current: "Current rate",
      highest: "Highest in 2025",
      lowest: "Lowest in 2025",
      change: "Change since January",
    },
    lineCard: {
      eyebrow: "Line Chart",
      title: (cur) => `${cur} to CAD`,
      titleAll: "All currencies to CAD",
      caption: "The line shows the monthly average rate throughout the year 2025.",
      captionAll: "All four currencies overlaid. The selected currency is in bold.",
      selectLabel: "Select a currency",
      overlayLabel: "Overlay all currencies",
      axisLabel: "CAD per unit",
    },
    barCard: {
      eyebrow: "Bar Chart",
      title: (monthLabel) => `Monthly Currency Comparison`,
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
    source: "Source: Bank of Canada, monthly average exchange rates from bankofcanada.ca",
    loading: "Fetching live rates from the Bank of Canada…",
    errorTitle: "Couldn't load live exchange rates",
    retry: "Try again",
    infoLabel: "About this dashboard",
  },
  fr: {
    locale: "fr-CA",
    title: "Tableau de bord des taux de change en CAD",
    intro: " Ce tableau de bord présente l'évolution du taux de change du dollar canadien par rapport aux principales monnaies tout au long de l'année 2025. Chaque valeur indique la contre-valeur en dollars canadiens d'une unité de monnaie étrangère. Sélectionnez une monnaie pour suivre son évolution, superposez-les toutes pour une comparaison simultanée, ou cliquez sur une barre du graphique récapitulatif pour accéder directement à la courbe d'évolution de la monnaie correspondante.",
    switchTo: "EN",
    kpis: {
      current: "Taux actuel",
      highest: "Plus élévée en 2025",
      lowest: "Plus basse en 2025",
      change: "Variation depuis janvier",
    },
    lineCard: {
      eyebrow: "Graphique linéaire",
      title: (cur) => `${cur} vers CAD`,
      titleAll: "Toutes les monnaies en CAD",
      caption: "La courbe représente le taux moyen mensuel tout au long de l'année 2025.",
      captionAll: "LeSuperposition des quatre monnaies. La monnaie sélectionnée est en gras.",
      selectLabel: "Choisir une monnaie",
      overlayLabel: "Superposer les monnaies",
      axisLabel: "CAD par unité",
    },
    barCard: {
      eyebrow: "Graphique à barres",
      title: (monthLabel) => `Comparaison mensuelle des monnaies`,
      caption: "Cliquez sur une barre pour afficher la tendance de cette monnaie à gauche. La hauteur de la barre correspond à la valeur en CAD d'une unité de chaque monnaie ce mois-là.",
      selectLabel: "Choisir le mois",
      axisLabel: "CAD par unité",
    },
    currency: {
      USD: "Dollar américain",
      EUR: "Euro",
      JPY: "Yen japonais",
      GBP: "Livre sterling",
    },
    currencyNote: "Le yen est indiqué par 100 ¥ pour plus de lisibilité.",
    axisCAD: "CAD",
    source: "Source : Banque du Canada, taux de change moyens mensuels de bankofcanada.ca",
    loading: "Récupération des taux en direct depuis la Banque du Canada…",
    errorTitle: "Impossible de charger les taux en direct",
    retry: "Réessayer",
    infoLabel: "À propos ce tableau de bord",
  },
};

const CUR_ORDER = ["USD", "EUR", "JPY", "GBP"];
const CUR_KEY = { USD: "usd", EUR: "eur", JPY: "jpy", GBP: "gbp" };

function fmtNumber(value, locale, digits = 4) {
  return new Intl.NumberFormat(locale, {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  }).format(value);
}

function fmtPercent(value, locale) {
  return (
    new Intl.NumberFormat(locale, {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
      signDisplay: "exceptZero",
    }).format(value) + "%"
  );
}

function monthLabel(m, locale, style = "short") {
  return new Date(2025, m, 1).toLocaleDateString(locale, { month: style });
}

function monthLabelFull(m, locale) {
  return new Date(2025, m, 1).toLocaleDateString(locale, { month: "long" });
}

export default function CurrencyDashboard() {
  const [lang, setLang] = useState("en");
  const [currency, setCurrency] = useState("USD");
  const [month, setMonth] = useState(6);
  const [overlay, setOverlay] = useState(false);
  const t = T[lang];

  const { data, status, error, retry } = useCurrencyData();
  const ready = status === "ready" && data.length > 0;
  const safeMonth = ready ? Math.min(month, data.length - 1) : 0;

  // Single-currency line data
  const lineData = useMemo(
    () =>
      ready
        ? data.map((d) => ({
            m: d.m,
            label: monthLabel(d.m, t.locale, "short"),
            value: d[CUR_KEY[currency]],
          }))
        : [],
    [data, ready, currency, lang]
  );

  // Overlay line data : one field per currency, all on the same shared axis
  const overlayData = useMemo(
    () =>
      ready
        ? data.map((d) => ({
            m: d.m,
            label: monthLabel(d.m, t.locale, "short"),
            USD: d.usd,
            EUR: d.eur,
            JPY: d.jpy,
            GBP: d.gbp,
          }))
        : [],
    [data, ready, lang]
  );

  const barData = useMemo(
    () =>
      ready
        ? CUR_ORDER.map((cur) => ({
            cur,
            name: t.currency[cur],
            value: data[safeMonth][CUR_KEY[cur]],
          }))
        : [],
    [data, ready, safeMonth, lang]
  );

  const yearValues = useMemo(() => (ready ? data.map((d) => d[CUR_KEY[currency]]) : []), [data, ready, currency]);
  const currentValue = ready ? data[safeMonth][CUR_KEY[currency]] : null;
  const highest = ready ? Math.max(...yearValues) : null;
  const lowest = ready ? Math.min(...yearValues) : null;
  const janValue = ready ? data[0][CUR_KEY[currency]] : null;
  const changePct = ready ? ((currentValue - janValue) / janValue) * 100 : null;
  const digits = currency === "JPY" ? 3 : 4;

  const goMonth = (delta) => setMonth((m) => (m + delta + 12) % (data.length || 12));

  const handleBarClick = (entry) => {
    setCurrency(entry.cur);
    setOverlay(false);
  };

  return (
    <div className="dashboard-root">
      <nav className="navbar">
        <div className="navbar-inner">
          <h1 className="navbar-title">{t.title}</h1>

          <button
            className="lang-toggle"
            onClick={() => setLang((l) => (l === "en" ? "fr" : "en"))}
            aria-label={lang === "en" ? "Passer en français" : "Switch to English"}
          >
            <Globe size={15} className="lang-toggle-icon" />
            {t.switchTo}
          </button>
        </div>
      </nav>

      <div className="main-container">
        {/* Info section */}
        <div className="info-box">
          <div className="info-content">
            <div className="info-label">{t.infoLabel}</div>
            <p className="info-text">{t.intro}</p>
          </div>
        </div>

        {!ready ? (
          <StatusPanel status={status} error={error} t={t} onRetry={retry} />
        ) : (
          <>
            {/* KPI row */}
            <div className="kpi-grid">
              <KpiCard
                label={t.kpis.current}
                value={`${fmtNumber(currentValue, t.locale, digits)} ${t.axisCAD}`}
                accentColor={CUR_COLORS[currency]}
                hero
              />
              <KpiCard
                label={t.kpis.highest}
                value={`${fmtNumber(highest, t.locale, digits)} ${t.axisCAD}`}
              />
              <KpiCard
                label={t.kpis.lowest}
                value={`${fmtNumber(lowest, t.locale, digits)} ${t.axisCAD}`}
              />
              <KpiCard
                label={t.kpis.change}
                value={fmtPercent(changePct, t.locale)}
              />
            </div>

            {/* Charts grid */}
            <div className="dash-grid">
              {/* LINE CHART CARD */}
              <div className="card">
                <div className="card-eyebrow">{t.lineCard.eyebrow}</div>
                <h2 className="card-title">{overlay ? t.lineCard.titleAll : t.lineCard.title(currency)}</h2>
                <p className="card-caption">{overlay ? t.lineCard.captionAll : t.lineCard.caption}</p>

                <div className="controls-row">
                  <div className="control-group">
                    <label htmlFor="currency-select" className="select-label">
                      {t.lineCard.selectLabel}
                    </label>
                    <select
                      id="currency-select"
                      className="select-input currency-select"
                      value={currency}
                      onChange={(e) => setCurrency(e.target.value)}
                      style={{ "--accent": CUR_COLORS[currency] }}
                    >
                      {CUR_ORDER.map((cur) => (
                        <option key={cur} value={cur}>
                          {cur}
                        </option>
                      ))}
                    </select>
                  </div>

                  <button
                    className={`overlay-toggle ${overlay ? "active" : ""}`}
                    onClick={() => setOverlay((v) => !v)}
                    aria-pressed={overlay}
                    style={overlay ? { "--accent": CUR_COLORS[currency] } : undefined}
                  >
                    {t.lineCard.overlayLabel}
                  </button>
                </div>

                <div className="chart-box">
                  <ResponsiveContainer>
                    {overlay ? (
                      <LineChart data={overlayData} margin={{ top: 6, right: 12, left: 4, bottom: 0 }}>
                        <CartesianGrid vertical={false} stroke={COLORS.border} />
                        <XAxis dataKey="label" tick={{ fontSize: 12, fill: COLORS.ink, fontWeight: 600 }} axisLine={{ stroke: COLORS.ink, strokeOpacity: 0.3 }} tickLine={false} />
                        <YAxis tick={{ fontSize: 11, fill: COLORS.ink }} axisLine={{ stroke: COLORS.ink, strokeOpacity: 0.3 }} tickLine={false} width={56}>
                          <Label value={t.lineCard.axisLabel} angle={-90} position="insideLeft" style={{ fontSize: 11, fill: COLORS.ink, opacity: 0.6, textAnchor: "middle" }} />
                        </YAxis>
                        <Tooltip
                          formatter={(v, name) => [`${fmtNumber(v, t.locale, name === "JPY" ? 3 : 4)} ${t.axisCAD}`, t.currency[name]]}
                          contentStyle={{ background: COLORS.surface, border: `1px solid ${COLORS.border}`, borderRadius: 8, fontSize: 12 }}
                        />
                        {CUR_ORDER.map((cur) => (
                          <Line
                            key={cur}
                            type="monotone"
                            dataKey={cur}
                            stroke={CUR_COLORS[cur]}
                            strokeWidth={cur === currency ? 3 : 1.5}
                            strokeOpacity={cur === currency ? 1 : 0.4}
                            dot={false}
                            activeDot={{ r: 4 }}
                            onClick={() => setCurrency(cur)}
                            style={{ cursor: "pointer" }}
                          />
                        ))}
                      </LineChart>
                    ) : (
                      <LineChart data={lineData} margin={{ top: 6, right: 12, left: 4, bottom: 0 }}>
                        <CartesianGrid vertical={false} stroke={COLORS.border} />
                        <XAxis dataKey="label" tick={{ fontSize: 12, fill: COLORS.ink, fontWeight: 600 }} axisLine={{ stroke: COLORS.ink, strokeOpacity: 0.3 }} tickLine={false} />
                        <YAxis tick={{ fontSize: 11, fill: COLORS.ink }} axisLine={{ stroke: COLORS.ink, strokeOpacity: 0.3 }} tickLine={false} domain={["auto", "auto"]} width={56}>
                          <Label value={t.lineCard.axisLabel} angle={-90} position="insideLeft" style={{ fontSize: 11, fill: COLORS.ink, opacity: 0.6, textAnchor: "middle" }} />
                        </YAxis>
                        <Tooltip
                          formatter={(v) => [`${fmtNumber(v, t.locale, digits)} ${t.axisCAD}`, t.currency[currency]]}
                          contentStyle={{ background: COLORS.surface, border: `1px solid ${COLORS.border}`, borderRadius: 8, fontSize: 12 }}
                        />
                        <Line
                          type="monotone"
                          dataKey="value"
                          stroke={CUR_COLORS[currency]}
                          strokeWidth={3}
                          dot={{ r: 3, fill: CUR_COLORS[currency], strokeWidth: 0 }}
                          activeDot={{ r: 5 }}
                        />
                      </LineChart>
                    )}
                  </ResponsiveContainer>
                </div>

                {/* Legend chips in overlay mode : clicking one focuses that currency */}
                {overlay && (
                  <div className="legend-row">
                    {CUR_ORDER.map((cur) => (
                      <button
                        key={cur}
                        className={`legend-chip ${cur === currency ? "active" : ""}`}
                        onClick={() => setCurrency(cur)}
                      >
                        <span className="legend-swatch" style={{ background: CUR_COLORS[cur] }} />
                        {cur}
                      </button>
                    ))}
                  </div>
                )}

                {currency === "JPY" && !overlay && <p className="note-text">{t.currencyNote}</p>}
              </div>

              {/* BAR CHART CARD */}
              <div className="card">
                <div className="card-eyebrow">{t.barCard.eyebrow}</div>
                <h2 className="card-title">{t.barCard.title(monthLabelFull(safeMonth, t.locale))}</h2>
                <p className="card-caption">{t.barCard.caption}</p>

                {/* Month selector with prev/next navigation */}
                <div className="controls-row">
                  <label htmlFor="month-select" className="select-label">
                    {t.barCard.selectLabel}
                  </label>
                  <button className="nav-btn" onClick={() => goMonth(-1)} aria-label="Previous month">
                    <ChevronLeft size={15} />
                  </button>
                  <select
                    id="month-select"
                    className="select-input"
                    value={safeMonth}
                    onChange={(e) => setMonth(Number(e.target.value))}
                    disabled={!ready}
                  >
                    {data.map((d) => (
                      <option key={d.m} value={d.m}>
                        {monthLabelFull(d.m, t.locale)}
                      </option>
                    ))}
                  </select>
                  <button className="nav-btn" onClick={() => goMonth(1)} aria-label="Next month">
                    <ChevronRight size={15} />
                  </button>
                </div>

                <div className="chart-box">
                  <ResponsiveContainer>
                    <BarChart data={barData} margin={{ top: 6, right: 12, left: 4, bottom: 0 }}>
                      <CartesianGrid vertical={false} stroke={COLORS.border} />
                      <XAxis dataKey="cur" tick={{ fontSize: 12, fontWeight: 700, fill: COLORS.ink }} axisLine={{ stroke: COLORS.ink, strokeOpacity: 0.3 }} tickLine={false} />
                      <YAxis tick={{ fontSize: 11, fill: COLORS.ink }} axisLine={{ stroke: COLORS.ink, strokeOpacity: 0.3 }} tickLine={false} width={56}>
                        <Label value={t.barCard.axisLabel} angle={-90} position="insideLeft" style={{ fontSize: 11, fill: COLORS.ink, opacity: 0.6, textAnchor: "middle" }} />
                      </YAxis>
                      <Tooltip
                        formatter={(v, n, p) => [`${fmtNumber(v, t.locale, p.payload.cur === "JPY" ? 3 : 4)} ${t.axisCAD}`, t.currency[p.payload.cur]]}
                        contentStyle={{ background: COLORS.surface, border: `1px solid ${COLORS.border}`, borderRadius: 8, fontSize: 12 }}
                        cursor={{ fill: COLORS.ink, fillOpacity: 0.04 }}
                      />
                      <Bar dataKey="value" radius={[6, 6, 0, 0]} maxBarSize={56} onClick={handleBarClick} style={{ cursor: "pointer" }}>
                        {barData.map((entry) => (
                          <Cell
                            key={entry.cur}
                            fill={CUR_COLORS[entry.cur]}
                            fillOpacity={entry.cur === currency ? 1 : 0.55}
                            stroke={entry.cur === currency ? COLORS.ink : "transparent"}
                            strokeWidth={entry.cur === currency ? 1.5 : 0}
                          />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
                <p className="note-text">{t.currencyNote}</p>
              </div>
            </div>
          </>
        )}

        {/* Footer */}
        <div className="footer">
          <p className="footer-source">{t.source}</p>
          <p className="footer-note">{t.footerNote}</p>
        </div>
      </div>
    </div>
  );
}

function StatusPanel({ status, error, t, onRetry }) {
  return (
    <div className="status-panel">
      {status === "loading" ? (
        <>
          <Loader2 size={28} color={COLORS.accent} className="spin" />
          <p className="status-loading-text">{t.loading}</p>
        </>
      ) : (
        <>
          <AlertTriangle size={28} color="#C4462B" />
          <p className="status-error-title">{t.errorTitle}</p>
          <p className="status-error-detail">{error}</p>
          <button className="retry-btn" onClick={onRetry}>
            {t.retry}
          </button>
        </>
      )}
    </div>
  );
}

function KpiCard({ label, value, icon, accentColor, hero }) {
  return (
    <div className={`kpi-card ${hero ? "hero" : ""}`} style={hero ? { "--accent": accentColor } : undefined}>
      <div className="kpi-card-label">
        <span>{label}</span>
        {!hero && icon}
      </div>
      <div className="kpi-card-value">{value}</div>
    </div>
  );
}
