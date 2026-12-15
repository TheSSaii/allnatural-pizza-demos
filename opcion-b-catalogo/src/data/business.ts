import { assetUrl } from '../utils/asset'
export const business = {
  name: 'All Natural',
  tagline: 'Pizzería Artesanal',
  city: 'Copacabana, Antioquia',
  address: 'Cra. 55 #49A-21, Copacabana, Antioquia',
  plusCode: '8FWQ+5J Copacabana',
  phoneDisplay: '324 2411582',
  phoneIntl: '573242411582',
  whatsappNumber: '573242411582',
  instagramHandle: '@pizzaallnaturalfood',
  instagramUrl: 'https://www.instagram.com/pizzaallnaturalfood',
  mapsDirectionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=6.345478,-75.5109669',
  googleRating: 5.0,
  googleReviewCount: 1,
  googleReviewer: 'Yosedaval Córdoba',
  deliveryNote: 'Domicilio por WhatsApp. Confirma cobertura y costo al escribirnos.',
  paymentNote: 'Efectivo, Nequi, Daviplata, transferencia y tarjetas.',
  hours: [
    {
      label: 'Lunes a jueves',
      days: [1, 2, 3, 4],
      open: 16,
      close: 22,
      text: '4:00 p.m. – 10:00 p.m.',
      shortClose: '10:00 p.m.',
    },
    {
      label: 'Viernes a domingo',
      days: [5, 6, 0],
      open: 16,
      close: 24,
      text: '4:00 p.m. – 12:00 a.m.',
      shortClose: '12:00 a.m.',
    },
  ],
} as const

export type PizzaLineId = 'tradicionales' | 'casa'
export type SizeId = 'personal' | 'mediana' | 'familiar'

export interface PizzaFlavor {
  id: string
  name: string
  ingredients: string
  badge?: string
}

export interface PizzaLine {
  id: PizzaLineId
  name: string
  script: string
  blurb: string
  fromPrice: number
  flavors: PizzaFlavor[]
}

export interface PizzaSize {
  id: SizeId
  name: string
  diameter: number
  portions: number
  price: Record<PizzaLineId, number>
  blurb: string
}

export const pizzaSizes: PizzaSize[] = [
  {
    id: 'personal',
    name: 'Personal',
    diameter: 22,
    portions: 4,
    price: { tradicionales: 27000, casa: 30500 },
    blurb: 'Para uno. Un solo sabor.',
  },
  {
    id: 'mediana',
    name: 'Mediana',
    diameter: 30,
    portions: 6,
    price: { tradicionales: 47000, casa: 49500 },
    blurb: 'Para compartir. Hasta 2 sabores.',
  },
  {
    id: 'familiar',
    name: 'Familiar',
    diameter: 35,
    portions: 8,
    price: { tradicionales: 60000, casa: 63500 },
    blurb: 'La de la mesa grande. Hasta 2 sabores.',
  },
]

