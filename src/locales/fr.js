// Chaîne de caractères en français pour le tableau de bord des taux de
// change CAD. Gardez la même forme (mêmes clés, même imbrication, et les
// deux valeurs de fonction sous lineCard.title / barCard.title) que
// locales/en.js — CurrencyDashboard.jsx suppose que les deux fichiers
// correspondent exactement.
export default {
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
  footerNote: "Les taux sont des moyennes mensuelles, et non des cours de clôture. Les montants sont en dollars canadiens (CAD).",
  loading: "Récupération des taux en direct depuis la Banque du Canada…",
  errorTitle: "Impossible de charger les taux en direct",
  retry: "Réessayer",
  infoLabel: "À propos de ce tableau de bord",
};
