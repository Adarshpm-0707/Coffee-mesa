import { images } from './images';

export const menuHeader = {
  eyebrow: 'SEASONAL MENU',
  title: 'Brewed to order, baked each dawn.',
  description:
    'Single-origin espressos, gentle hand-brewed filters, cold infusions, botanical teas, and laminated pastries crafted in Kannur.',
  breadcrumbs: [
    { label: 'Home', to: '/' },
    { label: 'Menu' },
  ],
  image: images.pageHeaders.menu,
  imageCaption: 'Morning Viennoiserie & Espresso Bar',
};

export const menuCategories = [
  'Espresso',
  'Brewed',
  'Cold',
  'Tea and Others',
  'Pastries',
];

export const menuFilterTags = ['All', 'Bestseller', 'Vegan', 'New'];

export const menuCategoryDetails = {
  Espresso: {
    eyebrow: '9-Bar Extraction',
    tastingNote:
      'Calibrated each morning around our seasonal Chikmagalur washed espresso — rich cacao depth balanced with natural Malabar botanicals.',
    brewNote: 'Oat & Almond milk +₹40 · Decaf available',
    image: images.menuCategories.Espresso,
  },
  Brewed: {
    eyebrow: 'Manual Filter Bar',
    tastingNote:
      'Single-estate micro-lots brewed to order via Hario V60, Chemex, Kalita Wave, and traditional South Indian brass filter.',
    brewNote: 'Served black or tableside · Single-origin lots',
    image: images.menuCategories.Brewed,
  },
  Cold: {
    eyebrow: 'Slow Cold Extractions',
    tastingNote:
      '18-hour cold steeps, crisp botanical espresso tonics, and layered cascara pours over clear hand-cut ice.',
    brewNote: 'Steeped daily in Kannur · Naturally low acidity',
    image: images.menuCategories.Cold,
  },
  'Tea and Others': {
    eyebrow: 'Leaves & Botanicals',
    tastingNote:
      'High-elevation Nilgiri silver tips, ceremonial first-harvest matcha whisked to order, spiced chai, and estate Idukki cacao.',
    brewNote: 'Dairy-free & caffeine-free infusions available',
    image: images.menuCategories['Tea and Others'],
  },
  Pastries: {
    eyebrow: 'Morning Viennoiserie',
    tastingNote:
      '48-hour cold-fermented sourdough lamination, cultured butter, stone-milled flours, and fresh Kerala spice glazes baked each dawn.',
    brewNote: 'Baked fresh at 7:00 AM daily',
    image: images.menuCategories.Pastries,
  },
};

