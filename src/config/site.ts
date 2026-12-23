/**
 * Configuración general del sitio.
 * Este es el ÚNICO lugar donde se edita el número de WhatsApp.
 */
export const SITE = {
  name: 'Trama Sur',
  tagline: 'Ropa urbana de fibras nobles',
  description:
    'Trama Sur: remeras, buzos, pantalones y camperas de fibras naturales, pensados para durar. Consultá talles y stock por WhatsApp.',
  locale: 'es_AR',
  lang: 'es-AR',
  /**
   * Número de WhatsApp en formato internacional, solo dígitos, sin "+", espacios ni guiones.
   * Argentina celular: 54 9 + característica sin 0 + número sin 15. Ej.: 5491112345678
   */
  whatsappNumber: '5491100000000',
  currency: 'ARS',
  taxNotice: 'Precio sin impuestos nacionales',
} as const;
