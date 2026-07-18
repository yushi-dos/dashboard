// Chaîne de caractères en français pour le tableau de bord des taux de
// change CAD. Gardez la même forme (mêmes clés, même imbrication, et les
// deux valeurs de fonction sous lineCard.title / barCard.title) que
// locales/en.js — CurrencyDashboard.jsx suppose que les deux fichiers
// correspondent exactement.
export default {
  locale: "fr-CA",
  kicker: "Banque du Canada · Moyennes mensuelles · 2025",
  title: "Tableau de bord des taux de change CAD",
  intro: "L'évolution du dollar canadien face aux principales devises en 2025. Chaque valeur de cette page indique combien vaut une unité d'une devise étrangère en dollars canadiens. Choisissez une devise pour suivre sa tendance, superposez-les toutes pour comparer, ou cliquez sur une barre de l'aperçu pour afficher directement la tendance de cette devise.",
  switchTo: "EN",
  kpis: {
    current: "Taux actuel",
    highest: "Plus haut en 2025",
    lowest: "Plus bas en 2025",
    change: "Variation depuis janvier",
  },
  lineCard: {
    eyebrow: "Évolution dans le temps",
    title: (cur) => `${cur} vers CAD`,
    titleAll: "Toutes les devises vers CAD",
    caption: "La ligne représente le taux moyen mensuel — une ligne qui monte signifie que le dollar canadien s'est affaibli face à cette devise.",
    captionAll: "Les quatre devises sont superposées. La devise sélectionnée est en gras; utilisez le menu pour en mettre une autre en avant.",
    selectLabel: "Choisir une devise",
    overlayLabel: "Superposer toutes les devises",
    axisLabel: "CAD par unité",
  },
  barCard: {
    eyebrow: "Comparaison instantanée",
    title: (monthLabel) => `Comparaison des devises — ${monthLabel}`,
    caption: "Cliquez sur une barre pour afficher la tendance de cette devise à gauche. La hauteur de la barre correspond à la valeur en CAD d'une unité de chaque devise ce mois-là.",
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
  source: "Source : Banque du Canada, taux de change moyens mensuels — bankofcanada.ca",
  footerNote: "Les taux sont des moyennes mensuelles, et non des cours de clôture. Les montants sont en dollars canadiens (CAD).",
  loading: "Récupération des taux en direct depuis la Banque du Canada…",
  errorTitle: "Impossible de charger les taux en direct",
  retry: "Réessayer",
  infoLabel: "À propos de ce tableau de bord",
};
