import type { ProductItem } from '../utils/storeLogic';

export const IMAGES = {
  storeInterior: '/src/assets/images/store_interior_vrac_1796686652113.jpg',
  biologique: '/src/assets/images/organic_harvest_bio_1796686651966.jpg',
  consigne: '/src/assets/images/reusable_jars_consigne_1796686653857.jpg',
  mascara: '/src/assets/images/vegan_bamboo_cosmetics_1796686653772.jpg',
  blackTea: '/src/assets/images/black_tea_loose_leaf_1796686654337.jpg',
  cashews: '/src/assets/images/roasted_cashews_garlic_1796686656678.jpg',
} as const;

export const PRODUCTS: ProductItem[] = [
  {
    id: 'mascara-waterproof-no-drama',
    name: 'No Drama Waterproof Mascara',
    category: 'Makeup',
    department: 'Non-Food',
    badges: ['VEGAN'],
    priceLabel: '€24.90',
    priceNumeric: 24.9,
    unitLabel: 'Refillable bamboo tube (9 ml)',
    origin: 'France',
    producer: 'Zao Make-Up',
    description:
      '100% natural formula enriched with organic avocado oil and carnauba wax for defined, smudge-free lashes all day — zero compromises and zero disposable plastic.',
    zeroWasteTip:
      'Keep your varnished bamboo tube: only the inner cartridge gets swapped out at our Cronenbourg counter.',
    image: IMAGES.mascara,
    featured: true,
  },
  {
    id: 'the-noir-rock-your-brain',
    name: 'Black Tea – Rock Your Brain',
    category: 'Coffee, Tea & Co.',
    department: 'Food',
    badges: ['ORGANIC', 'VEGAN'],
    priceLabel: '€5.40',
    priceNumeric: 5.4,
    unitLabel: 'Per 100 g in bulk',
    origin: 'Fair Trade & blended in Alsace',
    producer: 'Les Jardins de Gaïa',
    description:
      'A bold organic Assam black tea elevated with roasted cacao nibs and blue cornflower petals. Bright, aromatic, and energizing from the very first steep.',
    zeroWasteTip:
      'Bring your own airtight tin or glass jar — we weigh the tare at checkout so you only pay for the tea.',
    image: IMAGES.blackTea,
    featured: true,
  },
  {
    id: 'noix-de-cajou-ail-noir',
    name: 'Black Garlic Roasted Cashews',
    category: 'Dried Fruits & Snacks',
    department: 'Food',
    badges: ['ORGANIC', 'VEGAN'],
    priceLabel: '€4.20',
    priceNumeric: 4.2,
    unitLabel: 'Per 100 g in bulk',
    origin: 'Drôme, France',
    producer: 'Artisan Nut Roastery',
    description:
      'Fair-trade cashews slowly dry-roasted and coated with caramelized Drôme black garlic for deep balsamic and savory umami notes.',
    zeroWasteTip:
      'Scoop the exact portion you need into our compostable kraft bags or your favorite snack jar.',
    image: IMAGES.cashews,
    featured: true,
  },
  {
    id: 'hopfield',
    name: 'Hopfield',
    category: 'Drinks',
    department: 'Food',
    badges: ['ORGANIC', 'LOCAL', 'VEGAN', 'DEPOSIT'],
    priceLabel: '€3.90',
    priceNumeric: 3.9,
    unitLabel: '33 cl bottle (+€0.30 deposit)',
    origin: 'Strasbourg — 4 km',
    producer: 'Brasserie Perle & Alsace Hops',
    description:
      'Small-batch hopped craft beverage brewed right in Strasbourg with freshly harvested organic Alsatian hops. Crisp citrus aromatics and a dry, refreshing finish.',
    zeroWasteTip:
      '100% returnable glass bottle: bring it back rinsed to BeeVrac so it re-enters our local wash-and-refill loop.',
    artworkVariant: 'hopfield',
    featured: true,
  },
  {
    id: 'granola-choco-boost',
    name: 'Choco Boost Granola',
    category: 'Breakfast',
    department: 'Food',
    badges: ['ORGANIC', 'VEGAN'],
    priceLabel: '€2.95',
    priceNumeric: 2.95,
    unitLabel: 'Per 100 g in bulk',
    origin: 'Bas-Rhin — 18 km',
    producer: 'Alsace Grain Workshop',
    description:
      'Whole rolled oats toasted with pure maple syrup, fair-trade 70% dark chocolate chunks, pumpkin seeds, and crushed roasted hazelnuts.',
    zeroWasteTip:
      'Fill a large clip-top jar straight from our gravity dispenser to keep every cluster crisp for weeks.',
    artworkVariant: 'granola',
    featured: true,
  },
  {
    id: 'jus-de-pomme-coing',
    name: 'Apple & Quince Orchard Juice',
    category: 'Drinks',
    department: 'Food',
    badges: ['ORGANIC', 'LOCAL', 'VEGAN', 'DEPOSIT'],
    priceLabel: '€4.50',
    priceNumeric: 4.5,
    unitLabel: '1 L returnable deposit bottle',
    origin: 'Woerth — 42 km',
    producer: 'Northern Alsace Organic Orchards',
    description:
      'Cold-pressed pure juice from untreated heritage Alsatian high-stem orchards. A vibrant balance between sweet heirloom apples and fragrant tart quince.',
    zeroWasteTip:
      'Your €0.50 bottle deposit is credited back as soon as you return the clean bottle in store.',
    artworkVariant: 'jus',
    featured: true,
  },
  {
    id: 'savon-romarin-avoine',
    name: 'Rosemary & Oat Cold-Process Soap',
    category: 'Cosmetics & Home',
    department: 'Non-Food',
    badges: ['ORGANIC', 'LOCAL', 'VEGAN'],
    priceLabel: '€6.80',
    priceNumeric: 6.8,
    unitLabel: '100 g package-free bar',
    origin: 'Duntzenheim — 24 km',
    producer: 'Kochersberg Soapworks',
    description:
      '8% superfatted artisan bar crafted with organic Alsatian sunflower oil, soothing colloidal oat flour, and fresh rosemary essential oil.',
    zeroWasteTip:
      'Sold completely naked by the bar — tuck it into an organic cotton pouch or reusable soap tin.',
    artworkVariant: 'savon',
    featured: false,
  },
  {
    id: 'lentilles-vertes-alsace',
    name: 'Kochersberg Green Lentils',
    category: 'Savory Pantry',
    department: 'Food',
    badges: ['ORGANIC', 'LOCAL', 'VEGAN'],
    priceLabel: '€1.35',
    priceNumeric: 1.35,
    unitLabel: 'Per 250 g in bulk',
    origin: 'Duntzenheim — 22 km',
    producer: 'Ferme de la Plaine',
    description:
      'Rain-fed organic green lentils grown in the rolling hills of Kochersberg. They hold their firm shape beautifully when cooked with a delicate nutty flavor.',
    zeroWasteTip:
      'Measure roughly 70 g per person at the dispenser to eliminate pantry leftovers and food waste.',
    artworkVariant: 'lentilles',
    featured: false,
  },
  {
    id: 'cafe-grain-ethiopie',
    name: 'Moka Sidamo Whole Bean Coffee',
    category: 'Coffee, Tea & Co.',
    department: 'Food',
    badges: ['ORGANIC', 'VEGAN'],
    priceLabel: '€3.60',
    priceNumeric: 3.6,
    unitLabel: 'Per 100 g in bulk',
    origin: 'Roasted in Strasbourg — 5 km',
    producer: 'Strasbourg Craft Roasters',
    description:
      'High-altitude Ethiopian fair-trade Arabica slow-roasted weekly in Strasbourg. Expressive floral notes of jasmine, bergamot, and dark berry.',
    zeroWasteTip:
      'Need ground coffee? Use our counter grinder to match your espresso, moka pot, or pour-over brew.',
    artworkVariant: 'cafe',
    featured: false,
  },
  {
    id: 'chocolat-noir-74-vrac',
    name: '74% Peru Dark Chocolate Drops',
    category: 'Breakfast',
    department: 'Food',
    badges: ['ORGANIC', 'VEGAN'],
    priceLabel: '€3.95',
    priceNumeric: 3.95,
    unitLabel: 'Per 100 g in bulk',
    origin: 'Fair Trade Peru',
    producer: 'Committed Chocolatiers',
    description:
      'Pure cocoa-butter melting drops harvested from smallholder agroforestry plots. Ideal for baking, hot chocolate, or an afternoon espresso pairing.',
    zeroWasteTip:
      'Store in an opaque tin or shaded cupboard jar to keep the cocoa butter glossy and crisp.',
    artworkVariant: 'chocolat',
    featured: false,
  },
];

