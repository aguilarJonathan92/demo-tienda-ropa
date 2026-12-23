import type { ImageMetadata } from 'astro';

const productImages = import.meta.glob<{ default: ImageMetadata }>('../assets/products/*.{jpg,jpeg,png,webp}', {
  eager: true,
});

/** Devuelve la imagen de src/assets/products/ a partir de su nombre de archivo. */
export function getProductImage(file: string): ImageMetadata {
  const mod = productImages[`../assets/products/${file}`];
  if (!mod) throw new Error(`No existe la imagen src/assets/products/${file}`);
  return mod.default;
}
