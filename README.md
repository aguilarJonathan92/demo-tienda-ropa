# Trama Sur — tienda de ropa de demostración

Sitio estático de una marca **ficticia**, hecho para mostrar a posibles clientes.
Astro + TypeScript + Tailwind CSS. Sin backend: los pedidos se hacen por WhatsApp.

## Comandos

| Comando           | Qué hace                                   |
| ----------------- | ------------------------------------------ |
| `npm install`     | Instala dependencias (Node 22.12 o mayor)  |
| `npm run dev`     | Servidor de desarrollo en localhost:4321   |
| `npm run check`   | Revisa tipos y errores en `.astro` y `.ts` |
| `npm run build`   | Genera el sitio estático en `dist/`        |
| `npm run preview` | Sirve `dist/` para probar el build         |

## Qué editar

- **Número de WhatsApp, nombre y textos generales:** `src/config/site.ts`
  (campo `whatsappNumber`, solo dígitos en formato internacional, p. ej. `5491112345678`).
- **Redes sociales y datos de contacto del pie:** `SOCIAL` y `CONTACT` en `src/config/site.ts`.
- **Productos, precios, talles y categorías:** `src/data/products.ts`
  (cada producto es un bloque; las instrucciones están arriba del archivo).
- **Fotos de productos:** `src/assets/products/`. El nombre del archivo va en el campo `image`.
  Si agregás fotos de terceros, anotá su origen en `src/data/imageCredits.ts` y en `CREDITOS-IMAGENES.md`.
- **Dominio:** `site` en `astro.config.mjs` y la línea `Sitemap:` de `public/robots.txt`.
- **Colores y tipografías:** bloque `@theme` de `src/styles/global.css`.

## Funciones

- Inicio, catálogo con buscador instantáneo (ignora tildes y mayúsculas), filtros por categoría y talle y paginación. Todo queda en la URL, p. ej. `/catalogo?q=jean&talle=42&pagina=2`. Productos por página: `catalogPageSize` en `src/config/site.ts`.
- Una página por producto.
- Botón "Pedir por WhatsApp" que pide elegir talle y abre el chat con producto, talle, precio y enlace ya escritos.
- Precios en pesos con la leyenda "Precio sin impuestos nacionales".
- Imágenes optimizadas (WebP, varios tamaños), HTML semántico, enlace para saltar al contenido, foco visible.
- SEO: título y descripción por página, URL canónica, Open Graph, sitemap, robots.txt y datos estructurados (schema.org).

## Imágenes

Todas las fotos son de Wikimedia Commons con licencia CC0 o CC BY 2.0. El detalle está en
[`CREDITOS-IMAGENES.md`](CREDITOS-IMAGENES.md) y en la página `/creditos` del sitio.