export const menuItems = [
  // Espresso (6 items)
  {
    id: 'double-espresso',
    category: 'Espresso',
    name: 'Single-Origin Double Espresso',
    description:
      'Pulled at 9 bars from our current Chikmagalur washed harvest. Notes of dark cacao, roasted hazelnut, and tamarind finish.',
    price: 190,
    tags: ['Vegan'],
    featured: false,
  },
  {
    id: 'palmyra-jaggery-cortado',
    category: 'Espresso',
    name: 'Palmyra Jaggery Cortado',
    description:
      'Double ristretto balanced with equal parts textured whole milk and slow-reduced Tirunelveli palmyra jaggery syrup.',
    price: 250,
    tags: ['Bestseller'],
    featured: true,
    image: images.signature.jaggeryCortado,
  },
  {
    id: 'green-cardamom-flat-white',
    category: 'Espresso',
    name: 'Green Cardamom Flat White',
    description:
      'Silky steamed milk infused gently with crushed Idukki green cardamom pods over a bright double espresso.',
    price: 260,
    tags: ['Bestseller'],
    featured: true,
    image: images.signature.cardamomFlatWhite,
  },
  {
    id: 'cappuccino-classico',
    category: 'Espresso',
    name: 'Mesa Cappuccino',
    description:
      'Classic 170ml porcelain pour with crisp espresso sweetness and dense microfoam.',
    price: 230,
    tags: [],
    featured: false,
  },
  {
    id: 'macchiato-honey',
    category: 'Espresso',
    name: 'Wildflower Macchiato',
    description:
      'Double espresso marked with warm oat foam and a drop of raw Nilgiri forest honey.',
    price: 220,
    tags: [],
    featured: false,
  },
  {
    id: 'dark-ganache-mocha',
    category: 'Espresso',
    name: 'Idukki 70% Dark Mocha',
    description:
      'Single-estate Idukki dark chocolate melted into fresh espresso and velvet milk.',
    price: 280,
    tags: ['New'],
    featured: false,
  },

  // Brewed (6 items)
  {
    id: 'v60-wayanad-washed',
    category: 'Brewed',
    name: 'Hario V60 — Wayanad Washed',
    description:
      'Clean, tea-like pour-over showcasing jasmine blossom, sweet lime, and cane sugar clarity.',
    price: 260,
    tags: ['Vegan', 'Bestseller'],
    featured: false,
  },
  {
    id: 'chemex-ratnagiri-natural',
    category: 'Brewed',
    name: 'Chemex — Ratnagiri Estate Natural',
    description:
      'Paper-filtered for crystalline body with aromatics of ripe jackfruit, dried fig, and plum.',
    price: 310,
    tags: ['Vegan', 'New'],
    featured: false,
  },
  {
    id: 'kalita-wave-coorg-honey',
    category: 'Brewed',
    name: 'Kalita Wave — Coorg Red Honey',
    description:
      'Flat-bed extraction highlighting toasted almond sweetness, red plum, and soft milk chocolate.',
    price: 270,
    tags: ['Vegan'],
    featured: false,
  },
  {
    id: 'aeropress-balmaadi',
    category: 'Brewed',
    name: 'Inverted AeroPress — Nilgiris',
    description:
      'Rich, rounded immersion brew featuring baked apple, warm spice, and brown butter notes.',
    price: 260,
    tags: ['Vegan'],
    featured: false,
  },
  {
    id: 'malabar-brass-filter',
    category: 'Brewed',
    name: 'Slow Brass Filter Kaapi',
    description:
      'Our homage to South Indian filter coffee: single-estate peaberry steeped in brass and finished with frothed farm milk.',
    price: 210,
    tags: ['Bestseller'],
    featured: false,
  },
  {
    id: 'french-press-table-carafe',
    category: 'Brewed',
    name: 'French Press Table Carafe (For Two)',
    description:
      'Full-bodied immersion carafe brewed tableside with medium-dark roasted Chikmagalur Selection 9.',
    price: 420,
    tags: ['Vegan'],
    featured: false,
  },

  // Cold (6 items)
  {
    id: 'espresso-tonic',
    category: 'Cold',
    name: 'Citrus Espresso Tonic',
    description:
      'Bright single-origin espresso layered gently over botanical Indian tonic water, clear ice, and torched orange peel.',
    price: 270,
    tags: ['Vegan', 'Bestseller'],
    featured: true,
    image: images.signature.espressoTonic,
  },
  {
    id: 'malabar-cold-brew',
    category: 'Cold',
    name: 'Malabar 18-Hour Cold Brew',
    description:
      'Coarse-ground Coorg beans steeped slowly in filtered cold water for cocoa richness and zero bitterness.',
    price: 250,
    tags: ['Vegan', 'Bestseller'],
    featured: true,
    image: images.signature.malabarColdBrew,
  },
  {
    id: 'iced-oat-latte',
    category: 'Cold',
    name: 'Iced Oat Milk Latte',
    description:
      'Double espresso poured cold over creamy house-steamed barista oat milk and hand-cut ice.',
    price: 280,
    tags: ['Vegan'],
    featured: false,
  },
  {
    id: 'nitro-cold-cascara',
    category: 'Cold',
    name: 'Cold Brew & Tamarind Cascara',
    description:
      'Silky cold brew layered with sun-dried coffee cherry reduction and a touch of smoky tamarind.',
    price: 290,
    tags: ['Vegan', 'New'],
    featured: false,
  },
  {
    id: 'vietnamese-condensed-iced',
    category: 'Cold',
    name: 'Mesa Slow-Drip Condensed Iced',
    description:
      'Dark-roast phin extraction dripped patiently over sweetened condensed milk and crushed ice.',
    price: 270,
    tags: [],
    featured: false,
  },
  {
    id: 'iced-shaken-espresso',
    category: 'Cold',
    name: 'Shaken Brown Sugar Espresso',
    description:
      'Hot espresso hard-shaken with muscovado syrup, cinnamon bark, and ice until velvety froth forms.',
    price: 280,
    tags: ['Vegan'],
    featured: false,
  },

  // Tea and Others (6 items)
  {
    id: 'nilgiri-first-flush',
    category: 'Tea and Others',
    name: 'Nilgiri First Flush White Tea',
    description:
      'Whole silver-tip tea leaves from Coonoor steeped at 78°C for delicate orchid and apricot notes.',
    price: 230,
    tags: ['Vegan'],
    featured: false,
  },
  {
    id: 'uji-ceremonial-matcha',
    category: 'Tea and Others',
    name: 'Ceremonial Matcha Latte',
    description:
      'Shade-grown first-harvest matcha whisked by chasen and poured over warm milk or barista oat milk.',
    price: 320,
    tags: ['Bestseller'],
    featured: false,
  },
  {
    id: 'spiced-malabar-chai',
    category: 'Tea and Others',
    name: 'Crushed Spice Malabar Chai',
    description:
      'Assam orthodox leaf simmered with fresh ginger, crushed black pepper, cardamom, and whole milk.',
    price: 210,
    tags: [],
    featured: false,
  },
  {
    id: 'hibiscus-ginger-cooler',
    category: 'Tea and Others',
    name: 'Hibiscus & Wild Ginger Fizz',
    description:
      'Cold-steeped crimson hibiscus flowers, fresh Kerala ginger juice, and sparkling mineral water.',
    price: 220,
    tags: ['Vegan', 'New'],
    featured: false,
  },
  {
    id: 'roasted-cacao-drinking',
    category: 'Tea and Others',
    name: 'Single-Estate Hot Cacao',
    description:
      'Stone-ground Idukki cacao nibs whisked into steamed milk with a pinch of sea salt.',
    price: 260,
    tags: [],
    featured: false,
  },
  {
    id: 'chamomile-lemongrass-tisane',
    category: 'Tea and Others',
    name: 'Chamomile & Lemongrass Tisane',
    description:
      'Caffeine-free evening infusion of dried chamomile blossoms, garden lemongrass, and raw honey.',
    price: 200,
    tags: ['Vegan'],
    featured: false,
  },

  // Pastries (6 items)
  {
    id: 'cultured-butter-croissant',
    category: 'Pastries',
    name: 'Cultured Butter Croissant',
    description:
      '48-hour cold-fermented sourdough laminated pastry with honeycomb crumb and crisp golden flake.',
    price: 210,
    tags: ['Bestseller'],
    featured: false,
  },
  {
    id: 'cardamom-morning-bun',
    category: 'Pastries',
    name: 'Caramelised Cardamom Knot',
    description:
      'Twisted brioche dough brushed with brown butter, crushed green cardamom, and raw cane sugar.',
    price: 230,
    tags: ['Bestseller'],
    featured: false,
  },
  {
    id: 'pain-au-chocolat-idukki',
    category: 'Pastries',
    name: 'Idukki Dark Pain au Chocolat',
    description:
      'Flaky laminated pastry folded around twin batons of 70% single-origin Kerala dark chocolate.',
    price: 250,
    tags: [],
    featured: false,
  },
  {
    id: 'almond-frangipane-tart',
    category: 'Pastries',
    name: 'Roasted Almond & Espresso Bostock',
    description:
      'Day-old brioche soaked in espresso syrup and baked beneath toasted almond frangipane.',
    price: 260,
    tags: ['New'],
    featured: false,
  },
  {
    id: 'olive-oil-citrus-cake',
    category: 'Pastries',
    name: 'Olive Oil & Gondhoraj Citrus Cake',
    description:
      'Tender plant-based loaf cake scented with aromatic lime zest and a light sugar glaze.',
    price: 220,
    tags: ['Vegan'],
    featured: false,
  },
  {
    id: 'burnt-basque-cheesecake',
    category: 'Pastries',
    name: 'Vanilla Bean Basque Cheesecake',
    description:
      'Caramelised crust giving way to a custardy warm centre infused with Madagascar vanilla.',
    price: 310,
    tags: [],
    featured: false,
  },
];

export const menuNote = {
  eyebrow: 'BARISTA & KITCHEN NOTES',
  title: 'Customisation & Allergens',
  description:
    'House-steamed barista oat and almond milk are available across all espresso and matcha beverages (+₹40). Swiss-water decaffeinated espresso is always dialed in on bar. Our pastry kitchen handles wheat gluten, cultured dairy, sesame, and tree nuts; please inform your barista of any dietary allergies before ordering.',
  highlights: [
    'Barista Oat Milk (+₹40)',
    'Almond Milk (+₹40)',
    'Swiss-Water Decaf',
    '48h Wild Fermentation',
  ],
  cta: { label: 'Reserve a Table', to: '/contact' },
};

