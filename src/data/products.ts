/**
 * CATÁLOGO DE PRODUCTOS
 * ---------------------
 * Para agregar un producto, copiá un bloque { ... } y cambiá los datos.
 * - slug: identificador para la URL (minúsculas, sin espacios ni tildes). Debe ser único.
 * - image: nombre del archivo dentro de src/assets/products/
 * - price: precio final en pesos, con impuestos; solo el número (sin puntos ni $).
 * - priceWithoutTax: precio sin impuestos nacionales. En esta demo es price / 1,21 (IVA del 21%), redondeado.
 * - sizes: talles disponibles. Si es talle único, usá ['Único'].
 * - featured: true para que aparezca en "Novedades" en el inicio.
 */

export const CATEGORIES = [
  { id: 'remeras', label: 'Remeras' },
  { id: 'camisas', label: 'Camisas' },
  { id: 'abrigos', label: 'Sweaters y cárdigans' },
  { id: 'pantalones', label: 'Pantalones' },
  { id: 'camperas', label: 'Camperas y tapados' },
  { id: 'accesorios', label: 'Accesorios' },
] as const;

export type CategoryId = (typeof CATEGORIES)[number]['id'];

export interface Product {
  slug: string;
  name: string;
  category: CategoryId;
  price: number;
  priceWithoutTax: number;
  sizes: string[];
  description: string;
  details: string[];
  image: string;
  imageAlt: string;
  featured?: boolean;
}

const ROPA = ['S', 'M', 'L', 'XL', 'XXL'];
const JEAN = ['38', '40', '42', '44', '46', '48'];
const UNICO = ['Único'];

