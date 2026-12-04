import { getCollection } from 'astro:content';

/** Posts publicados (sem rascunho), do mais novo para o mais antigo. */
export async function postsPublicados() {
  const todos = await getCollection('blog', ({ data }) => !data.draft);
  return todos.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

export const dataBR = (d: Date) =>
  d.toLocaleDateString('pt-BR', { day: '2-digit', month: 'long', year: 'numeric', timeZone: 'UTC' });