export const pizzaLines: PizzaLine[] = [
  {
    id: 'tradicionales',
    name: 'Tradicionales',
    script: 'Las de siempre',
    blurb: 'Los clásicos que nunca fallan, con base de tomate y queso mozzarella.',
    fromPrice: 27000,
    flavors: [
      {
        id: 'jamon-queso',
        name: 'Jamón y queso',
        ingredients: 'Base de tomate, jamón y queso mozzarella.',
      },
      {
        id: 'hawaiana',
        name: 'Hawaiana',
        ingredients: 'Base de tomate, jamón, queso mozzarella y piña.',
      },
      {
        id: 'pepperoni',
        name: 'Pepperoni',
        ingredients: 'Base de tomate, pepperoni y queso mozzarella.',
      },
      {
        id: 'salami',
        name: 'Salami',
        ingredients: 'Base de tomate, salami y queso mozzarella.',
      },
      {
        id: 'napolitana',
        name: 'Napolitana',
        ingredients: 'Base de tomate, queso mozzarella, tomate y albahaca.',
      },
      {
        id: 'pollo-champinones',
        name: 'Pollo champiñones',
        ingredients: 'Base de tomate, pollo, champiñones y queso mozzarella.',
      },
      {
        id: 'ranchera',
        name: 'Ranchera',
        ingredients: 'Base de tomate, queso mozzarella, jamón, tocineta y maicitos.',
      },
      {
        id: 'maiz-tocineta',
        name: 'Maíz tocineta',
        ingredients: 'Base de tomate, queso mozzarella, maicitos y tocineta.',
      },
      {
        id: 'vegetariana',
        name: 'Vegetariana',
        ingredients:
          'Base de tomate, queso mozzarella, cebolla, tomate, champiñones, pimentón y maíz dulce.',
      },
    ],
  },
  {
    id: 'casa',
    name: 'De la Casa',
    script: 'Nuestras favoritas',
    blurb: 'Recetas de la casa, con más capas de sabor y ese toque que no encuentras en otra parte.',
    fromPrice: 30500,
    flavors: [
      {
        id: 'georgia',
        name: 'Georgia',
        ingredients:
          'Base de tomate, pollo a la BBQ, queso mozzarella, tocineta caramelizada, tomate cherry, albahaca, queso parmesano, puntos de queso crema y reducción de vinagre balsámico.',
      },
      {
        id: 'artemisa',
        name: 'Artemisa',
        ingredients:
          'Base de pesto, jamón, queso mozzarella, tocineta, cebolla ahumada, queso stracciatella, albahaca fresca y reducción de vinagre balsámico.',
      },
      {
        id: 'cinco-carnes',
        name: '5 Carnes',
        ingredients:
          'Base de tomate, queso mozzarella, jamón, pepperoni, salami, cabano y tocineta.',
        badge: 'La más pedida',
      },
      {
        id: 'cinco-quesos',
        name: '5 Quesos',
        ingredients:
          'Base de tomate, queso philadelphia, queso azul, queso parmesano, queso búfala y queso mozzarella.',
      },
      {
        id: 'mexicana',
        name: 'Mexicana',
        ingredients:
          'Base de tomate, queso mozzarella, chicharrón, aguacate, pimentón, maíz dulce, jalapeño picante y tomate.',
      },
      {
        id: 'de-la-casa',
        name: 'De la Casa',
        ingredients:
          'Base de tomate, queso mozzarella, pepperoni, cabano, salami, albahaca, vinagre balsámico, pimentón y maíz dulce.',
        badge: 'La de la casa',
      },
      {
        id: 'la-paisa',
        name: 'La Paisa',
        ingredients:
          'Base de tomate, queso mozzarella, maduritos, chicharrón, tocineta, maicitos y aguacate.',
      },
      {
        id: 'la-cremosa',
        name: 'La Cremosa',
        ingredients:
          'Base de tomate, queso mozzarella, durazno, queso crema y tomate cherry.',
      },
    ],
  },
]

export type CategoryFilter = 'todo' | 'pizzas' | 'casa' | 'calzones' | 'lasanas' | 'picar' | 'bebidas'
export type CatalogCategory = Exclude<CategoryFilter, 'todo'>

export const categories: { id: CategoryFilter; label: string }[] = [
  { id: 'todo', label: 'Todo' },
  { id: 'pizzas', label: 'Tradicionales' },
  { id: 'casa', label: 'De la Casa' },
  { id: 'calzones', label: 'Calzones' },
  { id: 'lasanas', label: 'Lasañas' },
  { id: 'picar', label: 'Para picar' },
  { id: 'bebidas', label: 'Bebidas' },
]

export interface PriceOption {
  label: string
  value: number
}

export interface CatalogItem {
  id: string
  category: CatalogCategory
  categoryLabel: string
  name: string
  description?: string
  kind: 'pizza' | 'simple' | 'drink'
  lineId?: PizzaLineId
  price?: number
  priceNote?: string
  variants?: string[]
  variantLabel?: string
  priceOptions?: PriceOption[]
  badge?: string
}

const pizzaItems: CatalogItem[] = pizzaLines.flatMap((line) =>
  line.flavors.map((flavor) => ({
    id: `${line.id}-${flavor.id}`,
    category: line.id === 'tradicionales' ? ('pizzas' as const) : ('casa' as const),
    categoryLabel: line.id === 'tradicionales' ? 'Pizza tradicional' : 'Pizza de la casa',
    name: flavor.name,
    description: flavor.ingredients,
    kind: 'pizza' as const,
    lineId: line.id,
    badge: flavor.badge,
  })),
)

