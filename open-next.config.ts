import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import staticAssetsIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache";

// Déploiement Cloudflare (OpenNext). Site entièrement prérendu : le cache est
// servi depuis les fichiers statiques, aucun stockage R2 nécessaire.
// `npm run build` lance la génération OpenNext (c'est la commande de build de
// Cloudflare) : OpenNext doit donc appeler `next build` directement, sans boucle.
export default {
  ...defineCloudflareConfig({
    incrementalCache: staticAssetsIncrementalCache,
    enableCacheInterception: true,
  }),
  buildCommand: "npx next build",
};
