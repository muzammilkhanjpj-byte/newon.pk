export interface HeroSlide {
  id: string;
  eyebrow: string;
  titleLines: string[];
  description: string;
  image: string;
  primaryLabel: string;
  targetCategory: ProductCategory;
  secondaryLabel: string;
}

export type ProductCategory = 'all' | 'stretch' | 'outdoor' | 'indoor';

export interface CollectionItem {
  id: string;
  category: string;
  title: string;
  subtitle: string;
  image: string;
  tall?: boolean;
  filterKey: ProductCategory;
}

export interface ProductItem {
  id: string;
  name: string;
  categoryLabel: string;
  filterKey: Exclude<ProductCategory, 'all'>;
  price: number;
  priceDisplay: string;
  specSummary: string;
  description: string;
  image: string;
  featured?: boolean;
  specs: { label: string; value: string }[];
}

export interface LandmarkProject {
  id: string;
  title: string;
  location: string;
  category: string;
  date: string;
  image: string;
  summary: string;
  details: string[];
  metrics: { label: string; value: string }[];
}

export interface PartnerLogo {
  id: string;
  name: string;
  logo: string;
}

export interface ServicePillar {
  number: string;
  title: string;
  description: string;
  note?: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'outdoor',
    eyebrow: 'Outdoor Lighting',
    titleLines: ['Modern spaces,', 'brilliantly', 'illuminated.'],
    description:
      'Architectural pole lights and landscape luminaires engineered for pathways, estates, and public spaces across Pakistan.',
    image: '/src/assets/newon/hero-outdoor.webp',
    primaryLabel: 'Explore Collection',
    targetCategory: 'outdoor',
    secondaryLabel: 'View Projects',
  },
  {
    id: 'facade',
    eyebrow: 'Facade Lighting',
    titleLines: ['Make every', 'facade', 'shine.'],
    description:
      'Precision architectural wall washers, narrow-beam optics, and DMX pixel systems crafted to reveal stone, glass, and form after dusk.',
    image: '/src/assets/newon/hero-facade.webp',
    primaryLabel: 'Explore Facade Systems',
    targetCategory: 'outdoor',
    secondaryLabel: 'View Projects',
  },
  {
    id: 'sky-ceilings',
    eyebrow: 'LED Sky Ceilings',
    titleLines: ['Unlimited sky,', 'right', 'overhead.'],
    description:
      'Seamless stretch-fabric luminous ceilings bringing calibrated daylight and open-air clarity to executive boardrooms, residences, and showrooms.',
    image: '/src/assets/newon/hero-sky.webp',
    primaryLabel: 'Explore Ceilings',
    targetCategory: 'stretch',
    secondaryLabel: 'View Projects',
  },
];

export const INLINE_RENDER_ASSETS = {
  stretchCeiling: '/src/assets/newon/prod-white-stretch.webp',
  palmRing: '/src/assets/newon/palm-ring-light.webp',
  beamFixture: '/src/assets/newon/prod-beam-18w.jpeg',
};

export const TRUST_METRICS = [
  { value: '15+', label: 'Years Experience', detail: 'Architectural lighting in Pakistan' },
  { value: '500+', label: 'Completed Projects', detail: 'Hospitality, corporate & civic' },
  { value: '50+', label: 'Product Lines', detail: 'Indoor, outdoor & custom smart LED' },
  { value: '24h', label: 'Technical Support', detail: 'Islamabad & nationwide delivery' },
];

