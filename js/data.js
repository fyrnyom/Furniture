/* =========================================================
   FORME. Catalog Data — Categories, Products & Stories
   ========================================================= */

const FORME_CATEGORIES = [
  {
    id: 'living-room',
    name: 'Living Room',
    image: 'assets/images/cat-living-room.jpg',
    alt: 'Warm European living room with cream linen modular sofa and travertine coffee table',
    filterTag: 'Sofas'
  },
  {
    id: 'bedroom',
    name: 'Bedroom',
    image: 'assets/images/cat-bedroom.jpg',
    alt: 'Calm European bedroom with solid oak platform bed and rumpled ivory linen bedding',
    filterTag: 'Cabinets'
  },
  {
    id: 'dining-room',
    name: 'Dining Room',
    image: 'assets/images/cat-dining-room.jpg',
    alt: 'Architectural dining room with dark smoked-oak table and woven paper cord chairs',
    filterTag: 'Tables'
  },
  {
    id: 'workspace',
    name: 'Workspace',
    image: 'assets/images/cat-workspace.jpg',
    alt: 'Refined home study with solid walnut writing desk and cognac leather armchair',
    filterTag: 'Chairs'
  },
  {
    id: 'entryway',
    name: 'Entryway',
    image: 'assets/images/cat-entryway.jpg',
    alt: 'European townhouse foyer with walnut console table and bronze-framed oval mirror',
    filterTag: 'Cabinets'
  },
  {
    id: 'outdoor',
    name: 'Outdoor',
    image: 'assets/images/cat-outdoor.jpg',
    alt: 'Sunlit stone terrace with weathered teak lounge seating and olive trees',
    filterTag: 'Chairs'
  }
];

const FORME_PRODUCTS = [
  {
    id: 'atelier-modular-sofa',
    name: 'Atelier Modular Sofa',
    category: 'Sofas',
    room: 'Living Room',
    style: 'Warm Minimal',
    material: 'Oak & Linen',
    meta: 'SOFAS · OAK & LINEN',
    price: 4200,
    priceLabel: '$4,200',
    dimensions: 'W 265 × D 104 × H 74 cm',
    origin: 'Handcrafted in Antwerp, Belgium',
    leadTime: '6 — 8 Weeks',
    image: 'assets/images/prod-atelier-sofa.jpg',
    alt: 'Atelier Modular Sofa in oatmeal Belgian linen on smoked European oak plinth',
    description:
      'Designed with generous architectural proportions, the Atelier Modular Sofa balances deep Belgian linen cushions atop a grounded plinth of smoked European oak. Reconfigurable modules adapt seamlessly to both intimate parlors and open-plan lofts.'
  },
  {
    id: 'vera-lounge-chair',
    name: 'Vera Lounge Chair',
    category: 'Chairs',
    room: 'Workspace',
    style: 'Heritage Modern',
    material: 'Leather & Walnut',
    meta: 'CHAIRS · LEATHER & WALNUT',
    price: 1850,
    priceLabel: '$1,850',
    dimensions: 'W 76 × D 82 × H 78 cm',
    origin: 'Handcrafted in Aarhus, Denmark',
    leadTime: '4 — 6 Weeks',
    image: 'assets/images/prod-vera-chair.jpg',
    alt: 'Vera Lounge Chair with sculpted dark walnut frame and cognac saddle-leather seat',
    description:
      'A fluid, steam-bent American walnut frame cradles a slung seat in vegetable-tanned cognac saddle leather. Over years of daily living, the natural hide develops a rich, warm patina unique to its room.'
  },
  {
    id: 'sora-plinth-table',
    name: 'Sora Plinth Table',
    category: 'Tables',
    room: 'Dining Room',
    style: 'Sculptural Stone',
    material: 'Honed Travertine',
    meta: 'TABLES · HONED TRAVERTINE',
    price: 980,
    priceLabel: '$980',
    dimensions: 'Ø 52 × H 54 cm',
    origin: 'Quarried & turned in Tivoli, Italy',
    leadTime: '3 — 4 Weeks',
    image: 'assets/images/prod-sora-table.jpg',
    alt: 'Sora Plinth Table carved from honed Roman travertine with fluted pedestal base',
    description:
      'Carved from solid blocks of unfilled Roman travertine, the Sora Plinth Table pairs a softly beveled top with a crisp fluted column and recessed brushed-brass collar—bringing quiet permanence beside a sofa or reading chair.'
  },
  {
    id: 'cala-fluted-credenza',
    name: 'Cala Fluted Credenza',
    category: 'Cabinets',
    room: 'Bedroom',
    style: 'Architectural Craft',
    material: 'Walnut & Bronze',
    meta: 'CABINETS · WALNUT & BRONZE',
    price: 2950,
    priceLabel: '$2,950',
    dimensions: 'W 190 × D 46 × H 78 cm',
    origin: 'Handcrafted in Porto, Portugal',
    leadTime: '6 — 8 Weeks',
    image: 'assets/images/prod-cala-credenza.jpg',
    alt: 'Cala Fluted Credenza in solid walnut with slatted doors and dark aged-bronze pulls',
    description:
      'Precision-milled vertical fluting in solid dark walnut lends rhythmic shadow and texture to the Cala Credenza. Finished with soft-close concealed hinges, adjustable cedar shelving, and hand-patinated aged bronze bar pulls.'
  }
];