export const PRODUCTS: Product[] = [
  {
    slug: 'remera-basica-azul',
    name: 'Remera básica azul',
    category: 'remeras',
    price: 18900,
    priceWithoutTax: 15620,
    sizes: ROPA,
    description: 'Remera de algodón peinado de corte recto y cuello redondo. La base de todo placard.',
    details: ['100% algodón peinado 24/1', 'Corte regular', 'Lavar a máquina en frío'],
    image: 'remera-basica-azul.jpg',
    imageAlt: 'Hombre con remera azul lisa de manga corta, con las manos en la cintura',
    featured: true,
  },
  {
    slug: 'remera-rayada-bordo',
    name: 'Remera rayada bordó',
    category: 'remeras',
    price: 21500,
    priceWithoutTax: 17769,
    sizes: ['S', 'M', 'L', 'XL'],
    description: 'Rayas finas bordó y negras con vivos en cuello y mangas. Un clásico con onda.',
    details: ['100% algodón', 'Rayado hilado, no estampado', 'Corte regular'],
    image: 'remera-rayada-bordo.jpg',
    imageAlt: 'Hombre con remera a rayas bordó y negras en un parque',
  },
  {
    slug: 'camisa-cuadros-franela',
    name: 'Camisa a cuadros de franela',
    category: 'camisas',
    price: 38900,
    priceWithoutTax: 32149,
    sizes: ROPA,
    description: 'Franela suave y abrigada, ideal para usar sola o como sobrecamisa en media estación.',
    details: ['Franela de algodón cepillado', 'Botones de nácar sintético', 'Bolsillo en el pecho'],
    image: 'camisa-cuadros-franela.jpg',
    imageAlt: 'Camisas a cuadros rojos, azules y blancos colgadas en un perchero',
    featured: true,
  },
  {
    slug: 'camisa-lino-natural',
    name: 'Camisa de lino natural',
    category: 'camisas',
    price: 42900,
    priceWithoutTax: 35455,
    sizes: ['S', 'M', 'L', 'XL'],
    description: 'Lino liviano en tonos neutros. Fresca para el verano y elegante sin esfuerzo.',
    details: ['55% lino, 45% algodón', 'Cuello clásico', 'Manga larga arremangable'],
    image: 'camisa-lino-natural.jpg',
    imageAlt: 'Camisas claras y oscuras colgadas en un placard abierto',
  },
  {
    slug: 'sweater-trenzado-crudo',
    name: 'Sweater tejido crudo',
    category: 'abrigos',
    price: 54900,
    priceWithoutTax: 45372,
    sizes: ROPA,
    description: 'Tejido grueso en color crudo, cálido y de caída suelta. Para los días fríos de verdad.',
    details: ['Mezcla de lana y acrílico', 'Punto inglés', 'Puños y cintura acanalados'],
    image: 'sweater-trenzado-crudo.jpg',
    imageAlt: 'Sweater de tejido grueso color crudo apoyado sobre una mesa de madera',
    featured: true,
  },
  {
    slug: 'sweater-jacquard-nordico',
    name: 'Sweater jacquard nórdico',
    category: 'abrigos',
    price: 68900,
    priceWithoutTax: 56942,
    sizes: ['M', 'L', 'XL'],
    description: 'Diseño nórdico azul, blanco y rojo con cuello alto y cierre corto.',
    details: ['100% lana', 'Cuello alto con media cremallera', 'Guardas jacquard'],
    image: 'sweater-jacquard-nordico.jpg',
    imageAlt: 'Sweater azul marino con guardas nórdicas blancas y rojas sobre fondo blanco',
  },
  {
    slug: 'cardigan-gris-melange',
    name: 'Cárdigan gris melange',
    category: 'abrigos',
    price: 59900,
    priceWithoutTax: 49504,
    sizes: ['S', 'M', 'L'],
    description: 'Cárdigan largo y abrigado con trenzas laterales. Se usa abierto o cruzado.',
    details: ['Tejido de punto grueso', 'Largo a la cadera', 'Sin botones'],
    image: 'cardigan-gris-melange.jpg',
    imageAlt: 'Mujer de espaldas con cárdigan gris mirando un paisaje de montañas',
  },
  {
    slug: 'jean-recto-clasico',
    name: 'Jean recto clásico',
    category: 'pantalones',
    price: 46900,
    priceWithoutTax: 38760,
    sizes: JEAN,
    description: 'Jean de tiro medio y pierna recta en varios lavados. El que nunca falla.',
    details: ['Denim 12 oz', 'Cinco bolsillos', 'Botón y cierre metálicos'],
    image: 'jean-recto-clasico.jpg',
    imageAlt: 'Jeans en distintos lavados colgados en un perchero de tienda',
    featured: true,
  },
  {
    slug: 'jean-roto-celeste',
    name: 'Jean roto celeste',
    category: 'pantalones',
    price: 49900,
    priceWithoutTax: 41240,
    sizes: ['40', '42', '44', '46'],
    description: 'Lavado celeste con roturas y costuras en las rodillas. Corte chupín.',
    details: ['Denim con elastano', 'Roturas hechas a mano', 'Corte chupín'],
    image: 'jean-roto-celeste.jpg',
    imageAlt: 'Persona con jean celeste con roturas y remera azul, frente a una pared pintada',
  },
  {
    slug: 'campera-jean-clasica',
    name: 'Campera de jean clásica',
    category: 'camperas',
    price: 64900,
    priceWithoutTax: 53636,
    sizes: ROPA,
    description: 'Campera de jean celeste con bolsillos con tapa. Combina con todo.',
    details: ['Denim 100% algodón', 'Botones metálicos', 'Dos bolsillos en el pecho'],
    image: 'campera-jean-clasica.jpg',
    imageAlt: 'Campera de jean celeste extendida sobre una mesa',
    featured: true,
  },
  {
    slug: 'camisaco-jean-verde',
    name: 'Camisaco de jean verde',
    category: 'camperas',
    price: 67900,
    priceWithoutTax: 56116,
    sizes: ['S', 'M', 'L'],
    description: 'Denim teñido en verde petróleo, de corte amplio. Para armar un total denim.',
    details: ['Denim teñido en prenda', 'Corte amplio', 'Puños con botón'],
    image: 'camisaco-jean-verde.jpg',
    imageAlt: 'Mujer con camisaco de jean verde petróleo en un bosque',
  },
  {
    slug: 'tapado-pano-camel',
    name: 'Tapado de paño',
    category: 'camperas',
    price: 119900,
    priceWithoutTax: 99091,
    sizes: ['S', 'M', 'L', 'XL'],
    description: 'Tapado de paño en camel y negro, de corte recto. Abriga y queda impecable.',
    details: ['Paño de lana', 'Forrería completa', 'Bolsillos laterales'],
    image: 'tapado-pano-camel.jpg',
    imageAlt: 'Tapados de paño camel y negro sobre una cama mientras alguien los fotografía',
  },
  {
    slug: 'gorro-lana-oliva',
    name: 'Gorro de lana oliva',
    category: 'accesorios',
    price: 15900,
    priceWithoutTax: 13140,
    sizes: UNICO,
    description: 'Gorro tejido jaspeado verde oliva con doblez. Abriga sin apretar.',
    details: ['Lana jaspeada', 'Doblez de 6 cm', 'Talle único'],
    image: 'gorro-lana-oliva.jpg',
    imageAlt: 'Gorro tejido verde oliva jaspeado apoyado sobre una mesa',
    featured: true,
  },
  {
    slug: 'bufanda-tejida-cruda',
    name: 'Bufanda tejida cruda',
    category: 'accesorios',
    price: 19900,
    priceWithoutTax: 16446,
    sizes: UNICO,
    description: 'Bufanda larga tejida a mano en color crudo, de punto calado.',
    details: ['Tejida a mano', '180 cm de largo', 'Talle único'],
    image: 'bufanda-tejida-cruda.jpg',
    imageAlt: 'Dos bufandas tejidas color crudo colgadas del respaldo de una silla de madera',
  },
  {
    slug: 'panuelos-algodon',
    name: 'Pañuelo de algodón',
    category: 'accesorios',
    price: 12900,
    priceWithoutTax: 10661,
    sizes: UNICO,
    description: 'Pañuelo liviano de algodón en colores lisos. Consultá colores disponibles.',
    details: ['100% algodón', '70 × 180 cm', 'Varios colores'],
    image: 'panuelos-algodon.jpg',
    imageAlt: 'Pañuelos de colores amarillo, naranja, rojo, violeta y azul colgados en fila',
  },
];

export const getCategoryLabel = (id: CategoryId) => CATEGORIES.find((c) => c.id === id)?.label ?? id;

/** Todos los talles usados en el catálogo, en un orden lógico. */
export const ALL_SIZES: string[] = (() => {
  const order = [...ROPA, ...JEAN, ...UNICO];
  const used = new Set(PRODUCTS.flatMap((p) => p.sizes));
  return order.filter((s) => used.has(s));
})();