export interface LocalTown {
  id: string;
  name: string;
  distanceKm: number;
  x: number;
  y: number;
  producer: string;
  specialties: string;
  arrowPath: string;
}

export const ALSACE_TOWNS: LocalTown[] = [
  {
    id: 'sarralbe',
    name: 'Sarralbe',
    distanceKm: 64,
    x: 108,
    y: 72,
    producer: 'Saulnois Organic Oil Mill & Seeds',
    specialties: 'Cold-pressed rapeseed and camelina oils, plus toasted seeds in returnable steel drums.',
    arrowPath: 'M 118 86 Q 112 135 152 162',
  },
  {
    id: 'woerth',
    name: 'Woerth',
    distanceKm: 42,
    x: 224,
    y: 78,
    producer: 'Northern Alsace Organic Orchards',
    specialties: 'Apple-quince juice, unfiltered raw cider vinegar, and orchard compotes in deposit glass.',
    arrowPath: 'M 225 92 Q 238 140 202 174',
  },
  {
    id: 'duntzenheim',
    name: 'Duntzenheim',
    distanceKm: 22,
    x: 138,
    y: 162,
    producer: 'Kochersberg Farm & Soapworks',
    specialties: 'Green lentils, stone-milled heirloom flours, and cold-process botanical soaps.',
    arrowPath: 'M 134 176 Q 155 190 176 196',
  },
  {
    id: 'saales',
    name: 'Saales',
    distanceKm: 54,
    x: 108,
    y: 274,
    producer: 'Vosges Apiary & Herbal Infusions',
    specialties: 'Mountain herbal teas, dried culinary botanicals, and small-batch floral syrups.',
    arrowPath: 'M 114 256 Q 124 222 164 218',
  },
  {
    id: 'colmar',
    name: 'Colmar',
    distanceKm: 68,
    x: 146,
    y: 332,
    producer: 'Alsace Vineyards & Artisan Pasta',
    specialties: 'Ancient-grain bulk pasta, organic grape juices, and traditional Alsatian condiments.',
    arrowPath: 'M 158 318 Q 186 286 192 238',
  },
];