const simpleItems: CatalogItem[] = [
  {
    id: 'calzone-veneciano',
    category: 'calzones',
    categoryLabel: 'Calzone',
    name: 'Veneciano',
    description:
      'Base pomodoro, queso mozzarella, champiñones, pepperoni, pollo, tomate San Marzano y albahaca.',
    kind: 'simple',
    price: 23000,
  },
  {
    id: 'calzone-bolonesa',
    category: 'calzones',
    categoryLabel: 'Calzone',
    name: 'Boloñesa',
    description:
      'Base pomodoro, queso mozzarella, carne boloñesa, albahaca y tomate San Marzano.',
    kind: 'simple',
    price: 23000,
  },
  {
    id: 'calzone-mixto',
    category: 'calzones',
    categoryLabel: 'Calzone',
    name: 'Mixto',
    description:
      'Base pomodoro, queso mozzarella, carne boloñesa, pollo, albahaca y tomate San Marzano.',
    kind: 'simple',
    price: 23000,
  },
  {
    id: 'calzone-mediterraneo',
    category: 'calzones',
    categoryLabel: 'Calzone',
    name: 'Mediterráneo',
    description:
      'Base pomodoro, queso mozzarella, queso parmesano, pimentón, champiñones, albahaca y tomate San Marzano.',
    kind: 'simple',
    price: 23000,
  },
  {
    id: 'lasana-mixta',
    category: 'lasanas',
    categoryLabel: 'Lasaña',
    name: 'Mixta',
    description:
      'Salsa de la casa, carne boloñesa, pollo, queso mozzarella y queso parmesano.',
    kind: 'simple',
    price: 23000,
  },
  {
    id: 'lasana-carne-pollo',
    category: 'lasanas',
    categoryLabel: 'Lasaña',
    name: 'de Carne o Pollo',
    description:
      'Salsa de la casa, carne boloñesa o pollo, queso mozzarella y queso parmesano.',
    kind: 'simple',
    price: 23000,
  },
  {
    id: 'lasana-pollo-champinones',
    category: 'lasanas',
    categoryLabel: 'Lasaña',
    name: 'de Pollo y Champiñones',
    description:
      'Salsa de la casa, champiñones, pollo, queso mozzarella y queso parmesano.',
    kind: 'simple',
    price: 23000,
  },
  {
    id: 'maicitos-gratinados',
    category: 'picar',
    categoryLabel: 'Para picar',
    name: 'Maicitos gratinados',
    description:
      'Combinación de salsas de la casa, maicitos dulces, pollo, tocineta ahumada, queso mozzarella y queso parmesano.',
    kind: 'simple',
    price: 23000,
  },
]

