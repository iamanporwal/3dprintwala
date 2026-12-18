export type PrintTech = 'FDM' | 'SLA' | 'SLS';

export interface MaterialOption {
  id: string;
  name: string;
  tech: PrintTech;
  pricePerCm3: number; // INR per cm^3
  baseSetupFee: number;
  strength: number; // 1-100
  detail: number; // 1-100
  heatResist: number; // 1-100
  flex: number; // 1-100
  tagline: string;
  colors: { name: string; hex: string }[];
}

export interface ReadyProduct {
  id: string;
  name: string;
  category: 'Mechanical' | 'Desk & Decor' | 'Enclosures' | 'Custom Gifts';
  basePriceInr: number;
  leadDays: number;
  tech: PrintTech;
  defaultMaterial: string;
  dimensions: string;
  rating: number;
  ordersCount: string;
  badge?: string;
  description: string;
  presetGeometry: 'helical-gear' | 'voronoi-lamp' | 'drone-bracket' | 'enclosure';
  accentColor: string;
}

export type D2CCategory =
  | 'All'
  | 'Ambient Lamps'
  | 'Desk & Tech'
  | 'Planters & Home'
  | 'Personalized Gifts'
  | 'Collectibles';

export type D2CModelShape = 'spiral-lamp' | 'ribbed-planter' | 'desk-caddy' | 'crystal-dragon' | 'headphone-stand' | 'wave-vase' | 'moon-lamp' | 'name-sign';

export interface D2CProduct {
  id: string;
  slug: string;
  name: string;
  category: Exclude<D2CCategory, 'All'>;
  priceInr: number;
  mrpInr: number;
  rating: number;
  reviewsCount: number;
  badge?: string;
  badgeColor?: string;
  shipsIn: string;
  shortDesc: string;
  fullDesc: string;
  highlights: string[];
  sizes: { label: string; extraInr: number; dimensions: string }[];
  customizableText?: boolean;
  shape: D2CModelShape;
  gradientFrom: string;
  gradientTo: string;
}

export const D2C_COLORS = [
  { name: 'Sunset Coral', hex: '#FF5A1F' },
  { name: 'Warm Ivory', hex: '#F3EDE2' },
  { name: 'Matcha Sage', hex: '#4D9E7A' },
  { name: 'Royal Violet', hex: '#7C3AED' },
  { name: 'Midnight Matte', hex: '#1E222E' },
  { name: 'Sky Glacier', hex: '#0EA5E9' },
];