export const TRUSTED_PARTNERS: PartnerLogo[] = [
  { id: 'movenpick', name: 'Mövenpick Hotels', logo: '/src/assets/newon/partner-movenpick.png' },
  { id: 'sapphire', name: 'Sapphire', logo: '/src/assets/newon/partner-sapphire.png' },
  { id: 'iiui', name: 'International Islamic University Islamabad', logo: '/src/assets/newon/partner-iiui.png' },
  { id: 'partner-1', name: 'Architectural Partner', logo: '/src/assets/newon/partner-1.webp' },
  { id: 'partner-2', name: 'Commercial Developer', logo: '/src/assets/newon/partner-2.webp' },
  { id: 'partner-3', name: 'Construction Group', logo: '/src/assets/newon/partner-3.png' },
  { id: 'partner-4', name: 'Hospitality Partner', logo: '/src/assets/newon/partner-4.webp' },
  { id: 'partner-5', name: 'Design Studio Partner', logo: '/src/assets/newon/partner-5.png' },
  { id: 'partner-7', name: 'Enterprise Client', logo: '/src/assets/newon/partner-7.png' },
];

export const COLLECTIONS: CollectionItem[] = [
  {
    id: 'aluminium-profile',
    category: 'LED Aluminum Profile',
    title: 'Sleek housing for crisp architectural finishes',
    subtitle: 'Recessed, plaster-in, and suspended anodized profiles with dot-free polycarbonate diffusers.',
    image: '/src/assets/newon/col-aluminium.webp',
    tall: true,
    filterKey: 'indoor',
  },
  {
    id: 'fibre-optic',
    category: 'Ambient Lighting',
    title: 'Fibre Optic Star Lighting',
    subtitle: 'Twinkling nocturnal ceilings for cinemas, lounges, and luxury suites.',
    image: '/src/assets/newon/col-fibre.webp',
    filterKey: 'stretch',
  },
  {
    id: 'linear-recessed',
    category: 'Architectural Lighting',
    title: 'LED Recessed & Linear Hanging Lights',
    subtitle: 'High-CRI linear luminaires engineered for contemporary studios and offices.',
    image: '/src/assets/newon/col-linear.webp',
    filterKey: 'indoor',
  },
  {
    id: 'silicon-profile',
    category: 'Flexible Lighting',
    title: 'Silicon Profile Lighting',
    subtitle: 'Continuous bendable neon contours for curved ceilings, coves, and facades.',
    image: '/src/assets/newon/col-silicon.webp',
    filterKey: 'indoor',
  },
  {
    id: 'pool-fountain',
    category: 'Waterproof Outdoor',
    title: 'Swimming Pool & Fountain Lights',
    subtitle: 'Submersible IP68 stainless luminaires engineered for water architecture.',
    image: '/src/assets/newon/col-pool.webp',
    filterKey: 'outdoor',
  },
];

