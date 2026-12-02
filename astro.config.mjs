// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
const site = 'https://falafeldigital.com';
/** @type {Record<string, string[]>} */
const localizedPageVariants = {
  '/es/servicios/': ['/es/servicios/', '/pt/servicos/', '/en/services/'],
  '/pt/servicos/': ['/es/servicios/', '/pt/servicos/', '/en/services/'],
  '/en/services/': ['/es/servicios/', '/pt/servicos/', '/en/services/'],
  '/es/contacto/': ['/es/contacto/', '/pt/contato/', '/en/contact/'],
  '/pt/contato/': ['/es/contacto/', '/pt/contato/', '/en/contact/'],
  '/en/contact/': ['/es/contacto/', '/pt/contato/', '/en/contact/'],
};
const hreflangs = ['es-ES', 'pt-BR', 'en-US'];

export default defineConfig({
  site,
  integrations: [
    sitemap({
      filter: (page) => page !== new URL('/', site).href,
      i18n: {
        defaultLocale: 'es',
        locales: {
          es: 'es-ES',
          pt: 'pt-BR',
          en: 'en-US',
        },
      },
      serialize(item) {
        const variants = localizedPageVariants[new URL(item.url).pathname];

        if (variants) {
          item.links = variants.map((pathname, index) => ({
            lang: hreflangs[index],
            url: new URL(pathname, site).href,
          }));
        }

        return item;
      },
    }),
  ],
  i18n: {
    defaultLocale: 'es',
    locales: ['es', 'pt', 'en'],
    routing: {
      prefixDefaultLocale: true,
      redirectToDefaultLocale: false,
    },
  },
});
