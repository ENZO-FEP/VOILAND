/** Date d'article lisible en français (ex. « 10 décembre 2026 »). */
export function formatArticleDate(iso: string) {
  return new Intl.DateTimeFormat("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${iso}T00:00:00Z`));
}

/** Temps de lecture estimé (≈ 220 mots / minute). */
export function readingMinutes(texts: string[]) {
  const words = texts.join(" ").split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}
