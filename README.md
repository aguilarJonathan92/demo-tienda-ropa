# Trama Sur — tienda de ropa de demostración

> **Sitio de demostración.** Trama Sur es una marca **ficticia**: los productos, precios y datos de contacto son inventados. El proyecto sirve para mostrar a posibles clientes cómo puede verse y funcionar la tienda online de una marca de ropa.

**Demo en línea:** <https://demo-tienda-ropa.netlify.app>

![Captura de la página de inicio de Trama Sur](docs/captura.png)

_(Pendiente: guardar una captura del sitio en `docs/captura.png`.)_

## Funciones

- **Inicio** con portada, acceso por categorías, novedades y beneficios.
- **Catálogo** con buscador que filtra mientras escribís (sin distinguir tildes ni mayúsculas), filtros por categoría y talle, y paginación. La búsqueda queda en la URL para poder compartirla, por ejemplo `/catalogo?q=jean&talle=42&pagina=2`.
- **Página de cada producto** con foto, precio, detalles, selección de talle y productos relacionados.
- **Pedido por WhatsApp:** el botón pide elegir un talle y abre el chat con producto, talle, precio y enlace ya escritos.
- **Botón flotante de WhatsApp** para consultas generales, en todas las páginas menos las de producto.
- **Precios en pesos argentinos** con el precio final y, debajo, el "Precio sin impuestos nacionales".
- **Pie** con redes sociales, contacto y la leyenda "Sitio de demostración".
- **Pensado primero para el celular**, rápido (imágenes WebP en varios tamaños y casi nada de JavaScript) y accesible (HTML semántico, foco visible, enlace para saltar al contenido, textos alternativos y avisos para lectores de pantalla).
- **SEO básico:** título y descripción por página, URL canónica, Open Graph, sitemap, `robots.txt` y datos estructurados de schema.org.
- Si el navegador no tiene JavaScript, el sitio sigue funcionando: se ve el catálogo completo y el botón de WhatsApp abre el chat sin talle.

## Tecnologías

- [Astro](https://astro.build) 7, para generar un sitio estático sin backend.
- [TypeScript](https://www.typescriptlang.org) en modo estricto.
- [Tailwind CSS](https://tailwindcss.com) 4.
- `astro:assets` para optimizar imágenes y `@astrojs/sitemap` para el mapa del sitio.

## Cómo correrlo

Requiere [Node.js](https://nodejs.org) 22.12 o superior.

```bash
npm install       # instala las dependencias
npm run dev       # servidor de desarrollo en http://localhost:4321
npm run check     # revisa tipos y errores
npm run build     # genera el sitio estático en dist/
npm run preview   # sirve dist/ para probar el resultado final
```

La carpeta `dist/` se puede subir a cualquier hosting estático, como GitHub Pages, Netlify, Vercel o Cloudflare Pages.

## Estructura

```text
src/
├── config/site.ts         Nombre, textos, número de WhatsApp, redes y productos por página
├── data/
│   ├── products.ts        Productos, categorías y talles
│   └── imageCredits.ts    Autor, licencia y origen de cada foto
├── assets/                Fotos originales (Astro genera las versiones optimizadas)
├── lib/                   Formato de precios, mensaje de WhatsApp, búsqueda e imágenes
├── layouts/Layout.astro   Estructura común: <head>, SEO, encabezado y pie
├── components/            Encabezado, pie, tarjeta de producto, precio, íconos y JSON-LD
├── pages/                 Inicio, catálogo, producto/[slug], créditos y 404
└── styles/global.css      Tailwind y la paleta de colores de la marca
public/                    favicon, robots.txt y _headers (encabezados de seguridad de Netlify)
astro.config.mjs           Dominio del sitio, Tailwind y sitemap
```

## Cómo personalizarlo

### Número de WhatsApp

Editá `whatsappNumber` en `src/config/site.ts`. Es el único lugar donde aparece el número. Va solo con dígitos, en formato internacional y sin `+`, espacios ni guiones. Para un celular argentino es `54` + `9` + la característica sin el 0 + el número sin el 15. Por ejemplo, `5491112345678`.

En el mismo archivo están el lado del botón flotante (`whatsappFloatPosition`), el texto "[Prueba desde la demo]" que encabeza los pedidos (`whatsappOrderPrefix`), las redes sociales (`SOCIAL`), los datos de contacto del pie (`CONTACT`) y la cantidad de productos por página (`catalogPageSize`).

### Productos

Los productos están en `src/data/products.ts`. Para agregar uno, copiá un bloque `{ ... }` y cambiá los datos:

```ts
{
  slug: 'remera-basica-azul',          // URL: /producto/remera-basica-azul (único, sin espacios ni tildes)
  name: 'Remera básica azul',
  category: 'remeras',                 // una de las categorías de CATEGORIES
  price: 18900,                        // precio final en pesos, solo el número
  priceWithoutTax: 15620,              // sin impuestos nacionales (en la demo: price / 1,21)
  sizes: ['S', 'M', 'L', 'XL', 'XXL'], // o ['Único']
  description: 'Texto corto para la tarjeta y la página del producto.',
  details: ['100% algodón', 'Corte regular'],
  image: 'remera-basica-azul.jpg',     // archivo dentro de src/assets/products/
  imageAlt: 'Descripción de la foto para lectores de pantalla',
  featured: true,                      // opcional: aparece en "Novedades"
},
```

La foto va en `src/assets/products/`. Si es de otra persona, anotá su origen en `src/data/imageCredits.ts` y en `CREDITOS-IMAGENES.md`.

### Dominio

Si cambia el dominio del sitio, actualizalo en `site` de `astro.config.mjs` y en la línea `Sitemap:` de `public/robots.txt`.

## Créditos de imágenes

Todas las fotos son de [Wikimedia Commons](https://commons.wikimedia.org), con licencias libres: **CC0 1.0** (dominio público) o **CC BY 2.0** (con atribución). Muchas son fotos de [Unsplash](https://unsplash.com) publicadas cuando su licencia era CC0. El autor, la licencia y el enlace de cada foto están en [`CREDITOS-IMAGENES.md`](CREDITOS-IMAGENES.md) y en la página `/creditos` del sitio.

Las fotos solo ilustran una marca ficticia. Sus autores y las personas que aparecen en ellas no respaldan el proyecto. En una tienda real conviene usar fotos propias de los productos.

## Desarrollo con IA

Desarrollé este proyecto con ayuda de inteligencia artificial: usé [Claude Code](https://claude.com/claude-code), de Anthropic, para escribir el código, elegir las imágenes con licencia libre y probar el sitio. Revisé y aprobé cada etapa del trabajo.
