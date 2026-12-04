import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { servicePages } from './src/data/paginas.mjs';

const SITE = 'https://paulaviananutricionista.com.br';

// Páginas fora do sitemap: 404, política (noindex) e páginas de serviço ainda não publicadas.
const fora = [
  `${SITE}/404/`,
  `${SITE}/politica-de-privacidade/`,
  ...servicePages.filter((p) => !p.publicado).map((p) => `${SITE}/${p.slug}/`),
];

export default defineConfig({
  site: SITE,
  output: 'static',
  trailingSlash: 'always',
  compressHTML: true,
  build: { format: 'directory', inlineStylesheets: 'always' },
  integrations: [sitemap({ filter: (page) => !fora.includes(page) })],
});
