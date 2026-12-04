import type { ImageMetadata } from 'astro';

// Todas as imagens enviadas pelo painel ficam em src/assets. O caminho salvo no JSON
// (ex.: /src/assets/uploads/foto.webp) é resolvido aqui para o Astro otimizar (AVIF/WebP).
const todas = import.meta.glob<{ default: ImageMetadata }>('/src/assets/**/*.{jpg,jpeg,png,webp,avif}', { eager: true });

export function img(caminho: string): ImageMetadata {
  const m = todas[caminho];
  if (!m) {
    throw new Error(`Imagem não encontrada: ${caminho}. Reenvie a foto pelo painel (pasta src/assets/uploads).`);
  }
  return m.default;
}
