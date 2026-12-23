/**
 * Origen y licencia de cada imagen usada en el sitio.
 * Todas descargadas de Wikimedia Commons (diciembre de 2026).
 * También documentado en CREDITOS-IMAGENES.md.
 */
export interface ImageCredit {
  file: string;
  title: string;
  author: string;
  license: 'CC0 1.0' | 'CC BY 2.0';
  licenseUrl: string;
  commonsUrl: string;
  originalUrl?: string;
}

const CC0 = 'https://creativecommons.org/publicdomain/zero/1.0/deed.es';
const BY2 = 'https://creativecommons.org/licenses/by/2.0/deed.es';

export const IMAGE_CREDITS: ImageCredit[] = [
  { file: 'hero/tienda.jpg', title: "Women's clothes store", author: 'Hannah Morgan', license: 'CC0 1.0', licenseUrl: CC0, commonsUrl: 'https://commons.wikimedia.org/wiki/File:Women%27s_clothes_store_(Unsplash).jpg', originalUrl: 'https://unsplash.com/photos/ycVFts5Ma4s' },
  { file: 'products/remera-basica-azul.jpg', title: 'Guy in blue t-shirt', author: 'Autumn Goodman', license: 'CC0 1.0', licenseUrl: CC0, commonsUrl: 'https://commons.wikimedia.org/wiki/File:Guy_in_blue_t-shirt_cropped_smaller.jpg', originalUrl: 'https://unsplash.com/photos/thUe_ZOrOy4' },
  { file: 'products/remera-rayada-bordo.jpg', title: 'Man in t-shirt posing', author: 'Mohammad Faruque', license: 'CC0 1.0', licenseUrl: CC0, commonsUrl: 'https://commons.wikimedia.org/wiki/File:Man_in_t-shirt_posing_(Unsplash).jpg', originalUrl: 'https://unsplash.com/photos/SpIKPT8zeAs' },
  { file: 'products/camisa-cuadros-franela.jpg', title: 'Check Shirt', author: 'Sohail Ahmed', license: 'CC0 1.0', licenseUrl: CC0, commonsUrl: 'https://commons.wikimedia.org/wiki/File:Check_Shirt_(183265525).jpeg' },
  { file: 'products/camisa-lino-natural.jpg', title: 'Hanging shirts and jackets', author: 'Crew', license: 'CC0 1.0', licenseUrl: CC0, commonsUrl: 'https://commons.wikimedia.org/wiki/File:Hanging_shirts_and_jackets_(Unsplash).jpg', originalUrl: 'https://unsplash.com/photos/EMWgB-BTyh0' },
  { file: 'products/sweater-trenzado-crudo.jpg', title: 'Sweater', author: 'Victoria Bilsborough', license: 'CC0 1.0', licenseUrl: CC0, commonsUrl: 'https://commons.wikimedia.org/wiki/File:Sweater_(Unsplash).jpg', originalUrl: 'https://unsplash.com/photos/nLNimOqmbpg' },
  { file: 'products/sweater-jacquard-nordico.jpg', title: 'Dale of Norway sweater', author: 'Menswear Market', license: 'CC BY 2.0', licenseUrl: BY2, commonsUrl: 'https://commons.wikimedia.org/wiki/File:Dale_of_Norway_sweater.jpg', originalUrl: 'https://www.flickr.com/photos/85546319@N04/24445231779/' },
  { file: 'products/cardigan-gris-melange.jpg', title: 'Woman in gray sweater', author: 'Teymur Gahramanov', license: 'CC0 1.0', licenseUrl: CC0, commonsUrl: 'https://commons.wikimedia.org/wiki/File:Woman_in_gray_sweater_(Unsplash).jpg', originalUrl: 'https://unsplash.com/photos/3xjCbUzyJcU' },
  { file: 'products/jean-recto-clasico.jpg', title: 'Clothing Rack of Jeans', author: 'Peter Griffin (publicdomainpictures.net)', license: 'CC0 1.0', licenseUrl: CC0, commonsUrl: 'https://commons.wikimedia.org/wiki/File:Clothing_Rack_of_Jeans.jpg' },
  { file: 'products/jean-roto-celeste.jpg', title: 'Urban Street Clothes', author: 'William Stitt', license: 'CC0 1.0', licenseUrl: CC0, commonsUrl: 'https://commons.wikimedia.org/wiki/File:Urban_Street_Clothes_(Unsplash).jpg', originalUrl: 'https://unsplash.com/photos/M8ans8O-exI' },
  { file: 'products/campera-jean-clasica.jpg', title: 'Jean jacket', author: 'NikosLikomitros', license: 'CC0 1.0', licenseUrl: CC0, commonsUrl: 'https://commons.wikimedia.org/wiki/File:Jean_jacket.jpg' },
  { file: 'products/camisaco-jean-verde.jpg', title: 'All Denim Outfit', author: 'Allef Vinicius', license: 'CC0 1.0', licenseUrl: CC0, commonsUrl: 'https://commons.wikimedia.org/wiki/File:All_Denim_Outfit_(Unsplash).jpg', originalUrl: 'https://unsplash.com/photos/T12KNof1Lhw' },
  { file: 'products/tapado-pano-camel.jpg', title: 'Photographing coats', author: 'Alex Holyoake', license: 'CC0 1.0', licenseUrl: CC0, commonsUrl: 'https://commons.wikimedia.org/wiki/File:Photographing_coats_(Unsplash).jpg', originalUrl: 'https://unsplash.com/photos/aT7H7t-i2XA' },
  { file: 'products/gorro-lana-oliva.jpg', title: 'Beanie - Knit Cap', author: 'ajay_suresh', license: 'CC BY 2.0', licenseUrl: BY2, commonsUrl: 'https://commons.wikimedia.org/wiki/File:Beanie_-_Knit_Cap_(51013511676).jpg' },
  { file: 'products/bufanda-tejida-cruda.jpg', title: "Always Count on Mom's Scarf", author: 'Alan Levine (cogdogblog)', license: 'CC0 1.0', licenseUrl: CC0, commonsUrl: 'https://commons.wikimedia.org/wiki/File:2016-366-334_Always_Count_on_Mom%27s_Scarf_(30960879140).jpg', originalUrl: 'https://www.flickr.com/photos/cogdog/30960879140/' },
  { file: 'products/panuelos-algodon.jpg', title: 'Coloured Scarves', author: 'Tony Hisgett', license: 'CC BY 2.0', licenseUrl: BY2, commonsUrl: 'https://commons.wikimedia.org/wiki/File:Coloured_Scaves_(3307349764).jpg' },
];