export const D2C_PRODUCTS: D2CProduct[] = [
  {
    id: 'd2c-spiral-lamp',
    slug: 'aurora-spiral-ambient-lamp',
    name: 'Aurora Spiral Ambient Lamp',
    category: 'Ambient Lamps',
    priceInr: 1299,
    mrpInr: 1699,
    rating: 4.9,
    reviewsCount: 184,
    badge: 'Bestseller',
    badgeColor: '#FF5A1F',
    shipsIn: 'Ships in 48 hrs',
    shortDesc: 'Warm diffused LED ripple shade that turns any bedside or desk into a cozy studio.',
    fullDesc:
      'Sculpted layer-by-layer from eco-friendly plant-based bio-polymer. Comes complete with a warm-white USB LED puck light and braided switch cable — zero wiring needed.',
    highlights: [
      'Includes warm-white USB LED bulb & inline switch',
      'Eco-safe plant-derived matte filament',
      'Soft 360° ripple shadow projection',
    ],
    sizes: [
      { label: 'Compact (16 cm)', extraInr: 0, dimensions: '13 × 13 × 16 cm' },
      { label: 'Studio Tall (24 cm)', extraInr: 450, dimensions: '17 × 17 × 24 cm' },
    ],
    shape: 'spiral-lamp',
    gradientFrom: '#FFF1EB',
    gradientTo: '#FFE0D3',
  },
  {
    id: 'd2c-wave-vase',
    slug: 'nordic-ripple-sculpted-vase',
    name: 'Nordic Ripple Sculpted Vase',
    category: 'Planters & Home',
    priceInr: 799,
    mrpInr: 1099,
    rating: 4.8,
    reviewsCount: 126,
    badge: 'Trending',
    badgeColor: '#6366F1',
    shipsIn: 'Ships in 48 hrs',
    shortDesc: 'Architectural matte wave vase for dried pampas, florals, or minimalist shelves.',
    fullDesc:
      'Inspired by Nordic ceramic curves with crisp tactile ribbing that catches natural daylight. Lightweight, shatterproof, and finished with a sealed base.',
    highlights: [
      'Shatterproof architectural matte finish',
      'Water-resistant inner liner option included',
      'Ideal for pampas grass, dried stems & centerpieces',
    ],
    sizes: [
      { label: 'Medium (18 cm)', extraInr: 0, dimensions: '11 × 11 × 18 cm' },
      { label: 'Statement (25 cm)', extraInr: 350, dimensions: '14 × 14 × 25 cm' },
    ],
    shape: 'wave-vase',
    gradientFrom: '#EEF2FF',
    gradientTo: '#E0E7FF',
  },
  {
    id: 'd2c-desk-caddy',
    slug: 'magdock-modular-desk-organizer',
    name: 'MagDock Modular Desk Organizer',
    category: 'Desk & Tech',
    priceInr: 649,
    mrpInr: 899,
    rating: 4.9,
    reviewsCount: 241,
    badge: 'Creator Favorite',
    badgeColor: '#10B981',
    shipsIn: 'Ships in 24 hrs',
    shortDesc: 'All-in-one phone stand, AirPods cradle, pen tray & SD card dock for clean setups.',
    fullDesc:
      'Declutter your workspace with dedicated slots for your smartphone (charging cable pass-through built in), stylus, sticky notes, and earbuds.',
    highlights: [
      'Built-in MagSafe / USB-C cable routing channel',
      'Anti-slip rubberized base pads included',
      'Optional custom name embossed on front lip',
    ],
    sizes: [
      { label: 'Standard Tray', extraInr: 0, dimensions: '19 × 11 × 8 cm' },
      { label: 'Pro Wide Tray', extraInr: 250, dimensions: '25 × 12 × 9 cm' },
    ],
    customizableText: true,
    shape: 'desk-caddy',
    gradientFrom: '#ECFDF5',
    gradientTo: '#D1FAE5',
  },
  {
    id: 'd2c-crystal-dragon',
    slug: 'articulated-crystal-desk-dragon',
    name: 'Articulated Crystal Desk Dragon',
    category: 'Collectibles',
    priceInr: 599,
    mrpInr: 849,
    rating: 5.0,
    reviewsCount: 312,
    badge: 'Viral Hit',
    badgeColor: '#EC4899',
    shipsIn: 'Ships in 24 hrs',
    shortDesc: 'Flexible 28-joint articulated fidget companion printed in dual-tone silky sheen.',
    fullDesc:
      'Every scale flexes smoothly in your hand! A mesmerizing tactile desk buddy and stress-reliever loved by gamers, kids, and collectors alike.',
    highlights: [
      '28 smooth articulated flex joints — zero assembly',
      'Silk-sheen finish that shimmers under desk lights',
      'Kid-safe non-toxic PLA bio-plastic',
    ],
    sizes: [
      { label: 'Pocket (30 cm)', extraInr: 0, dimensions: '30 cm length' },
      { label: 'Colossal (48 cm)', extraInr: 399, dimensions: '48 cm length' },
    ],
    shape: 'crystal-dragon',
    gradientFrom: '#FDF2F8',
    gradientTo: '#FCE7F3',
  },
  {
    id: 'd2c-personalized-nameplate',
    slug: 'custom-3d-led-name-lamp-gift',
    name: 'Custom 3D Name & Initials Desk Sign',
    category: 'Personalized Gifts',
    priceInr: 899,
    mrpInr: 1249,
    rating: 4.9,
    reviewsCount: 198,
    badge: 'Gift Pick',
    badgeColor: '#F59E0B',
    shipsIn: 'Ships in 48 hrs',
    shortDesc: 'Personalized dual-color 3D sculpted name plaque for birthdays, couples & workspaces.',
    fullDesc:
      'Type any name, gamer tag, or short quote — our studio custom-extrudes it in crisp raised 3D lettering mounted on a weighted studio plinth.',
    highlights: [
      'Custom made with your exact text (up to 16 chars)',
      'Gift-ready kraft box with greeting card option',
      'High-contrast dual-tone raised typography',
    ],
    sizes: [
      { label: 'Desk Size (20 cm)', extraInr: 0, dimensions: '20 × 6 × 8 cm' },
      { label: 'Studio XL (28 cm)', extraInr: 300, dimensions: '28 × 7 × 10 cm' },
    ],
    customizableText: true,
    shape: 'name-sign',
    gradientFrom: '#FFFBEB',
    gradientTo: '#FEF3C7',
  },
  {
    id: 'd2c-headphone-stand',
    slug: 'sculpt-arc-headphone-stand',
    name: 'SculptArc Headphone & Controller Stand',
    category: 'Desk & Tech',
    priceInr: 849,
    mrpInr: 1199,
    rating: 4.8,
    reviewsCount: 95,
    shipsIn: 'Ships in 48 hrs',
    shortDesc: 'Ergonomic contoured headband rest with concealed cable wrap & weighted base.',
    fullDesc:
      'Protects leather headphone cushions from creasing while anchoring your gaming or studio desk aesthetic.',
    highlights: [
      'Contoured cradle fits Sony, Bose, AirPods Max & gaming headsets',
      'Weighted core prevents tipping',
      'Optional custom gamer-tag nameplate',
    ],
    sizes: [{ label: 'Universal Fit', extraInr: 0, dimensions: '13 × 13 × 26 cm' }],
    customizableText: true,
    shape: 'headphone-stand',
    gradientFrom: '#F0F9FF',
    gradientTo: '#E0F2FE',
  },
  {
    id: 'd2c-geometric-planter',
    slug: 'faceted-self-watering-planter',
    name: 'Faceted Self-Watering Succulent Pot',
    category: 'Planters & Home',
    priceInr: 499,
    mrpInr: 699,
    rating: 4.8,
    reviewsCount: 152,
    badge: 'Under ₹500',
    badgeColor: '#10B981',
    shipsIn: 'Ships in 24 hrs',
    shortDesc: 'Low-poly geometric planter with hidden drainage reservoir for indoor succulents.',
    fullDesc:
      'Keep desk plants thriving effortlessly. The removable snap-fit drip saucer hides cleanly inside the geometric silhouette.',
    highlights: [
      'Integrated hidden drainage & saucer tray',
      'Lightweight & crack-resistant vs ceramic',
      'Fits 3–4 inch succulents and indoor herbs',
    ],
    sizes: [
      { label: 'Desk Pot (10 cm)', extraInr: 0, dimensions: '10 × 10 × 9.5 cm' },
      { label: 'Tabletop (14 cm)', extraInr: 220, dimensions: '14 × 14 × 13 cm' },
    ],
    shape: 'ribbed-planter',
    gradientFrom: '#ECFDF5',
    gradientTo: '#DCFCE7',
  },
  {
    id: 'd2c-moon-lantern',
    slug: 'lunar-glow-personalized-lamp',
    name: 'Lunar Texture Glow Lamp (Custom Name)',
    category: 'Personalized Gifts',
    priceInr: 1499,
    mrpInr: 1999,
    rating: 5.0,
    reviewsCount: 274,
    badge: 'Top Rated Gift',
    badgeColor: '#FF5A1F',
    shipsIn: 'Ships in 48 hrs',
    shortDesc: 'Tactile cratered sphere lamp with warm/cool touch dimming & wooden-style base.',
    fullDesc:
      'An unforgettable anniversary, birthday, or housewarming gift. Features high-relief surface topography and optional personalized message on the stand.',
    highlights: [
      'Touch-controlled 3-tone ambient LED glow',
      'USB rechargeable cordless operation',
      'Free custom message engraving on stand',
    ],
    sizes: [
      { label: '15 cm Sphere', extraInr: 0, dimensions: '15 cm diameter' },
      { label: '20 cm Grand Sphere', extraInr: 499, dimensions: '20 cm diameter' },
    ],
    customizableText: true,
    shape: 'moon-lamp',
    gradientFrom: '#FFF7ED',
    gradientTo: '#FFEDD5',
  },
];

