import economieEmprunteur from "./articles/assurance-emprunteur-combien-economiser";
import prevoyanceKine from "./articles/prevoyance-kine-liberal-arret-de-travail";
import loiLemoine from "./articles/loi-lemoine-changer-assurance-emprunteur";
import type { Article } from "./types";

/**
 * Liste des articles du blog. Pour publier un article :
 *  1. créer src/content/blog/articles/{slug}.ts (modèle : un article existant) ;
 *  2. l'importer et l'ajouter au tableau ci-dessous.
 * La page, le plan du site et les données structurées sont générés automatiquement.
 */
const all: Article[] = [prevoyanceKine, loiLemoine, economieEmprunteur];

/** Articles du plus récent au plus ancien. */
export const articles: Article[] = [...all].sort((a, b) =>
  b.publishedAt.localeCompare(a.publishedAt),
);

export function getArticle(slug: string): Article | undefined {
  return articles.find((a) => a.slug === slug);
}

export type { Article } from "./types";
