/**
 * Converte o texto dos títulos em HTML seguro.
 * O painel grava o itálico como *palavra* ou _palavra_; os dois viram <em>.
 * Quebras de linha e espaços repetidos viram um espaço só.
 */
export function em(texto: string): string {
  const limpo = texto.replace(/\s+/g, ' ').trim();
  const seguro = limpo.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  return seguro
    .replace(/\*(.+?)\*/g, '<em>$1</em>')
    .replace(/(^|[\s(])_(.+?)_(?=$|[\s).,;:!?])/g, '$1<em>$2</em>');
}
