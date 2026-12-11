import type { ProductId } from "@/config/products";

/** Un bloc de contenu d'article : paragraphe, liste ou encadré. */
export type ArticleBlock =
  | { type: "p"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "note"; title?: string; text: string };

export type ArticleSection = {
  /** Intertitre (h2) */
  title: string;
  blocks: ArticleBlock[];
};

export type Article = {
  /** Identifiant d'URL : /blog/{slug} (minuscules, tirets, sans accent) */
  slug: string;
  /** Titre affiché (h1) */
  title: string;
  /** Balise <title> (≈ 60 caractères) — par défaut : title */
  seoTitle?: string;
  /** Meta description (≈ 155 caractères) */
  description: string;
  /** Date de publication (AAAA-MM-JJ) */
  publishedAt: string;
  /** Date de mise à jour (AAAA-MM-JJ), si l'article a été révisé */
  updatedAt?: string;
  /** Produit lié : sert au lien vers le simulateur en fin d'article */
  product: ProductId;
  /** Chapô (introduction) */
  intro: string;
  /**
   * Cas clients réels mis en avant après le chapô (dossiers justifiables,
   * publiés avec l'accord écrit du client).
   */
  clientCases?: { name: string; profile: string; saving: string; detail: string }[];
  sections: ArticleSection[];
  /** Questions fréquentes (balisage FAQPage pour Google) */
  faq?: { question: string; answer: string }[];
  /** Sources officielles citées en bas d'article */
  sources?: { label: string; url: string }[];
};
