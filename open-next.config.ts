import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import staticAssetsIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache";

// Déploiement Cloudflare (OpenNext). Site entièrement prérendu : le cache est
// servi depuis les fichiers statiques, aucun stockage R2 nécessaire.
export default defineCloudflareConfig({
  incrementalCache: staticAssetsIncrementalCache,
  enableCacheInterception: true,
});
