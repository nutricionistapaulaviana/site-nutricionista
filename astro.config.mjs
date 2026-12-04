import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import fs from 'node:fs';

const SITE = 'https://paulaviananutricionista.com.br';

// Páginas fora do sitemap: 404, política (noindex), páginas de serviço não publicadas e blog vazio.
const lerJson = (f) => JSON.parse(fs.readFileSync(new URL(f, import.meta.url), 'utf-8'));
const paginas = fs.readdirSync(new URL('./src/content/paginas/', import.meta.url))
  .filter((f) => f.endsWith('.json'))
  .map((f) => lerJson(`./src/content/paginas/${f}`));
// Blog: sem nenhum post publicado, a listagem /blog/ fica fora do sitemap.
const posts = fs.existsSync(new URL('./src/content/blog/', import.meta.url))
  ? fs.readdirSync(new URL('./src/content/blog/', import.meta.url))
      .filter((f) => f.endsWith('.md'))
      .filter((f) => !/^draft:\s*true\s*$/m.test(fs.readFileSync(new URL(`./src/content/blog/${f}`, import.meta.url), 'utf-8')))
  : [];

const fora = [
  `${SITE}/404/`,
  `${SITE}/politica-de-privacidade/`,
  ...paginas.filter((p) => !p.publicado).map((p) => `${SITE}/${p.slug}/`),
  ...(posts.length ? [] : [`${SITE}/blog/`]),
];

export default defineConfig({
  site: SITE,
  output: 'static',
  trailingSlash: 'always',
  compressHTML: true,
  build: { format: 'directory', inlineStylesheets: 'always' },
  integrations: [sitemap({ filter: (page) => !fora.includes(page) })],
});