export const PRODUCTS: ProductItem[] = [
  {
    id: 'white-stretch-ceiling',
    name: 'White Plain Stretch Fabric Ceiling Light',
    categoryLabel: 'Stretch Fabric Ceiling',
    filterKey: 'stretch',
    price: 1600,
    priceDisplay: 'PKR 1,600 / sq ft',
    specSummary: 'Uniform 92+ CRI diffusion · Dimmable',
    description:
      'Seamless translucent stretch membrane tensioned inside an architectural aluminum perimeter track, backlit with high-efficacy LED modules for shadowless, museum-grade ceiling illumination.',
    image: '/src/assets/newon/prod-white-stretch.webp',
    featured: true,
    specs: [
      { label: 'Color Temperature', value: '3000K – 6500K Tunable' },
      { label: 'Color Rendering', value: 'CRI 92+' },
      { label: 'Fire Rating', value: 'B-s1, d0 Architectural Grade' },
      { label: 'Application', value: 'Offices, Showrooms, Residences' },
    ],
  },
  {
    id: 'custom-printed-stretch',
    name: 'Custom Printed Stretch Fabric Ceiling Light',
    categoryLabel: 'Stretch Fabric Ceiling',
    filterKey: 'stretch',
    price: 1700,
    priceDisplay: 'PKR 1,700 / sq ft',
    specSummary: 'UV-printed sky & architectural graphics',
    description:
      'High-resolution translucent acoustic and light-diffusing stretch ceilings featuring daylight sky scenes, bespoke textures, or corporate visual identities with balanced edge-to-edge luminance.',
    image: '/src/assets/newon/prod-custom-stretch.jpg',
    featured: true,
    specs: [
      { label: 'Print Resolution', value: '1440 DPI UV Translucent' },
      { label: 'Control Protocol', value: 'DALI / 0–10V / Smart App' },
      { label: 'Lifespan', value: '50,000+ Hours' },
      { label: 'Installation', value: 'Turnkey in Islamabad & Nationwide' },
    ],
  },
  {
    id: 'fibre-optic-star-ceiling',
    name: 'LED Fibre Optic Star Ceiling Light',
    categoryLabel: 'Ambient Ceiling',
    filterKey: 'stretch',
    price: 50000,
    priceDisplay: 'PKR 50,000 – 80,000',
    specSummary: 'Multi-diameter PMMA optics · Twinkle engine',
    description:
      'Professional-grade fibre optic starfield system with silent RGBW light engine, variable-diameter optical strands, and customizable constellation or shooting-star effects.',
    image: '/src/assets/newon/prod-fibre-star.webp',
    featured: true,
    specs: [
      { label: 'Strand Diameters', value: '0.75mm, 1.0mm & 1.5mm Mixed' },
      { label: 'Light Engine', value: '16W–32W RGBW Twinkle Engine' },
      { label: 'Control', value: 'RF Remote & Smartphone App' },
      { label: 'Ideal Spaces', value: 'Home Cinemas, Master Suites, Spas' },
    ],
  },
  {
    id: 'led-beam-light-18w',
    name: 'LED Beam Light 18W',
    categoryLabel: 'Facade Lighting',
    filterKey: 'outdoor',
    price: 11500,
    priceDisplay: 'PKR 11,500',
    specSummary: '3000K warm narrow beam · IP68',
    description:
      'Focused 18W architectural beam projector with die-cast aluminum housing and IP68 weather sealing, engineered to trace crisp vertical columns and window reveals on modern facades.',
    image: '/src/assets/newon/prod-beam-18w.jpeg',
    featured: true,
    specs: [
      { label: 'Power Output', value: '18W High-Intensity COB' },
      { label: 'Color Temperature', value: '3000K Warm Architectural White' },
      { label: 'Ingress Protection', value: 'IP68 Weatherproof' },
      { label: 'Housing', value: 'Die-Cast Anodized Aluminum' },
    ],
  },
  {
    id: 'designer-linear-pendant',
    name: 'Designer LED Linear Pendant Light',
    categoryLabel: 'Architectural Indoor',
    filterKey: 'indoor',
    price: 25000,
    priceDisplay: 'PKR 25,000',
    specSummary: 'Suspended architectural bar · Glare-free',
    description:
      'Minimalist suspended linear pendant machined from extruded aluminum for dining islands, boardrooms, and creative studios with clean architectural lines.',
    image: '/src/assets/newon/trend-linear-pendant.jpg',
    specs: [
      { label: 'Mounting', value: 'Adjustable Steel Suspension Cables' },
      { label: 'Optical Diffuser', value: 'Opal Polycarbonate Anti-Glare' },
      { label: 'Color Rendering', value: 'CRI 90+' },
      { label: 'Finish', value: 'Matte Architectural Black / Custom' },
    ],
  },
  {
    id: 'garden-pole-post-lamp',
    name: 'Y-Shaped Modern Garden Pole Light',
    categoryLabel: 'Outdoor Pole Lights',
    filterKey: 'outdoor',
    price: 45000,
    priceDisplay: 'PKR 45,000',
    specSummary: 'Custom height · Powder-coated steel',
    description:
      'Sculptural Y-shaped landscape pole luminaire crafted for driveways, villas, and architectural gardens, combining directional glare-controlled optics with weather-resistant fabrication.',
    image: '/src/assets/newon/trend-garden-pole.jpg',
    specs: [
      { label: 'Ingress Protection', value: 'IP65 Outdoor Rated' },
      { label: 'Body Material', value: 'Powder-Coated Galvanized Steel' },
      { label: 'Light Distribution', value: 'Asymmetric Pathway Optics' },
      { label: 'Customization', value: 'Height & Finish Built to Spec' },
    ],
  },
  {
    id: 'hexagrid-garage-light',
    name: 'LED Hexagonal Hexagrid Ceiling System',
    categoryLabel: 'Modular Indoor',
    filterKey: 'indoor',
    price: 70000,
    priceDisplay: 'PKR 70,000',
    specSummary: '7×12 ft · 15-Hexagon Honeycomb Grid',
    description:
      'Modular suspended or surface-mounted hexagonal LED lighting grid designed for automotive detailing studios, flagship showrooms, and contemporary gyms with crisp 6500K clarity.',
    image: '/src/assets/newon/trend-hexagrid.jpg',
    specs: [
      { label: 'Grid Coverage', value: '7 × 12 ft (15 Hexagons)' },
      { label: 'Connectors', value: '120° Precision Locking Joiners' },
      { label: 'Color Temperature', value: '6500K Daylight Precision' },
      { label: 'Application', value: 'Detailing Studios, Garages, Retail' },
    ],
  },
  {
    id: 'bollard-light-10w',
    name: 'LED Bollard Light 10W — Linear 1',
    categoryLabel: 'Bollard & Path Lights',
    filterKey: 'outdoor',
    price: 10500,
    priceDisplay: 'PKR 10,500',
    specSummary: '10W pathway bollard · IP65',
    description:
      'Low-glare linear pathway bollard guiding walkways, terraces, and landscape borders with a warm downward wash and architectural matte finish.',
    image: '/src/assets/newon/trend-bollard-10w.jpg',
    specs: [
      { label: 'Wattage', value: '10W Integrated COB' },
      { label: 'Ingress Protection', value: 'IP65 All-Weather' },
      { label: 'Color Temperature', value: '3000K Warm White' },
      { label: 'Body', value: 'Extruded Aluminum Housing' },
    ],
  },
  {
    id: 'waterproof-window-light',
    name: 'Modern LED Waterproof Window Light',
    categoryLabel: 'Facade Lighting',
    filterKey: 'outdoor',
    price: 4500,
    priceDisplay: 'PKR 4,500',
    specSummary: '180° reveal wash · IP65 exterior',
    description:
      'Compact architectural window-frame luminaire casting a continuous luminous line along window reveals and archways without spill into interiors.',
    image: '/src/assets/newon/trend-window-light.jpeg',
    specs: [
      { label: 'Optics', value: '180° Architectural Reveal Beam' },
      { label: 'Ingress Protection', value: 'IP65 Weather Sealed' },
      { label: 'Mounting', value: 'Low-Profile Sill Mount' },
      { label: 'Voltage', value: '220V Direct / 24V DC Option' },
    ],
  },
  {
    id: 'waterproof-narrow-beam',
    name: 'LED Waterproof Square Narrow Beam Light',
    categoryLabel: 'Facade Lighting',
    filterKey: 'outdoor',
    price: 4500,
    priceDisplay: 'PKR 4,500',
    specSummary: 'Tight architectural pencil beam · IP66',
    description:
      'Minimalist square-body narrow beam projector engineered for crisp vertical grazing across textured stone, louver walls, and commercial exteriors.',
    image: '/src/assets/newon/trend-narrow-beam.jpg',
    specs: [
      { label: 'Beam Angle', value: '8°–15° Narrow Optical Lens' },
      { label: 'Ingress Protection', value: 'IP66 Waterproof' },
      { label: 'Finish', value: 'Dark Architectural Bronze / Black' },
      { label: 'Lifespan', value: '50,000 Hours' },
    ],
  },
  {
    id: 'stadium-light-1000w',
    name: '1000W High Mast LED Stadium Light',
    categoryLabel: 'High-Output Outdoor',
    filterKey: 'outdoor',
    price: 140000,
    priceDisplay: 'PKR 140,000',
    specSummary: '1000W sports & civic flood · IP66',
    description:
      'Heavy-duty modular 1000W high-mast flood luminaire built for stadiums, sports arenas, and large infrastructure yards with thermal-fin heat dissipation.',
    image: '/src/assets/newon/trend-stadium-1000w.jpg',
    specs: [
      { label: 'Power Rating', value: '1000W High-Efficacy Modular' },
      { label: 'Protection', value: 'IP66 + IK08 Impact Rated' },
      { label: 'Surge Protection', value: '10kV / 20kV Industrial Driver' },
      { label: 'Application', value: 'Stadiums, Sports Complexes, Yards' },
    ],
  },
  {
    id: 'planetarium-projector',
    name: '32-in-1 Planetarium Galaxy Projector',
    categoryLabel: 'Smart Ambient',
    filterKey: 'indoor',
    price: 12000,
    priceDisplay: 'PKR 12,000',
    specSummary: '32 optical glass discs · Focusable lens',
    description:
      'High-definition interior projection luminaire with 32 interchangeable celestial film discs, quiet rotation motor, and precision manual focus ring.',
    image: '/src/assets/newon/trend-galaxy-projector.jpeg',
    specs: [
      { label: 'Included Discs', value: '32 High-Definition Optical Discs' },
      { label: 'Projection Area', value: 'Up to 15 sq meters' },
      { label: 'Timer', value: 'Auto Shut-Off Sleep Timer' },
      { label: 'Operation', value: 'Ultra-Quiet < 25dB Motor' },
    ],
  },
];