export interface PartnerDirectoryEntry {
  id: string;
  name: string;
  monogram: string;
  accentBg: string;
  accentText: string;
  categories: string;
  location: string;
  distance: string;
  description: string;
}

export const PARTNER_DIRECTORY: PartnerDirectoryEntry[] = [
  {
    id: 'actibio',
    name: 'ACTIBIO',
    monogram: 'AB',
    accentBg: '#2E7D32',
    accentText: '#FFFFFF',
    categories: 'Groceries, Grains & Legumes, Baking Essentials',
    location: 'Regional Organic Network',
    distance: 'Short Chain',
    description: 'Certified organic bulk staples sourced directly from committed French farming cooperatives.',
  },
  {
    id: 'aventure-bio',
    name: 'AVENTURE BIO',
    monogram: 'AV',
    accentBg: '#FAF7F4',
    accentText: '#2E7D32',
    categories: 'Grains & Legumes, Baking Essentials, Skincare, Intimate Care, Soaps & Shampoos',
    location: 'France',
    distance: 'Eco-Logistics',
    description: 'Independent organic collective connecting artisan food makers and clean-beauty workshops.',
  },
  {
    id: 'beendi',
    name: 'BEENDI',
    monogram: 'B',
    accentBg: '#E1007A',
    accentText: '#FFFFFF',
    categories: 'Grains & Legumes, Ready-to-Cook Blends',
    location: 'Provence, France',
    distance: '100% Plant-Based',
    description: 'Creative, spice-infused organic legume and grain mixes designed for quick zero-waste meals.',
  },
  {
    id: 'savonnerie-kochersberg',
    name: 'KOCHERSBERG SOAPWORKS',
    monogram: 'KS',
    accentBg: '#FED6A2',
    accentText: '#262322',
    categories: 'Cold-Process Soaps, Solid Shampoos, Home Care',
    location: 'Duntzenheim, Alsace',
    distance: '22 km',
    description: 'Hand-cut, package-free botanical soaps formulated with organic Alsatian sunflower oil.',
  },
  {
    id: 'vergers-woerth',
    name: 'WOERTH ORGANIC ORCHARDS',
    monogram: 'WO',
    accentBg: '#F6A01A',
    accentText: '#262322',
    categories: 'Drinks, Returnable Deposit Juices, Seasonal Fruit',
    location: 'Woerth, Alsace',
    distance: '42 km',
    description: 'Heritage high-stem orchards pressing cold apple-quince juice into 100% returnable glass.',
  },
  {
    id: 'brasserie-perle',
    name: 'BRASSERIE PERLE',
    monogram: 'BP',
    accentBg: '#262322',
    accentText: '#FED6A2',
    categories: 'Craft Drinks, Returnable Deposit Bottles',
    location: 'Strasbourg, Alsace',
    distance: '4 km',
    description: 'Independent Strasbourg brewery crafting organic hopped beverages with Alsatian hops.',
  },
  {
    id: 'jardins-de-gaia',
    name: 'LES JARDINS DE GAÏA',
    monogram: 'JG',
    accentBg: '#3A5A40',
    accentText: '#FAF7F4',
    categories: 'Coffee, Tea & Co., Fair Trade Infusions',
    location: 'Wittisheim, Alsace',
    distance: '46 km',
    description: 'Alsatian pioneer of organic, biodynamic, and fair-trade loose-leaf teas blended locally.',
  },
  {
    id: 'ferme-plaine',
    name: 'FERME DE LA PLAINE',
    monogram: 'FP',
    accentBg: '#8C6D46',
    accentText: '#FAF7F4',
    categories: 'Grains & Legumes, Stone-Milled Flours, Weekly Produce',
    location: 'Duntzenheim, Alsace',
    distance: '22 km',
    description: 'Family-run regenerative farm supplying our green lentils, spelt flour, and weekly baskets.',
  },
];