export const D2C_REVIEWS = [
  {
    name: 'Ananya Verma',
    city: 'Mumbai',
    product: 'Aurora Spiral Ambient Lamp',
    quote:
      'The Sunset Coral lamp completely elevated my WFH desk! Super clean matte texture and arrived in 2 days.',
    rating: 5,
  },
  {
    name: 'Kabir Malhotra',
    city: 'Delhi NCR',
    product: 'MagDock Modular Desk Organizer',
    quote:
      'Got my gamer tag embossed on the front lip. Feels super sturdy and keeps my cables and AirPods tidy.',
    rating: 5,
  },
  {
    name: 'Sneha Nair',
    city: 'Bengaluru',
    product: 'Nordic Ripple Sculpted Vase',
    quote:
      'Looks like designer ceramic without the fear of breaking! Ordered one for myself and two more as housewarming gifts.',
    rating: 5,
  },
];

/* ================= B2B & BULK SEGMENT DATA ================= */

export const MATERIALS: MaterialOption[] = [
  {
    id: 'pla-plus',
    name: 'PLA+ Pro Matte',
    tech: 'FDM',
    pricePerCm3: 9.5,
    baseSetupFee: 120,
    strength: 68,
    detail: 76,
    heatResist: 42,
    flex: 25,
    tagline: 'Clean matte finish for prototypes, models & architectural parts.',
    colors: [
      { name: 'Obsidian Black', hex: '#1e2430' },
      { name: 'Printwala Orange', hex: '#FF5A1F' },
      { name: 'Arctic White', hex: '#E8EDF5' },
      { name: 'Cobalt Blue', hex: '#2563EB' },
      { name: 'Titanium Grey', hex: '#64748B' },
    ],
  },
  {
    id: 'petg-tough',
    name: 'PETG Functional',
    tech: 'FDM',
    pricePerCm3: 12.5,
    baseSetupFee: 150,
    strength: 80,
    detail: 72,
    heatResist: 68,
    flex: 42,
    tagline: 'Impact-resistant & moisture-proof for brackets and enclosures.',
    colors: [
      { name: 'Carbon Charcoal', hex: '#222834' },
      { name: 'Signal Orange', hex: '#FF5A1F' },
      { name: 'Translucent Frost', hex: '#CBD5E1' },
      { name: 'Cyan Tech', hex: '#06B6D4' },
    ],
  },
  {
    id: 'pa12-cf',
    name: 'Carbon Nylon (PA12-CF)',
    tech: 'FDM',
    pricePerCm3: 26.0,
    baseSetupFee: 280,
    strength: 96,
    detail: 78,
    heatResist: 92,
    flex: 20,
    tagline: 'Aerospace-grade stiffness replacing machined aluminum brackets.',
    colors: [
      { name: 'Raw Carbon Fiber', hex: '#181C24' },
      { name: 'Graphite Slate', hex: '#334155' },
    ],
  },
  {
    id: 'sla-8k-resin',
    name: '8K Precision Resin',
    tech: 'SLA',
    pricePerCm3: 24.0,
    baseSetupFee: 240,
    strength: 65,
    detail: 99,
    heatResist: 58,
    flex: 18,
    tagline: 'Injection-mold smoothness at 25-micron layer resolution.',
    colors: [
      { name: 'Studio Grey', hex: '#717B8C' },
      { name: 'Onyx Black', hex: '#151922' },
      { name: 'Clear Optical', hex: '#94E2FF' },
      { name: 'Terracotta Clay', hex: '#D96B43' },
    ],
  },
  {
    id: 'sls-nylon',
    name: 'SLS PA12 Sintered Nylon',
    tech: 'SLS',
    pricePerCm3: 32.0,
    baseSetupFee: 350,
    strength: 92,
    detail: 86,
    heatResist: 88,
    flex: 48,
    tagline: 'Isotropic industrial strength with zero support-mark artifacts.',
    colors: [
      { name: 'Dyed Jet Black', hex: '#1B1F27' },
      { name: 'Natural Sinter Grey', hex: '#8892A0' },
    ],
  },
];