export const PALM_TREE_FEATURED: ProductItem = {
  id: 'palm-tree-ring-light',
  name: 'Palm Tree Ring Light',
  categoryLabel: 'Landscape Architecture',
  filterKey: 'outdoor',
  price: 25000,
  priceDisplay: 'PKR 25,000',
  specSummary: 'IP66 · 50,000+ Hr · Modular COB Ring',
  description:
    'Specially engineered for palm tree and tall trunk illumination, combining high-output adjustable COB optics with a corrosion-resistant modular ring chassis for effortless outdoor maintenance.',
  image: '/src/assets/newon/palm-ring-light.webp',
  specs: [
    { label: 'IP Rating', value: 'IP66' },
    { label: 'Starting Price', value: 'PKR 25,000' },
    { label: 'Lifespan', value: '50,000+ Hr' },
    { label: 'Optics', value: 'Adjustable Up & Down COB Spots' },
  ],
};

export const LANDMARK_PROJECTS: LandmarkProject[] = [
  {
    id: 'ranbir-singh-baradari',
    title: 'Ranbir Singh Baradari Heritage Illumination',
    location: 'Muzaffarabad, AJK',
    category: 'Architectural Lighting',
    date: 'November 2026',
    image: '/src/assets/newon/proj-baradari.webp',
    summary:
      '100W RGB architectural flood lighting highlighting the 1885 double-story royal pavilion overlooking the Neelum–Jhelum river confluence.',
    details: [
      'Non-invasive mounting hardware engineered to protect historic 19th-century masonry and carved balconies.',
      'Programmable RGBW scene presets transitioning smoothly between heritage warm white and ceremonial palettes.',
      'Weather-sealed IP66 optical fixtures calibrated for riverside humidity and seasonal temperature shifts.',
    ],
    metrics: [
      { label: 'Luminaires', value: '100W RGB Floods' },
      { label: 'Heritage Era', value: '1885 Pavilion' },
      { label: 'Sector', value: 'Civic & Heritage' },
    ],
  },
  {
    id: 'domel-truss-bridge',
    title: 'Domel Truss Bridge Facade Illumination',
    location: 'Muzaffarabad, AJK',
    category: 'Infrastructure Lighting',
    date: 'November 2026',
    image: '/src/assets/newon/proj-domel-bridge.webp',
    summary:
      'Architectural truss illumination reflecting across the Neelum and Jhelum rivers, turning a historic steel crossing into a nocturnal civic landmark.',
    details: [
      'Precision beam alignment emphasizing diagonal steel truss geometry while eliminating driver glare.',
      'Centralized DMX control architecture allowing synchronized riverfront light sequences.',
      'End-to-end Newon execution: photometric study, custom brackets, wiring, and final commissioning.',
    ],
    metrics: [
      { label: 'Control', value: 'Synchronized DMX' },
      { label: 'Protection', value: 'IP66 Marine-Grade' },
      { label: 'Scope', value: 'Turnkey Delivery' },
    ],
  },
  {
    id: 'fitted-i8-islamabad',
    title: '12-Foot Circular Stretch Fabric Ceiling',
    location: 'Fitted — I-8, Islamabad',
    category: 'Backlit Stretch Ceiling',
    date: 'November 2026',
    image: '/src/assets/newon/proj-fitted-circle.webp',
    summary:
      'A 12-foot seamless circular stretch-fabric luminous ceiling crafted as the architectural centerpiece for Fitted — The Polo Experience.',
    details: [
      'Custom-rolled circular aluminum perimeter profile fabricated to millimeter tolerances.',
      'High-CRI 92+ LED array calibrated so apparel fabrics render with true-to-daylight color fidelity.',
      'Zero visible seams, hot spots, or shadowing across the full 113-square-foot luminous disc.',
    ],
    metrics: [
      { label: 'Diameter', value: '12 Feet Seamless' },
      { label: 'Color Accuracy', value: 'CRI 92+' },
      { label: 'Sector', value: 'Flagship Retail' },
    ],
  },
  {
    id: 'ncgcl-hq-islamabad',
    title: 'National Credit Guarantee Company HQ',
    location: 'Islamabad',
    category: 'Corporate Stretch Ceiling',
    date: 'October 2026',
    image: '/src/assets/newon/proj-ncgcl-hq.jpg',
    summary:
      'Expansive white plain stretch fabric luminous ceilings delivering serene, glare-free ambient daylighting across executive workspaces.',
    details: [
      'Coordinated directly with MEP consultants and interior architects during fit-out.',
      'Tunable dimmable drivers supporting circadian comfort across long working hours.',
      'Minimal maintenance access architecture with 50,000+ hour rated LED matrices.',
    ],
    metrics: [
      { label: 'Glare Rating', value: 'UGR < 19' },
      { label: 'Control', value: 'Dimmable Architectural' },
      { label: 'Sector', value: 'Corporate HQ' },
    ],
  },
  {
    id: 'hexagonal-grid-islamabad',
    title: 'Suspended LED Hexagonal Grid Light',
    location: 'Islamabad',
    category: 'Modular Ceiling Lights',
    date: 'December 2026',
    image: '/src/assets/newon/proj-hexagonal.jpg',
    summary:
      'Custom suspended honeycomb luminaire system combining crisp 120-degree linear geometry with high-output task illumination.',
    details: [
      'Modular aluminum tubes interlocked via precision 120° and T-connectors.',
      'Even, shadow-free distribution tailored for contemporary commercial and automotive interiors.',
      'Lightweight suspension kit allowing rapid installation on concrete or gypsum slabs.',
    ],
    metrics: [
      { label: 'Geometry', value: '120° Honeycomb' },
      { label: 'Output', value: 'High-Lumen Linear' },
      { label: 'Installation', value: 'Islamabad Turnkey' },
    ],
  },
  {
    id: 'sunset-glow-ceiling',
    title: 'RGBW Sunset Glow Stretch Ceiling',
    location: 'Residential Showcase, Pakistan',
    category: 'Smart Stretch Ceiling',
    date: 'October 2026',
    image: '/src/assets/newon/proj-sunset-ceiling.webp',
    summary:
      'Architectural RGBW stretch fabric ceiling shifting effortlessly from crisp midday white to warm golden-hour sunset ambiance.',
    details: [
      'Dedicated warm-white channel paired with full-spectrum RGB diodes for natural atmospheric transitions.',
      'App and wall-scene integration with custom dimming curves.',
      'Diffuses light across living areas without visible point sources.',
    ],
    metrics: [
      { label: 'Spectrum', value: 'RGBW Tunable' },
      { label: 'Control', value: 'Smart Scene App' },
      { label: 'Sector', value: 'Private Residence' },
    ],
  },
];

