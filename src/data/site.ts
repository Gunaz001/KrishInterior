export const SITE_CONFIG = {
  name: "KRISH INTERIOR & DESIGNER",
  shortName: "Krish Interior",
  tagline: "Modular Kitchen & Interior Design",
  phone: "+91 98416 72244",
  phoneHref: "tel:+919841672244",
  email: "krishinterior01@gmail.com",
  emailHref: "mailto:krishinterior01@gmail.com",
  address:
    "No.189/2ab, 3rd cross street, Kandasamy nagar, Porur - 600116",
  addressLines: [
    "No.189/2ab, 3rd cross street",
    "Kandasamy nagar",
    "Porur - 600116",
  ],
  landmark: "Landmark : Samayapuram 9th street back side to jockey showroom",
  addressShort: "Porur, Chennai – 600116",
  mapsUrl:
    "https://www.google.com/maps/@13.0421785,80.1507383,36a,90y,88.06h,92.95t/data=!3m7!1e1!3m5!1saIrD_AMI0VdfcsHPYLoaKQ!2e0!6shttps:%2F%2Fstreetviewpixels-pa.clients6.google.com%2Fv1%2Fthumbnail%3Fcb_client%3Dmaps_sv.tactile%26w%3D900%26h%3D600%26pitch%3D-2.954380901852261%26panoid%3DaIrD_AMI0VdfcsHPYLoaKQ%26yaw%3D88.05972912788123!7i16384!8i8192?hl=en&entry=ttu&g_ep=EgoyMDI2MTIwMi4wIKXMDSoASAFQAw%3D%3D",
} as const;

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Services", href: "#services" },
  { label: "Contact", href: "#contact" },
] as const;

export type ProjectCategory =
  | "All"
  | "Modular Kitchens"
  | "Residential Interiors"
  | "Living Rooms"
  | "Bedrooms"
  | "Commercial Interiors"
  | "Office Spaces";

export interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, "All">;
  subtitle: string;
  scope: string;
  image: string;
  objectPosition?: string;
  description: string;
}

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  "All",
  "Modular Kitchens",
  "Residential Interiors",
  "Living Rooms",
  "Bedrooms",
  "Commercial Interiors",
  "Office Spaces",
];