export const LAYER_HEIGHTS = [
  { id: '0.1', label: '0.10 mm Ultra Fine', multiplier: 1.35, note: 'Smooth curves, slower print' },
  { id: '0.16', label: '0.16 mm Precision', multiplier: 1.12, note: 'Balanced detail & speed' },
  { id: '0.2', label: '0.20 mm Standard', multiplier: 1.0, note: 'Fast functional turnaround' },
];

export const READY_PRODUCTS: ReadyProduct[] = [
  {
    id: 'prod-actuator-core',
    name: 'Planetary Helical Gear Set',
    category: 'Mechanical',
    basePriceInr: 649,
    leadDays: 2,
    tech: 'FDM',
    defaultMaterial: 'Carbon Nylon (PA12-CF)',
    dimensions: '82 × 82 × 36 mm',
    rating: 4.9,
    ordersCount: '420+ printed',
    badge: 'Bestseller',
    description: 'High-torque low-backlash planetary gear assembly with self-lubricating tooth profile for robotics and DIY drives.',
    presetGeometry: 'helical-gear',
    accentColor: '#FF5A1F',
  },
  {
    id: 'prod-iot-enclosure',
    name: 'Modular IoT & Pi DIN Enclosure',
    category: 'Enclosures',
    basePriceInr: 799,
    leadDays: 2,
    tech: 'FDM',
    defaultMaterial: 'PETG Functional',
    dimensions: '86 × 34 × 58 mm',
    rating: 4.9,
    ordersCount: '690+ printed',
    badge: 'Bulk Ready',
    description: 'Snap-fit ventilated housing with M3 brass heat-set insert bosses and crisp port cutouts for edge controllers.',
    presetGeometry: 'enclosure',
    accentColor: '#38BDF8',
  },
  {
    id: 'prod-gimbal-mount',
    name: 'UAV Carbon Vibration Mount',
    category: 'Mechanical',
    basePriceInr: 949,
    leadDays: 2,
    tech: 'SLS',
    defaultMaterial: 'SLS PA12 Sintered Nylon',
    dimensions: '72 × 26 × 72 mm',
    rating: 5.0,
    ordersCount: '245+ printed',
    badge: 'Industrial',
    description: 'Lightweight isotropic nylon-12 structural bracket optimized for drone payloads, LiDAR pods, and field sensors.',
    presetGeometry: 'drone-bracket',
    accentColor: '#A855F7',
  },
];

export const BULK_TIERS = [
  { qty: '50 – 199 units', discount: '18% OFF', leadTime: '4–6 Business Days', perk: 'Free DFM Engineering Review + 1 Pre-Production Sample' },
  { qty: '200 – 999 units', discount: '32% OFF', leadTime: '7–10 Business Days', perk: 'Dedicated Print Farm Cluster + Custom Packaging' },
  { qty: '1,000 – 5,000+ units', discount: 'Up to 48% OFF', leadTime: '12–18 Business Days', perk: 'Batch QC Reports, Brass Inserts & Branded Fulfillment' },
];
