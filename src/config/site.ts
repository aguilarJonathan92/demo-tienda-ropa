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
  whatsappNumber: '5493795003092',
  /** Texto al inicio del mensaje de pedido de un producto. Dejalo vacío ('') en una tienda real. */
  whatsappOrderPrefix: '[Prueba desde la demo]',
  /** Lado del botón flotante de WhatsApp: 'left' (izquierda) o 'right' (derecha, donde está el cartel de Netlify). */
  whatsappFloatPosition: 'left' as 'left' | 'right',
  currency: 'ARS',
  taxNotice: 'Precio sin impuestos nacionales',
  /** Cantidad de productos por página en el catálogo. */
  catalogPageSize: 8,
} as const;

/**
 * Redes sociales que aparecen en el pie del sitio.
 * Reemplazá cada `url` por el perfil real. Borrá una línea para ocultar esa red.
 * (Por ser una demo, apuntan a la página principal de cada red.)
 */
export const SOCIAL = [
  { name: 'Instagram', icon: 'instagram', url: 'https://www.instagram.com/' },
  { name: 'Facebook', icon: 'facebook', url: 'https://www.facebook.com/' },
  { name: 'TikTok', icon: 'tiktok', url: 'https://www.tiktok.com/' },
] as const;

/** Datos de contacto que se muestran en el pie. */
export const CONTACT = {
  hours: 'Lunes a viernes de 10 a 19 h',
  location: 'Buenos Aires, Argentina',
} as const;
