# Instructions pour Claude — site Voiland Finances & Patrimoine

Voir aussi `AGENTS.md` (Next.js 16 : lire la doc dans `node_modules/next/dist/docs/`).

## Règle n° 1 : rien en ligne sans validation d'Enzo

La branche `main` est publiée automatiquement sur https://voilandfinancespatrimoine.fr
(Cloudflare Workers Builds). **Ne jamais pousser sur `main` sans l'accord explicite d'Enzo
pour ce changement précis.**

Pour chaque modification (texte, design, article, configuration) :

1. Travailler sur une branche `claude/<sujet>` et vérifier : `npm run typecheck`, `npm run lint`,
   `npm run build`.
2. Pousser la branche (pas `main`) : Cloudflare publie un **aperçu** de la branche, sans toucher
   au site en ligne.
3. Montrer le résultat à Enzo **avant** la mise en ligne : captures d'écran (ordinateur + mobile)
   et lien d'aperçu si disponible.
4. Demander : « Je le mets en ligne ? ». Seulement après un « oui » : fusionner dans `main`,
   puis vérifier que le build Cloudflare est vert et que la page répond sur le domaine.

## Blog (SEO)

- Articles : `src/content/blog/articles/{slug}.ts`, à ajouter dans `src/content/blog/index.ts`.
  Page, plan du site et données structurées sont générés automatiquement.
- Le blog est volontairement discret : lien uniquement en pied de page.
- Secteur réglementé (assurance, YMYL) : aucune information inventée, chiffres et règles
  vérifiés et sourcés, pas de promesse de rendement ou de prix, mention « information
  générale ». Ajouter si possible un cas concret ou un retour d'expérience fourni par Enzo.
