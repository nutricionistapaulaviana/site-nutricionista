import siteJson from '../content/site.json';
import faqJson from '../content/faq.json';
import depoimentosJson from '../content/depoimentos.json';
import credenciaisJson from '../content/credenciais.json';
import programasJson from '../content/programas.json';
import { em } from '../lib/txt';

// Todo o conteúdo editável mora em src/content/*.json (editado pelo painel /admin).
export const SITE = { url: 'https://paulaviananutricionista.com.br', ...siteJson };

export function wa(texto: string = siteJson.mensagemWhatsapp) {
  return `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(texto)}`;
}

export const nav = [
  ['#programas', 'Programas'],
  ['#como-funciona', 'Como funciona'],
  ['#avaliacoes', 'Depoimentos'],
  ['#sobre', 'Sobre'],
  ['#duvidas', 'Dúvidas'],
] as const;

export const programas = programasJson.programas.map((p) => ({
  slug: p.slug,
  tag: p.etiqueta,
  titulo: p.titulo,
  sub: p.subtitulo,
  texto: p.texto,
  itens: p.itens,
  cta: p.cta,
  waText: p.mensagemWhatsapp,
}));

export const faq = faqJson.perguntas.map((f, i) => ({ id: `q${i + 1}`, q: f.pergunta, a: f.resposta }));

export type Review = { n: string; m: string; s: 'google' | 'site'; t: string };
export const reviews: Review[] = depoimentosJson.depoimentos.map((d) => ({
  n: d.nome,
  m: d.contexto,
  s: d.origem === 'google' ? 'google' : 'site',
  t: d.texto,
}));

// O espaço entre o destaque e o resto é automático, exceto antes de pontuação (vírgula, ponto, dois-pontos).
export const credenciais: [string, string][] = credenciaisJson.credenciais.map((c) => [
  c.destaque,
  c.resto ? (/^[,.;]/.test(c.resto) ? c.resto : ` ${c.resto}`) : '',
]);

export const SEO_HOME = { title: SITE.seoHome.title, description: SITE.seoHome.description };

type PaginaJson = {
  slug: string; publicado: boolean; menu: string; seoTitulo: string; seoDescricao: string; eyebrow: string;
  titulo: string; lead: string; mensagemWhatsapp: string; incluiTitulo: string;
  inclui: { titulo: string; texto: string }[]; perguntas: string[]; depoimentos: string[]; relacionadas: string[];
};
const arquivos = import.meta.glob<{ default: PaginaJson }>('../content/paginas/*.json', { eager: true });

export const servicePages = Object.values(arquivos)
  .map((m) => m.default)
  .map((p) => ({
    slug: p.slug,
    publicado: p.publicado,
    menu: p.menu,
    title: p.seoTitulo,
    description: p.seoDescricao,
    eyebrow: p.eyebrow,
    h1: em(p.titulo),
    lead: p.lead,
    waText: p.mensagemWhatsapp,
    incluiTitulo: em(p.incluiTitulo),
    inclui: p.inclui.map((i) => [i.titulo, i.texto] as [string, string]),
    faq: faq.filter((f) => p.perguntas.includes(f.q)).map((f) => f.id),
    depoimentos: p.depoimentos,
    relacionadas: p.relacionadas,
  }));