export const PARTNERS_MARQUEE = [
  { name: 'Montagne Verte Gardens', town: 'Strasbourg · 3 km' },
  { name: 'Moulin Herzog', town: 'Illhaeusern · 52 km' },
  { name: 'Kochersberg Soapworks', town: 'Duntzenheim · 22 km' },
  { name: 'Brasserie Perle', town: 'Strasbourg · 4 km' },
  { name: 'Woerth Organic Orchards', town: 'Woerth · 42 km' },
  { name: 'Vosges Herbal Teas', town: 'Saales · 54 km' },
  { name: 'Les Jardins de Gaïa', town: 'Wittisheim · 46 km' },
  { name: 'Ferme de la Plaine', town: 'Duntzenheim · 22 km' },
];

export interface PillarItem {
  id: string;
  indexLabel: string;
  title: string;
  image: string;
  imageAlt: string;
  paragraphs: Array<{ parts: Array<{ text: string; strong?: boolean }> }>;
}

export const CORE_PILLARS: PillarItem[] = [
  {
    id: 'organic',
    indexLabel: '01',
    title: 'Organic',
    image: IMAGES.biologique,
    imageAlt: 'Fresh seasonal organic vegetables on burlap cloth',
    paragraphs: [
      {
        parts: [
          { text: 'Because our approach is holistic, we prioritize ' },
          { text: 'organic agriculture', strong: true },
          { text: ', staying true to our core values. Choosing organic means ' },
          { text: 'respecting living ecosystems', strong: true },
          { text: ', reducing pollution, and protecting our local soils.' },
        ],
      },
      {
        parts: [
          {
            text: 'It also means offering healthier everyday foods with preserved nutritional quality and zero synthetic chemical residues. At BeeVrac, quality food nourishes your health while protecting the earth that sustains us.',
          },
        ],
      },
    ],
  },
  {
    id: 'vegan',
    indexLabel: '02',
    title: 'Vegan / Veggie',
    image: IMAGES.mascara,
    imageAlt: 'Natural vegan and cruelty-free bamboo cosmetics',
    paragraphs: [
      {
        parts: [
          { text: 'Our convictions shine in every aisle: we carry ' },
          { text: 'no meat products whatsoever', strong: true },
          { text: '. Facing ethical and ecological challenges head-on, we champion delicious, indulgent, and varied ' },
          { text: 'plant-based alternatives', strong: true },
          { text: '.' },
        ],
      },
      {
        parts: [
          { text: 'Our standards extend to all cosmetics and household cleaners, every single one ' },
          { text: 'vegan and cruelty-free', strong: true },
          {
            text: '. Shopping at BeeVrac means choosing products that respect animal welfare and the environment without compromise.',
          },
        ],
      },
    ],
  },
  {
    id: 'deposit',
    indexLabel: '03',
    title: 'Deposit Jars',
    image: IMAGES.consigne,
    imageAlt: 'BeeVrac returnable glass deposit bottles and reusable jars',
    paragraphs: [
      {
        parts: [
          {
            text: 'Returnable glass deposits sit at the heart of our mission: reusing a container takes far less energy and fewer resources than manufacturing new packaging, even recyclable ones. Despite its logistical effort and modest margins, we champion it out of ',
          },
          { text: 'deep conviction', strong: true },
          {
            text: ' for responsible consumption. It is a concrete, everyday answer to cutting waste.',
          },
        ],
      },
      {
        parts: [
          {
            text: 'Bringing back your jars and bottles supports a circular model that puts the planet ahead of convenience.',
            strong: true,
          },
        ],
      },
    ],
  },
];

