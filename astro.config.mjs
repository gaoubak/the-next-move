// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { SITE } from './src/config.ts';

export default defineConfig({
  site: SITE.url,
  // Français à la racine (/), anglais sous /en/.
  i18n: {
    defaultLocale: 'fr',
    locales: ['fr', 'en'],
    routing: { prefixDefaultLocale: false },
  },
  integrations: [
    sitemap({
      filter: (page) => !['/plaquette', '/mentions-legales', '/confidentialite', '/merci', '/legal-notice', '/privacy', '/thank-you', '/404'].some((p) => page.includes(p)),
      // Ajoute les liens hreflang entre / et /en/ dans le sitemap (pages de même adresse ;
      // les pages aux adresses traduites sont reliées par les balises hreflang de Base.astro)
      i18n: { defaultLocale: 'fr', locales: { fr: 'fr-BE', en: 'en' } },
    }),
  ],
});
