export interface MediaAsset {
  id: string;
  src: string;
  alt: string;
  aspectRatio: string;
  caption?: string;
}

export const EDITORIAL_MEDIA = {
  heroOpenGuide: {
    id: 'hero-open-guide',
    src: '/src/assets/images/hero_open_guide_1797466786918.jpg',
    alt: 'Libro abierto sobre mesa de piedra travertino junto a una taza de cerámica con café negro recién preparado, jarra de vidrio y granos tostados bajo luz natural de mañana',
    aspectRatio: '4 / 3',
  },
  grindingBeans: {
    id: 'grinding-beans',
    src: '/src/assets/images/grinding_beans_editorial_1797466787733.jpg',
    alt: 'Molinillo manual de acero cepillado junto a un cuenco de granos de café de especialidad y café recién molido en vaso de cerámica sobre piedra caliza y roble',
    aspectRatio: '3 / 4',
  },
  methodV60: {
    id: 'method-v60',
    src: '/src/assets/images/method_v60_pour_1797466789913.jpg',
    alt: 'Manos vertiendo agua caliente desde una pava cuello de cisne sobre un filtro cerámico V60 apoyado en jarra de vidrio con luz natural de ventana',
    aspectRatio: '4 / 3',
  },
  methodFrenchPress: {
    id: 'method-french-press',
    src: '/src/assets/images/method_french_press_1797466789303.jpg',
    alt: 'Prensa francesa de vidrio y acero con café recién infusionado junto a una taza de cerámica artesanal y servilleta de lino sobre piedra natural',
    aspectRatio: '4 / 3',
  },
  methodAeroPress: {
    id: 'method-aeropress',
    src: '/src/assets/images/method_aeropress_craft_1797466790165.jpg',
    alt: 'AeroPress apoyada sobre una taza de cerámica artesanal junto a filtros de papel y paleta de madera en una mesada de hormigón y roble con luz natural',
    aspectRatio: '4 / 3',
  },
  methodMoka: {
    id: 'method-moka',
    src: '/src/assets/images/method_moka_italian_1797466791558.jpg',
    alt: 'Cafetera Moka italiana clásica de aluminio cepillado sobre mesada de piedra caliza junto a una pequeña taza de cerámica con café y paño de lino',
    aspectRatio: '4 / 3',
  },
} as const satisfies Record<string, MediaAsset>;

export type EditorialMediaKey = keyof typeof EDITORIAL_MEDIA;