const PROJECT_SEEDS: Array<Omit<ProjectItem, "id">> = [
  {
    category: "Modular Kitchens",
    title: "Chennai Champagne Modular Kitchen",
    subtitle: "Anti-Termite WPC & Teakwood Accents",
    scope: "L-Shaped Modular Kitchen with Loft Covering",
    image: "/images/indian-kitchen-1.jpg",
    description:
      "Handleless champagne-beige cabinetry paired with a sleek black chimney, tall pantry storage, and seamless loft covering built in anti-termite WPC.",
  },
  {
    category: "Modular Kitchens",
    title: "The Monolith Culinary Island",
    subtitle: "Honed Travertine & Matte Sand Cabinetry",
    scope: "Island Modular Kitchen & Concealed Appliances",
    image: "/images/project-kitchen.jpg",
    description:
      "A sculptural modular kitchen uniting matte handleless joinery, a waterfall travertine island, and warm under-cabinet cove lighting.",
  },
  {
    category: "Modular Kitchens",
    title: "Gourmet L-Shaped WPC Kitchen",
    subtitle: "Glossy Laminate & Quartz Countertop",
    scope: "Full-Height Pantry & Corner Storage Units",
    image: "/images/kitchen-lshape.jpg",
    description:
      "Maximised storage efficiency with corner pull-outs, tall appliance towers, and warm LED task illumination, backed by our 5-year warranty.",
  },
  {
    category: "Residential Interiors",
    title: "Sacred Teakwood Pooja Room & Foyer",
    subtitle: "CNC-Carved Teak Jali & Backlit Marble",
    scope: "Bespoke Indian Pooja Room Architecture",
    image: "/images/indian-pooja.jpg",
    description:
      "A serene contemporary Indian pooja sanctuary featuring intricately carved teakwood jali doors, brass bells, and halo-lit white marble.",
  },
  {
    category: "Residential Interiors",
    title: "The Limestone Atrium Residence",
    subtitle: "Double-Height Architectural Volume",
    scope: "Complete Turnkey Villa Interior",
    image: "/images/project-residential.jpg",
    description:
      "A cohesive luxury residence anchored by a cantilevered stone staircase, bronze-framed glazing, and fluid spatial transitions.",
  },
  {
    category: "Residential Interiors",
    title: "Fluted Walnut Dining & Living Hall",
    subtitle: "Custom Joinery & Travertine Table",
    scope: "Open-Plan Residential Interior",
    image: "/images/about-studio.jpg",
    description:
      "Refined spatial continuity between dining and living zones with custom anti-termite wood cabinetry.",
  },
  {
    category: "Living Rooms",
    title: "Sunlit Travertine Grand Living",
    subtitle: "Floor-to-Ceiling Glazing & Fluted Oak",
    scope: "Luxury Villa Living Room",
    image: "/images/hero-interior.jpg",
    description:
      "Expansive natural light across ivory travertine floors, oatmeal linen seating, and custom oak wall paneling.",
  },
  {
    category: "Living Rooms",
    title: "Serene Horizon Living Room",
    subtitle: "Limewash Plaster & Recessed False Ceiling",
    scope: "Living Room Architecture & Cove Lighting",
    image: "/images/project-living.jpg",
    description:
      "An intimate contemporary living room balanced by curved bouclé seating, smoked oak flooring, and muted bronze.",
  },
  {
    category: "Living Rooms",
    title: "Emerald & Brass Drawing Room",
    subtitle: "Fluted Wood & Backlit Marble Feature Wall",
    scope: "Formal Drawing Room Interior",
    image: "/images/living-drawing-room.jpg",
    description:
      "Rich emerald velvet seating, brass accents, and a backlit marble feature wall beneath a coffered ceiling.",
  },
  {
    category: "Bedrooms",
    title: "Chennai Luxury Master Suite & Wardrobe",
    subtitle: "Fluted Teak, Gold Inlay & Loft Covering",
    scope: "Master Bedroom, Wardrobe & False Ceiling",
    image: "/images/indian-bedroom.jpg",
    description:
      "Contemporary Indian master bedroom with floor-to-ceiling matte sand wardrobes, seamless loft covering, and a cove-lit gypsum false ceiling.",
  },
  {
    category: "Bedrooms",
    title: "Quietude Master Bedroom",
    subtitle: "Fluted Oak & Honed Stone Headboard",
    scope: "Master Suite & Custom Millwork",
    image: "/images/project-bedroom.jpg",
    description:
      "A restorative private suite defined by vertical timber rhythm, a custom upholstered headboard, and muted bronze sconces.",
  },
  {
    category: "Commercial Interiors",
    title: "Travertine Reception Gallery",
    subtitle: "Curved Monolith Counter & Timber Slats",
    scope: "Commercial Reception & Hospitality Lounge",
    image: "/images/project-commercial.jpg",
    description:
      "A welcoming commercial interior anchored by a curved travertine reception counter, warm acoustic timber slats, and indirect lighting.",
  },
  {
    category: "Commercial Interiors",
    title: "Luxury Retail & Design Atelier",
    subtitle: "Sculptural Stone & Bronze Detailing",
    scope: "Flagship Showroom Architecture",
    image: "/images/philosophy-banner.jpg",
    description:
      "Gallery-grade material restraint that lets products and craftsmanship take center stage.",
  },
  {
    category: "Bedrooms",
    title: "Walnut & Olive Guest Suite",
    subtitle: "Fluted Walnut Paneling & Brass Sconces",
    scope: "Guest Bedroom, Wardrobe & Loft Storage",
    image: "/images/bedroom-guest.jpg",
    description:
      "Dark fluted walnut paneling, olive linen bedding, floating bedside tables, and a floor-to-ceiling wardrobe with loft cabinets.",
  },
  {
    category: "Commercial Interiors",
    title: "Contemporary Cafe & Dining",
    subtitle: "Leather Booths & Fluted Wood",
    scope: "Hospitality Interior & Lighting Design",
    image: "/images/commercial-cafe.jpg",
    description:
      "Cognac leather booth seating, smoked-glass pendants, and warm brick and wood textures for an inviting dining atmosphere.",
  },
  {
    category: "Commercial Interiors",
    title: "Minimalist Retail Showroom",
    subtitle: "Oak Display Shelving & Track Lighting",
    scope: "Retail Showroom Interior",
    image: "/images/commercial-showroom.jpg",
    description:
      "Recessed oak display shelves, a travertine display table, and warm track lighting that put the products first.",
  },
  {
    category: "Office Spaces",
    title: "Open-Plan Corporate Workspace",
    subtitle: "Acoustic Baffles & Glass Partitions",
    scope: "Turnkey Corporate Office Interior",
    image: "/images/office-open-plan.jpg",
    description:
      "Oak workstations, acoustic ceiling baffles, black-framed glass meeting rooms, and warm wood wall slats.",
  },
  {
    category: "Office Spaces",
    title: "Office Pantry & Breakout Lounge",
    subtitle: "Modular Cabinetry & High Table",
    scope: "Corporate Pantry & Breakout Zone",
    image: "/images/office-pantry.jpg",
    description:
      "A hospitality-inspired pantry with modular cabinets and a high table to encourage informal team collaboration.",
  },
  {
    category: "Office Spaces",
    title: "Walnut & Bronze Executive Suite",
    subtitle: "Monolithic Desk & Acoustic Ceiling Slats",
    scope: "Director Cabin & Custom Shelving",
    image: "/images/project-office.jpg",
    description:
      "A calm, high-focus executive office pairing a sculpted walnut desk with stone-and-bronze shelving and acoustic timber louvers.",
  },
];