export const INSTAGRAM_GALLERY = [
  { id: 'ig-1', image: '/src/assets/newon/ig-1.jpg', caption: 'Architectural cove & linear profile detailing' },
  { id: 'ig-2', image: '/src/assets/newon/ig-2.jpg', caption: 'Warm facade elevation & landscape beams' },
  { id: 'ig-3', image: '/src/assets/newon/ig-3.jpg', caption: 'Custom suspended geometric ceiling installation' },
  { id: 'ig-4', image: '/src/assets/newon/ig-4.jpg', caption: 'Minimalist stairwell & interior accent lighting' },
  { id: 'ig-5', image: '/src/assets/newon/ig-5.jpg', caption: 'Stretch fabric backlit feature ceiling' },
  { id: 'ig-6', image: '/src/assets/newon/ig-6.jpg', caption: 'Evening garden pole & pathway illumination' },
  { id: 'ig-7', image: '/src/assets/newon/ig-7.jpg', caption: 'Commercial architectural lobby lighting' },
];

export const SERVICE_PILLARS: ServicePillar[] = [
  {
    number: '01',
    title: 'Free Nationwide Shipping',
    description:
      'Bulk orders are delivered anywhere in Pakistan without delivery charges, packed in protective architectural transit crates.',
  },
  {
    number: '02',
    title: 'Dedicated Lighting Advisory',
    description:
      'Our lighting engineers are available 6 days a week for layout planning, wattage calculations, and photometric guidance.',
    note: 'Direct WhatsApp & studio consultations',
  },
  {
    number: '03',
    title: '10-Day Returns',
    description:
      'If a fixture does not align with your architectural space or specifications, return it within 10 days of delivery.',
  },
  {
    number: '04',
    title: 'Flexible Payments',
    description:
      'Settle residential or commercial orders conveniently through Cash on Delivery, online bank transfer, or JazzCash.',
  },
  {
    number: '05',
    title: 'Turnkey Installation & Maintenance',
    description:
      'Complete site survey, MEP coordination, commissioning, and ongoing maintenance available across Islamabad and Rawalpindi.',
  },
];

