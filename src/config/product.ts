import type { EditorialMediaKey } from '../assets/media';

export interface BenefitTopic {
  id: string;
  number: string;
  title: string;
  summary: string;
  mediaKey: EditorialMediaKey;
}

export interface TransformationPoint {
  id: string;
  number: string;
  title: string;
  detail: string;
}

export interface CurriculumModule {
  id: string;
  number: string;
  title: string;
  summary: string;
  focus: string[];
}

export interface BrewMethod {
  id: 'v60' | 'prensa-francesa' | 'aeropress' | 'moka-italiana';
  name: string;
  shortLabel: string;
  mediaKey: EditorialMediaKey;
  description: string;
  grindProfile: string;
  cupCharacter: string;
  referenceNote: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface ProductConfig {
  wordmark: string;
  productTitle: string;
  productSubtitle: string;
  originalBrand: string;
  language: string;
  formatLabel: string;
  pagesCount: number;
  modulesCount: number;
  additionalContentLabel: string;
  price: {
    currency: string;
    amount: number;
    formatted: string;
    isDemo: boolean;
    demoNotice: string;
  };
  checkout: {
    platformName: string;
    url: string;
    ctaLabel: string;
    secondaryActionNote: string;
  };
  tracking: {
    metaPixelId: string | null;
    gaMeasurementId: string | null;
  };
  navigation: Array<{ label: string; href: string }>;
  hero: {
    headline: string;
    description: string;
  };
  benefits: {
    title: string;
    lead: string;
    items: BenefitTopic[];
  };
  transformation: {
    title: string;
    lead: string;
    points: TransformationPoint[];
  };
  curriculum: {
    title: string;
    conceptualNote: string;
    modules: CurriculumModule[];
    bonusTitle: string;
    bonusDescription: string;
  };
  methods: {
    title: string;
    lead: string;
    items: BrewMethod[];
  };
  showcase: {
    title: string;
    lead: string;
    illustrativeNotice: string;
    stats: Array<{ value: string; label: string }>;
  };
  audience: {
    title: string;
    lead: string;
    paragraphs: string[];
    closingNote: string;
  };
  offer: {
    title: string;
    shortTitle: string;
    subtitle: string;
    details: string[];
  };
  faq: {
    title: string;
    items: FaqItem[];
  };
  footer: {
    demoDisclosure: string;
    originalReference: string;
  };
}

export const PRODUCT_CONFIG: ProductConfig = {
  wordmark: 'barista.',
  productTitle: 'Barista en Casa — Café de Especialidad',
  productSubtitle: 'Guía digital de café de especialidad',
  originalBrand: 'Healthify Coffee',
  language: 'Español',
  formatLabel: 'Ebook digital',
  pagesCount: 106,
  modulesCount: 10,
  additionalContentLabel: 'Módulo adicional y material complementario',
  price: {
    currency: 'USD',
    amount: 14.9,
    formatted: 'USD 14,90',
    isDemo: true,
    demoNotice: 'Precio de demostración.',
  },
  checkout: {
    platformName: 'Hotmart',
    url: 'https://hotmart.com/es/marketplace/productos/barista-en-casa-cafe-de-especialidad/E96952435F',
    ctaLabel: 'Obtener la guía',
    secondaryActionNote: 'Continuar a Hotmart.',
  },
  tracking: {
    metaPixelId: import.meta.env?.VITE_META_PIXEL_ID || null,
    gaMeasurementId: import.meta.env?.VITE_GA_MEASUREMENT_ID || null,
  },
  navigation: [
    { label: 'El contenido', href: '#contenido' },
    { label: 'Métodos', href: '#metodos' },
    { label: 'La guía', href: '#la-guia' },
    { label: 'Preguntas frecuentes', href: '#preguntas' },
  ],
  hero: {
    headline: 'Hacé mejor café.',
    description: 'Una guía de café de especialidad para preparar en casa.',
  },
  benefits: {
    title: 'Del grano a la taza.',
    lead: 'Conocé los fundamentos, las técnicas y las variables que realmente hacen la diferencia en tu café de todos los días.',
    items: [
      {
        id: 'molienda-extraccion',
        number: '01',
        title: 'Molienda y extracción',
        summary: 'Cómo el tamaño de partícula, el agua y el tiempo determinan dulzor, acidez y cuerpo.',
        mediaKey: 'grindingBeans',
      },
      {
        id: 'metodos-preparacion',
        number: '02',
        title: 'Métodos de preparación',
        summary: 'Filtrados, inmersión y presión doméstica explicados paso a paso para cada estilo de taza.',
        mediaKey: 'methodV60',
      },
      {
        id: 'seleccion-cafe',
        number: '03',
        title: 'Selección del café',
        summary: 'Criterios claros para leer etiquetas, entender orígenes, procesos y frescura del tueste.',
        mediaKey: 'methodFrenchPress',
      },
      {
        id: 'equipamiento-tecnicas',
        number: '04',
        title: 'Equipamiento y técnicas',
        summary: 'Qué herramientas suman control real en una cocina cotidiana y cómo sacarles provecho.',
        mediaKey: 'methodAeroPress',
      },
    ],
  },
  transformation: {
    title: 'Entender el café cambia la forma de prepararlo.',
    lead: 'No hace falta convertir tu cocina en una cafetería. Cuando comprendés por qué una taza resulta equilibrada o amarga, cada decisión diaria se vuelve simple y repetible.',
    points: [
      {
        id: 'elegir-grano',
        number: '01',
        title: 'Elegir un grano adecuado',
        detail: 'Distinguir perfiles de tueste, origen y frescura según el método que usás en casa.',
      },
      {
        id: 'comprender-molienda',
        number: '02',
        title: 'Comprender la molienda',
        detail: 'Ajustar la granulometría con criterio en lugar de seguir recetas rígidas a ciegas.',
      },
      {
        id: 'reconocer-extraccion',
        number: '03',
        title: 'Reconocer problemas de extracción',
        detail: 'Identificar en el paladar cuándo un café está subextraído o sobreextraído y corregir la siguiente taza.',
      },
      {
        id: 'explorar-metodos',
        number: '04',
        title: 'Explorar métodos diferentes',
        detail: 'Entender qué aporta cada cafetera para elegir entre una taza limpia, densa o aromática.',
      },
      {
        id: 'aprovechar-equipamiento',
        number: '05',
        title: 'Aprovechar mejor el equipamiento disponible',
        detail: 'Mejorar tu ritual cotidiano con lo que ya tenés antes de invertir en herramientas nuevas.',
      },
    ],
  },
  curriculum: {
    title: '10 módulos para aprender a tu ritmo.',
    conceptualNote:
      'Organización conceptual elaborada a partir de los temas disponibles de la guía Barista en Casa.',
    modules: [
      {
        id: 'mod-01',
        number: '01',
        title: 'Historia del café.',
        summary: 'El recorrido cultural y productivo que transformó al café en un oficio de precisión.',
        focus: ['Orígenes y expansión', 'Evolución hacia el café de especialidad'],
      },
      {
        id: 'mod-02',
        number: '02',
        title: 'El grano y sus características.',
        summary: 'Botánica esencial, especies principales y cómo el beneficio influye en el aroma.',
        focus: ['Arábica y variedades', 'Procesos lavado, honey y natural'],
      },
      {
        id: 'mod-03',
        number: '03',
        title: 'Selección de café de especialidad.',
        summary: 'Qué mirar al comprar café para evitar granos planos, viejos o sobre-tostados.',
        focus: ['Lectura de bolsas y fechas de tueste', 'Conservación correcta en casa'],
      },
      {
        id: 'mod-04',
        number: '04',
        title: 'Equipamiento del barista casero.',
        summary: 'Un mapa realista de molinillos, balanzas, pavas y cafeteras según tu presupuesto.',
        focus: ['Herramientas esenciales vs. opcionales', 'Cuidado y limpieza'],
      },
      {
        id: 'mod-05',
        number: '05',
        title: 'Molienda y extracción.',
        summary: 'El corazón técnico de la guía: proporción, temperatura, turbulencia y tiempo.',
        focus: ['Calibración de molienda', 'Diagnóstico de sabor en taza'],
      },
      {
        id: 'mod-06',
        number: '06',
        title: 'Métodos artesanales.',
        summary: 'Técnicas paso a paso para cafeteras de filtrado por goteo, inmersión y presión.',
        focus: ['V60, prensa francesa, AeroPress y Moka', 'Ajustes por método'],
      },
      {
        id: 'mod-07',
        number: '07',
        title: 'Variedades y sabores.',
        summary: 'Cómo entrenar el paladar para reconocer notas dulces, frutales, florales o tostadas.',
        focus: ['Acidez, cuerpo y dulzor', 'Cata doméstica sin tecnicismos'],
      },
      {
        id: 'mod-08',
        number: '08',
        title: 'Preparación de bebidas.',
        summary: 'Recetas equilibradas de bebidas calientes y frías, con leche o café filtrado.',
        focus: ['Texturizado y temperatura de leche', 'Bebidas frías y variaciones'],
      },
      {
        id: 'mod-09',
        number: '09',
        title: 'Consejos de barismo.',
        summary: 'Hábitos de orden, calidad del agua y consistencia para repetir buenos resultados.',
        focus: ['Errores frecuentes en casa', 'Rutina de preparación limpia'],
      },
      {
        id: 'mod-10',
        number: '10',
        title: 'Conclusiones.',
        summary: 'Integración de criterios para construir tu propio criterio al preparar y elegir café.',
        focus: ['Criterio propio al degustar', 'Cómo seguir explorando orígenes'],
      },
    ],
    bonusTitle: 'Módulo adicional y material complementario',
    bonusDescription:
      'Además de los 10 módulos principales, el ebook integra un módulo adicional y material complementario pensado para consultar mientras preparás tus tazas.',
  },
  methods: {
    title: 'Hay más de una forma de hacer un buen café.',
    lead: 'Cada método destaca una faceta distinta del mismo grano. Explorá cómo cambian la textura, la molienda y el ritmo de preparación.',
    items: [
      {
        id: 'v60',
        name: 'V60',
        shortLabel: 'V60',
        mediaKey: 'methodV60',
        description:
          'Filtrado cónico de flujo controlado. El filtro de papel retiene aceites pesados y entrega una taza limpia, transparente y expresiva en aromas.',
        grindProfile: 'Media-fina, similar a sal de mesa fina',
        cupCharacter: 'Claridad aromática, acidez definida y cuerpo ligero',
        referenceNote: 'Ideal para explorar cafés de origen único con tueste claro a medio.',
      },
      {
        id: 'prensa-francesa',
        name: 'Prensa francesa',
        shortLabel: 'Prensa francesa',
        mediaKey: 'methodFrenchPress',
        description:
          'Inmersión total con filtro metálico. Conserva los aceites naturales del café y ofrece una preparación pausada, noble y fácil de escalar para varias tazas.',
        grindProfile: 'Gruesa y uniforme',
        cupCharacter: 'Cuerpo sedoso, textura envolvente y dulzor redondo',
        referenceNote: 'Excelente punto de partida si buscás consistencia sin accesorios complejos.',
      },
      {
        id: 'aeropress',
        name: 'AeroPress',
        shortLabel: 'AeroPress',
        mediaKey: 'methodAeroPress',
        description:
          'Combina inmersión breve y presión manual sobre filtro de papel. Compacta, versátil y agradecida para experimentar proporciones rápidas de una sola taza.',
        grindProfile: 'Media a media-fina según receta',
        cupCharacter: 'Equilibrio entre intensidad limpia y dulzor marcado',
        referenceNote: 'Práctica para preparar desde una taza concentrada hasta un filtrado suave.',
      },
      {
        id: 'moka-italiana',
        name: 'Moka italiana',
        shortLabel: 'Moka italiana',
        mediaKey: 'methodMoka',
        description:
          'Un clásico doméstico de presión suave por vapor. Con agua precalentada, molienda adecuada y fuego bajo, entrega una taza intensa sin notas quemadas.',
        grindProfile: 'Fina-media, ligeramente más gruesa que espresso',
        cupCharacter: 'Concentrada, cálida y con gran presencia para beber sola o con leche',
        referenceNote: 'Pequeños ajustes de temperatura cambian por completo el resultado tradicional.',
      },
    ],
  },
  showcase: {
    title: 'Una guía que vas a querer volver a consultar.',
    lead: 'Diseñada para acompañarte en la mesada o leerse con calma en cualquier dispositivo, con explicaciones claras y referencias prácticas que no pasan de moda.',
    illustrativeNotice: 'Maquetas editoriales conceptuales de carácter ilustrativo.',
    stats: [
      { value: '106', label: 'páginas en español' },
      { value: '10', label: 'módulos principales' },
      { value: '+1', label: 'módulo y material adicional' },
    ],
  },
  audience: {
    title: 'Para quienes disfrutan el café y quieren entenderlo mejor.',
    lead: 'Pensada tanto para principiantes que dan sus primeros pasos como para aficionados que buscan ordenar sus conocimientos.',
    paragraphs: [
      'Si cada mañana preparás café en casa y sentís que a veces sale memorable y otras plano o amargo sin saber exactamente por qué, esta guía ordena las variables esenciales en un lenguaje directo.',
      'No exige formación técnica previa ni equipamiento de cafetería. Parte desde la curiosidad cotidiana para ayudarte a elegir mejores granos, comprender qué ocurre en la extracción y disfrutar más cada método.',
    ],
    closingNote: 'Lectura clara en español · Pensada para avanzar a tu propio ritmo.',
  },
  offer: {
    title: 'Tu próximo café empieza acá.',
    shortTitle: 'Barista en Casa',
    subtitle: 'Guía digital de café de especialidad',
    details: [
      'Ebook digital en español',
      '106 páginas',
      '10 módulos y contenido adicional',
    ],
  },
  faq: {
    title: 'Antes de empezar.',
    items: [
      {
        id: 'faq-experiencia',
        question: '¿Necesito experiencia previa?',
        answer:
          'No. La guía parte de fundamentos claros —desde el grano y la compra hasta la molienda y los métodos artesanales— para que tanto principiantes como aficionados puedan seguirla sin barreras técnicas.',
      },
      {
        id: 'faq-contenido',
        question: '¿Qué contiene la guía?',
        answer:
          'Es un ebook digital de 106 páginas estructurado en 10 módulos principales, un módulo adicional y material complementario. Cubre historia del café, selección de granos, equipamiento doméstico, molienda, extracción, métodos artesanales, bebidas y consejos de barismo.',
      },
      {
        id: 'faq-equipamiento',
        question: '¿Necesito equipamiento profesional?',
        answer:
          'No hace falta contar con máquinas de espresso comerciales. El enfoque está pensado para el barismo en casa y trabaja con herramientas accesibles y métodos domésticos como prensa francesa, V60, AeroPress o cafetera Moka.',
      },
      {
        id: 'faq-idioma',
        question: '¿En qué idioma está disponible?',
        answer: 'El ebook está completamente escrito en español.',
      },
      {
        id: 'faq-compra',
        question: '¿Dónde puedo comprarla?',
        answer:
          'La compra se realiza directamente a través de la ficha del producto en Hotmart. Al hacer clic en “Obtener la guía”, te dirigimos a la página oficial de Hotmart correspondiente a Barista en Casa — Café de Especialidad.',
      },
    ],
  },
  footer: {
    originalReference: 'Obra original comercializada por Healthify Coffee en Hotmart.',
    demoDisclosure:
      'Demostración comercial y conceptual independiente. El precio mostrado (USD 14,90) es meramente ilustrativo.',
  },
};
