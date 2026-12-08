// Réglages d'Astro : site statique (aucun serveur), hébergé sur Vercel.
// Le français est à la racine (/), l'anglais sous /en/.
import { defineConfig } from 'astro/config';

export default defineConfig({
  output: 'static',
  i18n: {
    defaultLocale: 'fr',
    locales: ['fr', 'en'],
    routing: {
      prefixDefaultLocale: false,
    },
  },
});