export const FAQS: FaqItem[] = [
  {
    question: 'Do you offer delivery across Pakistan?',
    answer:
      'Yes. Newon provides nationwide delivery across Pakistan. Bulk residential and commercial orders qualify for free shipping, while delivery timelines depend on order volume and city.',
  },
  {
    question: 'Do you provide customised lighting solutions?',
    answer:
      'Yes. We design and fabricate custom lighting layouts, stretch fabric dimensions, aluminum profiles, pole heights, and DMX facade programs tailored to residential and commercial briefs.',
  },
  {
    question: 'What types of lighting do you offer?',
    answer:
      'Our catalog spans stretch fabric ceilings, fibre optic star ceilings, linear profiles, magnetic track systems, recessed downlights, facade beams, outdoor bollards, landscape poles, pool lights, and solar street lighting.',
  },
  {
    question: 'Do you provide installation services?',
    answer:
      'Yes. Newon executes full lighting installation, programming, and maintenance services, with complete turnkey teams operating across Islamabad and Rawalpindi and project mobilization nationwide.',
  },
  {
    question: 'What payment methods are available?',
    answer:
      'You can pay via Cash on Delivery (COD), direct online bank transfer, or JazzCash.',
  },
  {
    question: 'Can I return a product if I am not satisfied?',
    answer:
      'Yes. Standard products can be returned within 10 days of delivery in accordance with Newon return conditions.',
  },
];

export const CONTACT_INFO = {
  phone: '+92 51 7239870',
  whatsapp: '+92 343 9227883',
  email: 'Info@newon.pk',
  region: 'Islamabad & Rawalpindi · Nationwide Delivery across Pakistan',
};