export const FEATURED_PROJECTS: ProjectItem[] = PROJECT_SEEDS.map((item, idx) => ({
  id: `project-${idx + 1}`,
  ...item,
}));

export interface ServiceItem {
  number: string;
  title: string;
  summary: string;
  deliverables: string;
}

export const SERVICES: ServiceItem[] = [
  {
    number: "01",
    title: "Complete Interior Design",
    summary:
      "End-to-end architectural interior design from initial spatial concept through material curation, execution, and final styling.",
    deliverables: "Concept, 3D Visualization, Millwork & Turnkey Delivery",
  },
  {
    number: "02",
    title: "Residential Interior Design",
    summary:
      "Tailored living environments for apartments, villas, and independent homes designed around comfort, proportion, and daily rituals.",
    deliverables: "Living, Dining, Bedrooms, Pooja Room & Wardrobes",
  },
  {
    number: "03",
    title: "Commercial Interior Design",
    summary:
      "Distinctive commercial, retail, and hospitality spaces that elevate brand presence while optimizing circulation and durability.",
    deliverables: "Brand Spatial Strategy, Reception, Lounges & Detailing",
  },
  {
    number: "04",
    title: "Modular Kitchen & WPC Kitchen",
    summary:
      "Precision-engineered modular and waterproof WPC kitchens combining ergonomic work triangles, anti-termite wood, and 5-year warranty.",
    deliverables: "Layout Engineering, WPC Cabinetry, Loft Covering & Lighting",
  },
  {
    number: "05",
    title: "Space Planning",
    summary:
      "Intelligent spatial layouts that maximize natural light, movement flow, storage efficiency, and structural harmony.",
    deliverables: "2D Architectural Plans, Zoning & Circulation Studies",
  },
  {
    number: "06",
    title: "Wardrobes, Loft Covering & WPC Doors",
    summary:
      "Floor-to-ceiling wardrobes, seamless loft coverings, and termite-resistant WPC doors crafted to your exact dimensions.",
    deliverables: "Sliding Wardrobes, Loft Storage & WPC Door Systems",
  },
  {
    number: "07",
    title: "False Ceiling & Lighting Design",
    summary:
      "Layered gypsum false ceilings and architectural lighting schemes crafted to sculpt surfaces and enhance mood.",
    deliverables: "Gypsum False Ceiling, Cove Lighting & Accent Fixtures",
  },
  {
    number: "08",
    title: "Pooja Room & Custom Interior Solutions",
    summary:
      "Bespoke carved teakwood pooja rooms, CNC jali panels, and made-to-measure interior joinery crafted for modern Indian homes.",
    deliverables: "Custom Pooja Units, Teak Jali & Bespoke Millwork",
  },
];

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: "01",
    title: "Consultation",
    description:
      "Understanding your lifestyle, spatial aspirations, functional needs, and site conditions through an in-depth discovery session.",
  },
  {
    number: "02",
    title: "Concept & Planning",
    description:
      "Establishing spatial zoning, circulation flow, architectural mood boards, and a cohesive material direction.",
  },
  {
    number: "03",
    title: "Design Development",
    description:
      "Translating the concept into detailed drawings, 3D perspectives, modular kitchen specifications, and lighting layouts.",
  },
  {
    number: "04",
    title: "Execution",
    description:
      "Precision fabrication, site supervision, carpentry, and finishing managed with strict attention to alignment and quality.",
  },
  {
    number: "05",
    title: "Final Handover",
    description:
      "Comprehensive quality inspection, final styling, and seamless handover of a timeless space backed by our 5-year warranty.",
  },
];
