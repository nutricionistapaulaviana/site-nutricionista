/** Escapa HTML e converte *palavra* em <em>palavra</em> (destaque em itálico dos títulos). */
export function em(texto: string): string {
  const seguro = texto.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  return seguro.replace(/\*(.+?)\*/g, '<em>$1</em>');
}