const FORME_STORIES = [
  {
    id: 'mercer-street-residence',
    label: 'STORY 01 · SOHO LOFT',
    title: 'Mercer Street Residence',
    excerpt:
      'Tall steel-framed windows flood honed travertine and smoked oak with afternoon warmth, anchoring an open-plan gathering space.',
    ctaLabel: 'Explore Dining Pieces',
    filterTag: 'Tables',
    featured: true,
    image: 'assets/images/insp-mercer.jpg',
    alt: 'SoHo loft dining room with oval travertine dining table and steel-framed windows',
    paragraphs: [
      'Occupying the third floor of an 1894 cast-iron warehouse in SoHo, the Mercer Street Residence was conceived around a single ambition: letting daylight dictate every material decision. Rather than competing with the towering steel casements, the palette leans into mineral limewash plaster and raw European oak.',
      'At the center stands a monumental oval dining table in honed Roman travertine supported by twin fluted pedestals of smoked oak. Curved-back chairs with woven cane panels soften the stone geometry, inviting unhurried conversations that stretch from late afternoon into evening.',
      'Every surface—from the hand-troweled walls to the brushed wool rug—was selected to age with grace, trading glossy perfection for tactile warmth and enduring calm.'
    ]
  },
  {
    id: 'the-midnight-study',
    label: 'STORY 02 · QUIET CORNER',
    title: 'The Midnight Study',
    excerpt:
      'Matte midnight teal plaster frames built-in walnut joinery and a deep bouclé reading chair.',
    ctaLabel: 'Explore Seating',
    filterTag: 'Chairs',
    featured: false,
    image: 'assets/images/insp-midnight.jpg',
    alt: 'Moody midnight teal plaster study corner with walnut shelves and cream bouclé chair',
    paragraphs: [
      'Tucked beside a courtyard window, this compact reading alcove demonstrates how saturated mineral pigment can make a small room feel expansive rather than enclosed. Deep matte teal limewash absorbs glare and frames the warm grain of built-in walnut shelving.',
      'A plush bouclé lounge chair draped with a terracotta wool throw anchors the corner, paired with a sculptural walnut side table and an articulated brass reading lamp that shifts effortlessly between dusk and night.'
    ]
  },
  {
    id: 'limewash-and-stoneware',
    label: 'STORY 03 · MORNING LIGHT',
    title: 'Limewash & Stoneware',
    excerpt:
      'Softened linen drapery and hand-finished oak create a calm rhythm for unhurried mornings.',
    ctaLabel: 'Explore Tables',
    filterTag: 'Tables',
    featured: false,
    image: 'assets/images/insp-limewash.jpg',
    alt: 'Sunlit limewash dining room with sheer linen curtains and solid oak dining table',
    paragraphs: [
      'When morning sun filters through floor-to-ceiling Belgian linen sheers, even the simplest objects take on quiet ceremony. This dining room celebrates restraint: solid white oak, woven paper cord, and hand-thrown stoneware.',
      'By keeping silhouettes low and unadorned, the space remains effortlessly adaptable—shifting from solitary morning coffee to intimate weekend dinners without altering a single element.'
    ]
  }
];