const drinkItems: CatalogItem[] = [
  {
    id: 'gaseosas',
    category: 'bebidas',
    categoryLabel: 'Gaseosa',
    name: 'Gaseosa',
    description: 'Elige tu marca favorita.',
    kind: 'drink',
    variantLabel: 'Marca',
    variants: ['Coca-Cola', 'Premio', 'Sprite', 'Cuatro', 'Soda'],
    priceOptions: [{ label: 'Precio único', value: 6000 }],
  },
  {
    id: 'cervezas',
    category: 'bebidas',
    categoryLabel: 'Cerveza',
    name: 'Cerveza',
    description: 'Nacionales bien frías.',
    kind: 'drink',
    variantLabel: 'Marca',
    variants: ['Aguila', 'Aguila Light', 'Poker', 'Pilsen', 'Corona'],
    priceOptions: [{ label: 'Precio único', value: 6500 }],
  },
  {
    id: 'club-colombia',
    category: 'bebidas',
    categoryLabel: 'Cerveza',
    name: 'Club Colombia',
    description: 'Roja, dorada o negra.',
    kind: 'drink',
    variantLabel: 'Variedad',
    variants: ['Roja', 'Dorada', 'Negra'],
    priceOptions: [{ label: 'Precio único', value: 7500 }],
  },
  {
    id: 'tres-cordilleras',
    category: 'bebidas',
    categoryLabel: 'Cerveza artesanal',
    name: 'Tres Cordilleras',
    description: 'Mulata, mestiza, mona o rosa.',
    kind: 'drink',
    priceNote: 'Precio por confirmar',
    variants: ['Mulata', 'Mestiza', 'Mona', 'Rosa'],
  },
  {
    id: 'sodas-casa',
    category: 'bebidas',
    categoryLabel: 'Soda de la casa',
    name: 'Soda de la casa',
    description: 'Refrescante, con sabor de la casa.',
    kind: 'drink',
    variantLabel: 'Sabor',
    variants: ['Maracuyá', 'Mango Biche', 'Lychee', 'Cereza', 'Fresa', 'Sandía'],
    priceOptions: [{ label: 'Precio único', value: 9000 }],
  },
  {
    id: 'limonadas',
    category: 'bebidas',
    categoryLabel: 'Limonada',
    name: 'Limonada',
    description: 'Elige tu versión favorita.',
    kind: 'drink',
    variantLabel: 'Sabor',
    variants: ['Coco', 'Cereza', 'Hierbabuena', 'Natural', 'Verano (con vino tinto)', 'Piña colada'],
    priceOptions: [{ label: 'Precio único', value: 9000 }],
  },
  {
    id: 'jugos-naturales',
    category: 'bebidas',
    categoryLabel: 'Jugo natural',
    name: 'Jugo natural',
    description: 'Con agua o con leche.',
    kind: 'drink',
    variantLabel: 'Sabor',
    variants: ['Mango', 'Mora', 'Maracuyá', 'Lulo', 'Fresa', 'Guanábana', 'Mandarina'],
    priceOptions: [
      { label: 'Con agua', value: 6500 },
      { label: 'Con leche', value: 7500 },
    ],
  },
  {
    id: 'licores',
    category: 'bebidas',
    categoryLabel: 'Licor',
    name: 'Licores',
    description: 'Mojito, margarita o copa de vino.',
    kind: 'drink',
    priceNote: 'Precio por confirmar',
    variants: ['Mojito', 'Margarita', 'Copa de vino tinto, blanco o rosado'],
  },
  {
    id: 'bebidas-calientes',
    category: 'bebidas',
    categoryLabel: 'Bebida caliente',
    name: 'Bebidas calientes',
    description: 'Para cerrar o empezar la mesa.',
    kind: 'drink',
    priceNote: 'Precio por confirmar',
    variants: [
      'Milo frío o caliente',
      'Café frío o caliente',
      'Aromática',
      'Infusiones de frutos amarillos o rojos',
      'Infusiones en soda',
      'Café exprés',
    ],
  },
]

export const catalogItems: CatalogItem[] = [...pizzaItems, ...simpleItems, ...drinkItems]

export const originalMenuPages = [
  {
    src: assetUrl('images/menu-pizzas.webp'),
    width: 1000,
    height: 1257,
    title: 'Pizzas',
    alt: 'Página original de la carta de All Natural con las pizzas tradicionales y sus tamaños.',
  },
  {
    src: assetUrl('images/menu-de-la-casa.webp'),
    width: 738,
    height: 906,
    title: 'De la Casa',
    alt: 'Página original de la carta de All Natural con las pizzas De la Casa y los bordes rellenos.',
  },
  {
    src: assetUrl('images/menu-calzones.webp'),
    width: 1000,
    height: 1277,
    title: 'Calzones y lasañas',
    alt: 'Página original de la carta de All Natural con calzones, lasañas y maicitos gratinados.',
  },
  {
    src: assetUrl('images/menu-bebidas.webp'),
    width: 1000,
    height: 1251,
    title: 'Bebidas',
    alt: 'Página original de la carta de All Natural con gaseosas, cervezas, sodas, limonadas, jugos y bebidas calientes.',
  },
] as const

export function formatCOP(value: number): string {
  return `$${new Intl.NumberFormat('es-CO', { maximumFractionDigits: 0 }).format(value)}`
}
