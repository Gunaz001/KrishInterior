export const SITE_CONFIG = {
  name: "KRISH INTERIOR & DESIGNER",
  shortName: "Krish Interior",
  tagline: "Modular Kitchen & Interior Design",
  phone: "+91 98416 72244",
  phoneHref: "tel:+919841672244",
  email: "krishinterior01@gmail.com",
  emailHref: "mailto:krishinterior01@gmail.com",
  website: "www.krishinterior.in",
  websiteUrl: "https://www.krishinterior.in",
  address: "No.189, 9th Street, Samayapuram, Karambakkam, Porur, Chennai – 600116",
  addressShort: "Porur, Chennai – 600116",
  mapsUrl:
    "https://maps.google.com/?q=No.189,+9th+Street,+Samayapuram,+Karambakkam,+Porur,+Chennai+600116",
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

type CategorySeed = {
  category: Exclude<ProjectCategory, "All">;
  prefix: string;
  items: Array<{
    title: string;
    subtitle: string;
    scope: string;
    image: string;
    objectPosition?: string;
    description: string;
  }>;
};

const CATEGORY_SEEDS: CategorySeed[] = [
  {
    category: "Modular Kitchens",
    prefix: "mk",
    items: [
      {
        title: "Chennai Champagne Modular Kitchen",
        subtitle: "Anti-Termite WPC & Teakwood Accents",
        scope: "L-Shaped Modular Kitchen with Loft Covering",
        image: "/images/indian-kitchen-1.jpg",
        description:
          "Handleless champagne-beige cabinetry paired with a sleek black chimney, tall pantry storage, and seamless loft covering built in anti-termite WPC.",
      },
      {
        title: "The Monolith Culinary Island",
        subtitle: "Honed Travertine & Matte Sand Cabinetry",
        scope: "Island Modular Kitchen & Concealed Appliances",
        image: "/images/project-kitchen.jpg",
        description:
          "A sculptural modular kitchen uniting matte handleless joinery, a waterfall travertine island, and warm under-cabinet cove lighting.",
      },
      {
        title: "WPC Waterproof Parallel Kitchen",
        subtitle: "Moisture-Proof WPC & Quartz Countertop",
        scope: "WPC Kitchen with Soft-Close Hardware",
        image: "/images/indian-kitchen-1.jpg",
        objectPosition: "left center",
        description:
          "Engineered for Indian cooking with 100% waterproof WPC carcasses, anti-termite finish, and ergonomic work-triangle planning.",
      },
      {
        title: "Porur Villa Open Kitchen & Dining",
        subtitle: "Fluted Walnut & Limestone Counter",
        scope: "Open-Plan Kitchen & Dining Transition",
        image: "/images/about-studio.jpg",
        description:
          "Seamless culinary and dining architecture framed by fluted warm timber cabinetry and diffused natural daylight.",
      },
      {
        title: "Gourmet U-Shaped WPC Kitchen",
        subtitle: "Matte Ivory Laminate & Brushed Bronze",
        scope: "Full-Height Pantry & Corner Carousel Units",
        image: "/images/project-kitchen.jpg",
        objectPosition: "right center",
        description:
          "Maximized storage efficiency featuring corner pull-outs, tall appliance towers, and warm LED task illumination.",
      },
      {
        title: "Contemporary South Indian Wet & Dry Kitchen",
        subtitle: "Granite Prep Zone & Acrylic Fronts",
        scope: "Dual-Zone Modular Kitchen Architecture",
        image: "/images/indian-kitchen-1.jpg",
        objectPosition: "right center",
        description:
          "Thoughtfully zoned for heavy daily cooking and effortless entertaining, backed by our 5-year warranty.",
      },
      {
        title: "Minimalist Sand-Beige Galley Kitchen",
        subtitle: "Concealed Chimney & Overhead Lofts",
        scope: "Compact Apartment Modular Kitchen",
        image: "/images/project-kitchen.jpg",
        objectPosition: "left center",
        description:
          "Clean horizontal lines and floor-to-ceiling loft covering optimize every inch of urban apartment kitchens.",
      },
      {
        title: "Teak & Travertine Breakfast Counter",
        subtitle: "Custom Millwork & Pendant Lighting",
        scope: "Kitchen Peninsula & Bar Seating",
        image: "/images/about-studio.jpg",
        objectPosition: "top center",
        description:
          "A warm architectural breakfast bar crafted from natural stone and fluted wood for casual family mornings.",
      },
      {
        title: "Architectural Cove-Lit Kitchen Suite",
        subtitle: "Gypsum False Ceiling & Recessed LEDs",
        scope: "Kitchen Lighting & Ceiling Integration",
        image: "/images/philosophy-banner.jpg",
        description:
          "Layered warm architectural lighting paired with precision stone and timber joinery.",
      },
      {
        title: "Heritage Villa Culinary Studio",
        subtitle: "Warm Ivory Cabinets & Brass Hardware",
        scope: "Turnkey Luxury Modular Kitchen",
        image: "/images/hero-interior.jpg",
        objectPosition: "right center",
        description:
          "An airy, sunlit culinary extension designed to blend effortlessly with expansive living spaces.",
      },
      {
        title: "Bespoke WPC Tall Pantry Wall",
        subtitle: "Anti-Termite Engineered Joinery",
        scope: "Concealed Pantry & Oven Tower",
        image: "/images/project-kitchen.jpg",
        objectPosition: "center bottom",
        description:
          "Floor-to-ceiling storage wall housing built-in ovens, pull-out larders, and concealed utility drawers.",
      },
    ],
  },
  {
    category: "Residential Interiors",
    prefix: "res",
    items: [
      {
        title: "Sacred Teakwood Pooja Room & Foyer",
        subtitle: "CNC-Carved Teak Jali & Backlit Marble",
        scope: "Bespoke Indian Pooja Room Architecture",
        image: "/images/indian-pooja.jpg",
        description:
          "A serene contemporary Indian pooja sanctuary featuring intricately carved teakwood jali doors, brass bells, and halo-lit white marble.",
      },
      {
        title: "The Limestone Atrium Residence",
        subtitle: "Double-Height Volume & Staircase Lift Ready",
        scope: "Complete Turnkey Villa Interior",
        image: "/images/project-residential.jpg",
        description:
          "A cohesive luxury residence anchored by a cantilevered stone staircase, bronze-framed glazing, and fluid spatial transitions.",
      },
      {
        title: "Porur Contemporary Family Residence",
        subtitle: "Warm Ivory Travertine & Fluted Oak",
        scope: "Full Home Interior & False Ceiling",
        image: "/images/hero-interior.jpg",
        description:
          "Sunlit architectural interiors uniting custom false ceilings, natural stone floors, and bespoke furniture.",
      },
      {
        title: "Fluted Walnut Dining & Living Hall",
        subtitle: "Custom Joinery & Travertine Table",
        scope: "Open-Plan Residential Interior",
        image: "/images/about-studio.jpg",
        description:
          "Refined spatial continuity between dining and living zones with custom anti-termite wood cabinetry.",
      },
      {
        title: "Master Suite with Loft Covering",
        subtitle: "Full-Height Wardrobes & Gypsum Ceiling",
        scope: "Residential Bedroom & Storage Suite",
        image: "/images/indian-bedroom.jpg",
        description:
          "Floor-to-ceiling wardrobes and seamless loft covering finished in matte sand-beige and warm teak.",
      },
      {
        title: "WPC Designer Entrance & Doors",
        subtitle: "Termite-Proof WPC Doors & Stone Cladding",
        scope: "Foyer Architecture & WPC Door Series",
        image: "/images/indian-pooja.jpg",
        objectPosition: "left center",
        description:
          "Durable, moisture-resistant WPC doors and architectural timber paneling crafted for timeless first impressions.",
      },
      {
        title: "Duplex Villa Staircase & Lift Core",
        subtitle: "Limestone Treads & Integrated Home Lift",
        scope: "Staircase Detailing & Staircase Lift",
        image: "/images/project-residential.jpg",
        objectPosition: "left center",
        description:
          "Sculptural vertical circulation combining architectural stone steps with discreet residential staircase lift integration.",
      },
      {
        title: "Serene Courtyard Living Pavilion",
        subtitle: "Limewash Plaster & Smoked Oak",
        scope: "Villa Living & Entertainment Lounge",
        image: "/images/project-living.jpg",
        description:
          "An inviting family gathering space layered with natural textiles, warm cove lighting, and custom millwork.",
      },
      {
        title: "Chennai Luxury Modular Kitchen Wing",
        subtitle: "WPC Cabinetry & Quartz Island",
        scope: "Residential Kitchen & Utility Design",
        image: "/images/indian-kitchen-1.jpg",
        description:
          "High-performance Indian modular kitchen designed for effortless daily rituals and 5-year peace of mind.",
      },
      {
        title: "Minimalist Stone & Timber Passage",
        subtitle: "Architectural Louvers & Daylight Play",
        scope: "Corridor & Feature Wall Architecture",
        image: "/images/philosophy-banner.jpg",
        description:
          "Poetic shadow play across honed travertine and vertical oak louvers connecting private rooms.",
      },
      {
        title: "Quietude Guest Bedroom Suite",
        subtitle: "Fluted Oak Paneling & Bronze Sconces",
        scope: "Guest Suite & Custom Wardrobe",
        image: "/images/project-bedroom.jpg",
        description:
          "Calm architectural proportions and tactile linen finishes create a boutique hospitality feel at home.",
      },
    ],
  },
  {
    category: "Living Rooms",
    prefix: "liv",
    items: [
      {
        title: "Sunlit Travertine Grand Living",
        subtitle: "Floor-to-Ceiling Glazing & Fluted Oak",
        scope: "Luxury Villa Living Room",
        image: "/images/hero-interior.jpg",
        description:
          "Expansive natural light across ivory travertine floors, oatmeal linen seating, and custom oak wall paneling.",
      },
      {
        title: "Serene Horizon Living Room",
        subtitle: "Limewash Plaster & Recessed False Ceiling",
        scope: "Living Room Architecture & Cove Lighting",
        image: "/images/project-living.jpg",
        description:
          "An intimate contemporary living room balanced by curved bouclé seating, smoked oak flooring, and muted bronze.",
      },
      {
        title: "Living & Pooja Foyer Ensemble",
        subtitle: "Carved Teakwood Jali & Marble Floor",
        scope: "Indian Living Room & Pooja Integration",
        image: "/images/indian-pooja.jpg",
        description:
          "A harmonious Indian home foyer transitioning gracefully from a bespoke carved pooja room into the main living lounge.",
      },
      {
        title: "Double-Height Villa Living Atrium",
        subtitle: "Cantilevered Staircase & Bronze Glazing",
        scope: "Duplex Living Space Design",
        image: "/images/project-residential.jpg",
        description:
          "Dramatic vertical volume softened by warm plaster walls and tailored minimalist seating.",
      },
      {
        title: "Warm Walnut Living-Dining Lounge",
        subtitle: "Fluted Millwork & Sculptural Lighting",
        scope: "Open Living & Dining Architecture",
        image: "/images/about-studio.jpg",
        description:
          "Designed for effortless Indian hospitality with generous circulation and bespoke walnut cabinetry.",
      },
      {
        title: "Architectural Cove-Lit Drawing Room",
        subtitle: "Gypsum False Ceiling & Travertine Plinths",
        scope: "Formal Drawing Room Interior",
        image: "/images/project-living.jpg",
        objectPosition: "left center",
        description:
          "Layered gypsum false ceiling with concealed warm LED coves framing a serene formal seating area.",
      },
      {
        title: "Minimalist Stone Gallery Lounge",
        subtitle: "Honed Travertine & Oak Louvers",
        scope: "Feature Wall & Seating Alcove",
        image: "/images/philosophy-banner.jpg",
        description:
          "A quiet architectural corner celebrating natural light, carved stone, and vertical timber rhythm.",
      },
      {
        title: "Contemporary Chennai Apartment Lounge",
        subtitle: "Custom TV Console & Wall Panelling",
        scope: "Turnkey Apartment Living Room",
        image: "/images/hero-interior.jpg",
        objectPosition: "left center",
        description:
          "Tailored storage consoles and warm neutral finishes that expand visual space in urban apartments.",
      },
      {
        title: "Boutique Hospitality Inspired Living",
        subtitle: "Curved Stone & Vertical Timber Slats",
        scope: "Statement Living & Bar Lounge",
        image: "/images/project-commercial.jpg",
        description:
          "Sculptural stone forms and warm vertical slats bring resort-grade calm into residential entertaining.",
      },
      {
        title: "Monolith Plinth Living Sanctuary",
        subtitle: "Hand-Knotted Wool Rug & Charcoal Accents",
        scope: "Bespoke Furniture & Styling",
        image: "/images/project-living.jpg",
        objectPosition: "right center",
        description:
          "Balanced contrast between deep charcoal armchairs and warm ivory travertine surfaces.",
      },
      {
        title: "Sun-Drenched Verandah Living",
        subtitle: "Sheer Linen Drapery & Natural Stone",
        scope: "Indoor-Outdoor Living Transition",
        image: "/images/hero-interior.jpg",
        objectPosition: "right center",
        description:
          "Soft filtered Chennai daylight illuminates custom upholstery and natural stone textures.",
      },
    ],
  },
  {
    category: "Bedrooms",
    prefix: "bed",
    items: [
      {
        title: "Chennai Luxury Master Suite & Wardrobe",
        subtitle: "Fluted Teak, Gold Inlay & Loft Covering",
        scope: "Master Bedroom, Wardrobe & False Ceiling",
        image: "/images/indian-bedroom.jpg",
        description:
          "Contemporary Indian master bedroom featuring floor-to-ceiling matte sand wardrobes, seamless loft covering, and cove-lit gypsum false ceiling.",
      },
      {
        title: "Quietude Master Bedroom",
        subtitle: "Fluted Oak & Honed Stone Headboard",
        scope: "Master Suite & Custom Millwork",
        image: "/images/project-bedroom.jpg",
        description:
          "A restorative private suite defined by vertical timber rhythm, custom upholstered headboard, and muted bronze sconces.",
      },
      {
        title: "Anti-Termite Sliding Wardrobe Suite",
        subtitle: "Full-Height WPC & Matte Laminate",
        scope: "Walk-in Wardrobe & Loft Storage",
        image: "/images/indian-bedroom.jpg",
        objectPosition: "right center",
        description:
          "Precision-engineered sliding wardrobes with integrated loft covering and soft-close internal organizers.",
      },
      {
        title: "Warm Ivory Sanctuary Bedroom",
        subtitle: "Layered Linen & Diffused Morning Light",
        scope: "Complete Bedroom Styling & Joinery",
        image: "/images/project-bedroom.jpg",
        objectPosition: "left center",
        description:
          "Soft morning daylight filtered through sheer drapery highlights tactile oak and limestone finishes.",
      },
      {
        title: "Gypsum Cove-Lit Master Retreat",
        subtitle: "Perimeter False Ceiling & Warm LEDs",
        scope: "Ceiling Architecture & Lighting Design",
        image: "/images/indian-bedroom.jpg",
        objectPosition: "top center",
        description:
          "Glare-free indirect false ceiling illumination engineered for deep evening relaxation.",
      },
      {
        title: "Executive Guest Suite",
        subtitle: "Smoked Walnut & Acoustic Paneling",
        scope: "Guest Bedroom & Study Nook",
        image: "/images/project-office.jpg",
        description:
          "A refined multi-functional suite pairing warm walnut millwork with quiet architectural geometry.",
      },
      {
        title: "Fluted Timber Feature Wall Suite",
        subtitle: "Vertical Oak Slats & Travertine",
        scope: "Custom Headboard Wall & Side Tables",
        image: "/images/project-bedroom.jpg",
        objectPosition: "right center",
        description:
          "Floating oak nightstands and sculptural stone accents maintain an uncluttered, airy floor plan.",
      },
      {
        title: "Minimalist Stone & Linen Bedroom",
        subtitle: "Neutral Palette & Tactile Fabrics",
        scope: "Residential Bedroom Interior",
        image: "/images/about-studio.jpg",
        objectPosition: "bottom center",
        description:
          "Understated luxury built on honest natural materials and serene spatial balance.",
      },
      {
        title: "Contemporary Villa Parents' Suite",
        subtitle: "Ergonomic Access & Warm Lighting",
        scope: "Accessible Luxury Bedroom Design",
        image: "/images/indian-bedroom.jpg",
        objectPosition: "left center",
        description:
          "Thoughtfully proportioned clearances, anti-slip stone flooring, and intuitive bedside controls.",
      },
      {
        title: "Architectural Louvered Suite",
        subtitle: "Warm Oak Louvers & Daylight Control",
        scope: "Bespoke Bedroom Architecture",
        image: "/images/philosophy-banner.jpg",
        description:
          "Architectural timber louvers modulate sunlight while adding rich visual texture.",
      },
      {
        title: "Boutique Residence Master Suite",
        subtitle: "Italian Marble & Custom Upholstery",
        scope: "Turnkey Master Bedroom",
        image: "/images/hero-interior.jpg",
        objectPosition: "center bottom",
        description:
          "Seamless material continuity from floor to ceiling, crafted with our 5-year quality assurance.",
      },
    ],
  },
  {
    category: "Commercial Interiors",
    prefix: "com",
    items: [
      {
        title: "Travertine Reception Gallery",
        subtitle: "Curved Monolith Counter & Timber Slats",
        scope: "Commercial Reception & Hospitality Lounge",
        image: "/images/project-commercial.jpg",
        description:
          "A welcoming commercial interior anchored by a curved travertine reception counter, warm acoustic timber slats, and indirect lighting.",
      },
      {
        title: "Luxury Retail & Design Atelier",
        subtitle: "Sculptural Stone & Bronze Detailing",
        scope: "Flagship Showroom Architecture",
        image: "/images/philosophy-banner.jpg",
        description:
          "Gallery-grade material restraint that lets products and craftsmanship take center stage.",
      },
      {
        title: "Double-Height Corporate Atrium",
        subtitle: "Limestone Staircase & Glass Facade",
        scope: "Commercial Lobby & Circulation",
        image: "/images/project-residential.jpg",
        description:
          "An impressive commercial arrival experience defined by natural daylight and architectural clarity.",
      },
      {
        title: "Boutique Hospitality Lounge",
        subtitle: "Bespoke Seating & Warm Cove Ceiling",
        scope: "Client Waiting & VIP Lounge",
        image: "/images/project-living.jpg",
        description:
          "Elevated guest comfort combining residential warmth with commercial-grade material durability.",
      },
      {
        title: "Executive Client Consultation Suite",
        subtitle: "Walnut Millwork & Acoustic Glass",
        scope: "Commercial Consultation Room",
        image: "/images/project-office.jpg",
        description:
          "Private, acoustically balanced meeting space designed for high-trust client conversations.",
      },
      {
        title: "Curved Stone Concierge Desk",
        subtitle: "Honed Travertine & Indirect Lighting",
        scope: "Custom Commercial Millwork",
        image: "/images/project-commercial.jpg",
        objectPosition: "left center",
        description:
          "Precision stone fabrication paired with concealed functional storage for reception teams.",
      },
      {
        title: "Fine Dining & Café Interior",
        subtitle: "Fluted Walnut & Sculptural Pendants",
        scope: "Hospitality Dining Space",
        image: "/images/about-studio.jpg",
        description:
          "Intimate warm lighting and tactile timber finishes crafted for memorable dining atmospheres.",
      },
      {
        title: "Architectural Showroom Pavilion",
        subtitle: "Expansive Glazing & Travertine Floors",
        scope: "Experience Center Interior",
        image: "/images/hero-interior.jpg",
        description:
          "An open, luminous showcase environment designed for effortless visitor flow.",
      },
      {
        title: "Bespoke Commercial Display Wall",
        subtitle: "Vertical Timber & Bronze Trim",
        scope: "Retail Feature Architecture",
        image: "/images/project-commercial.jpg",
        objectPosition: "right center",
        description:
          "Integrated display lighting and anti-termite engineered timber slats for lasting commercial appeal.",
      },
      {
        title: "Wellness & Spa Reception Suite",
        subtitle: "Carved Timber Jali & Soft Halo Light",
        scope: "Boutique Wellness Interior",
        image: "/images/indian-pooja.jpg",
        description:
          "Tranquil Indian architectural motifs reimagined for serene contemporary wellness spaces.",
      },
      {
        title: "Commercial Pantry & Break Lounge",
        subtitle: "WPC Cabinetry & Waterfall Island",
        scope: "Corporate Hospitality Pantry",
        image: "/images/project-kitchen.jpg",
        description:
          "Durable, easy-to-maintain WPC modular pantry engineered for busy commercial studios.",
      },
    ],
  },
  {
    category: "Office Spaces",
    prefix: "off",
    items: [
      {
        title: "Walnut & Bronze Executive Suite",
        subtitle: "Monolithic Desk & Acoustic Ceiling Slats",
        scope: "Director Cabin & Custom Shelving",
        image: "/images/project-office.jpg",
        description:
          "A calm, high-focus executive office pairing a sculpted smoked walnut desk with stone-and-bronze shelving and acoustic timber louvers.",
      },
      {
        title: "Architectural Reception & Lobby",
        subtitle: "Curved Travertine & Timber Acoustics",
        scope: "Corporate Office Reception",
        image: "/images/project-commercial.jpg",
        description:
          "Sets an immediate tone of architectural precision and refined brand identity for visiting clients.",
      },
      {
        title: "Glass-Partitioned Leadership Cabin",
        subtitle: "Slender Matte Black Frames & Daylight",
        scope: "Executive Workspace Partitioning",
        image: "/images/project-office.jpg",
        objectPosition: "left center",
        description:
          "Acoustic glass partitions preserve visual openness and natural light while ensuring complete privacy.",
      },
      {
        title: "Boardroom & Collaboration Lounge",
        subtitle: "Fluted Walnut & Sculptural Lighting",
        scope: "Conference Room Interior",
        image: "/images/about-studio.jpg",
        description:
          "A warm, distraction-free meeting environment tailored for strategic discussions.",
      },
      {
        title: "Minimalist Architectural Studio",
        subtitle: "Travertine Surfaces & Warm Timber",
        scope: "Creative Workspace Design",
        image: "/images/philosophy-banner.jpg",
        description:
          "Clean geometric lines and natural light foster focus, clarity, and creative energy.",
      },
      {
        title: "Executive Built-In Library Wall",
        subtitle: "Warm Stone & Brushed Bronze Shelving",
        scope: "Custom Office Millwork",
        image: "/images/project-office.jpg",
        objectPosition: "right center",
        description:
          "Floor-to-ceiling integrated shelving engineered in anti-termite wood with concealed cable management.",
      },
      {
        title: "Corporate Breakout & Coffee Bar",
        subtitle: "Matte Sand Cabinetry & Stone Counter",
        scope: "Office Pantry & Breakout Zone",
        image: "/images/project-kitchen.jpg",
        description:
          "A hospitality-inspired office pantry encouraging informal team collaboration.",
      },
      {
        title: "Boutique Office Waiting Lounge",
        subtitle: "Bouclé Seating & Cove-Lit Ceiling",
        scope: "Client Reception Lounge",
        image: "/images/project-living.jpg",
        description:
          "Refined comfort and understated palette welcoming partners and guests.",
      },
      {
        title: "Double-Height Studio Atrium",
        subtitle: "Sculptural Staircase & Natural Light",
        scope: "Multi-Level Office Interior",
        image: "/images/project-residential.jpg",
        description:
          "Connecting two workspace floors with an architectural stone staircase and open gallery.",
      },
      {
        title: "Sunlit Open-Plan Workspace",
        subtitle: "Acoustic False Ceiling & Stone Floors",
        scope: "Turnkey Corporate Interior",
        image: "/images/hero-interior.jpg",
        description:
          "Balanced daylighting and acoustic comfort for productive contemporary teams.",
      },
      {
        title: "WPC Executive Door & Cabin Entry",
        subtitle: "Moisture-Proof WPC & Matte Hardware",
        scope: "Office Doors & Partition Finishes",
        image: "/images/project-office.jpg",
        objectPosition: "center bottom",
        description:
          "Precision-fitted WPC doors and acoustic seals built for enduring daily commercial use.",
      },
    ],
  },
];

export const FEATURED_PROJECTS: ProjectItem[] = CATEGORY_SEEDS.flatMap((seed) =>
  seed.items.map((item, idx) => ({
    id: `${seed.prefix}-${idx + 1}`,
    category: seed.category,
    ...item,
  }))
);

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
    title: "Pooja Room & Staircase Lift Solutions",
    summary:
      "Bespoke carved teakwood pooja rooms and seamlessly integrated residential staircase lifts engineered for modern Indian homes.",
    deliverables: "Custom Pooja Units, Teak Jali & Staircase Lift Integration",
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
