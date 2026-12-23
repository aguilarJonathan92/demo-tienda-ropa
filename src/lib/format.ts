import { SITE } from '../config/site';

const priceFormatter = new Intl.NumberFormat('es-AR', {
  style: 'currency',
  currency: SITE.currency,
  maximumFractionDigits: 0,
});

/** 18900 -> "$ 18.900" */
export const formatPrice = (value: number) => priceFormatter.format(value);

/** Arma el texto del mensaje de WhatsApp para un producto y talle. */
export function whatsappMessage(opts: { name: string; price: number; size?: string; url?: string }) {
  const talle = opts.size ? ` en talle ${opts.size}` : '';
  const prefix = SITE.whatsappOrderPrefix ? `${SITE.whatsappOrderPrefix} ` : '';
  const lines = [
    `${prefix}¡Hola ${SITE.name}! Quiero el producto "${opts.name}"${talle} (${formatPrice(opts.price)}).`,
    '¿Hay stock?',
  ];
  if (opts.url) lines.push(opts.url);
  return lines.join('\n');
}

/** Mensaje de consulta general (pie y botón flotante). */
export const GENERAL_INQUIRY = `¡Hola ${SITE.name}! Quería hacerles una consulta.`;

/** Enlace wa.me con el mensaje ya escrito. */
export const whatsappUrl = (message: string) =>
  `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(message)}`;