export const SMALL_BASKET_ITEMS = [
  { name: '1 butternut squash', meta: 'Organic, Farm' },
  { name: '400 g fresh baby spinach', meta: 'Organic, Farm' },
  { name: '500 g heritage potatoes', meta: 'Organic, Farm' },
  { name: '200 g lamb’s lettuce', meta: 'Organic, Farm' },
  { name: '600 g sandy-soil carrots', meta: 'Organic, Strasbourg' },
  { name: '600 g crisp heirloom apples', meta: 'Organic, Woerth' },
];

export const LARGE_BASKET_ITEMS = [
  { name: '1 large butternut squash', meta: 'Organic, Farm' },
  { name: '600 g fresh baby spinach', meta: 'Organic, Farm' },
  { name: '1 kg heritage potatoes', meta: 'Organic, Farm' },
  { name: '300 g lamb’s lettuce', meta: 'Organic, Farm' },
  { name: '1 kg sandy-soil carrots', meta: 'Organic, Strasbourg' },
  { name: '1 kg crisp heirloom apples', meta: 'Organic, Woerth' },
  { name: '1 bunch fresh winter leeks & herbs', meta: 'Organic, 12 km' },
];

export const NEWS_ARTICLES = [
  {
    id: 'laundry-workshop',
    date: 'Saturday, Dec 14 · 10:30 AM',
    tag: 'Zero-Waste Workshop',
    title: 'Make Your Own Marseille Soap & Baking Soda Liquid Laundry Detergent',
    excerpt:
      'Bring a clean 1 L bottle and leave with your own effective, skin-gentle, budget-friendly homemade laundry detergent.',
  },
  {
    id: 'winter-tasting',
    date: 'Friday, Dec 20 · 4:30 PM',
    tag: 'Local Tasting',
    title: 'Meet Woerth Organic Orchards & Warm Spiced Organic Apple Juice Tasting',
    excerpt:
      'Complimentary tasting of our returnable apple-quince juice, Drôme black garlic cashews, and festive bulk pantry arrivals.',
  },
  {
    id: 'deposit-milestone',
    date: 'Annual Impact Report',
    tag: 'Community Impact',
    title: 'Over 18,400 Glass Jars and Deposit Bottles Reused in Cronenbourg',
    excerpt:
      'Thanks to your commitment to reuse and local deposits, every single visit at the register prevents an average of 6 disposable plastic packages.',
  },
];
