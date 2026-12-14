export type ProjectCategory =
  | "2D Animation"
  | "3D Animation"
  | "Brand Motion"
  | "Compositing";

export interface VideoItem {
  id: string;
  client: string;
  title: string;
  categories: ProjectCategory[];
  year: string;
  duration: string;
  img: string;
  vimeoId: string;
  vimeoUrl: string;
  summary: string;
  role: string;
  /** Desktop 12-column editorial span when viewing "All" */
  gridSpan?: "wide" | "narrow" | "half";
  /** Optional square framing cue for 1:1 assets (e.g. Pringles) */
  objectPosition?: string;
}

/**
 * ============================================================================
 * HERO DEMO REEL CONFIGURATION (45–60s SHOWREEL)
 * ----------------------------------------------------------------------------
 * To plug in your final Demo Reel once uploaded:
 *   1. Update `vimeoId` & `vimeoUrl` below with your Vimeo reel ID.
 *   2. Update `duration` (e.g. "00:54"), `title` ("Demo Reel 2026"),
 *      and `subtitle` ("Selected Animation, Design & Post-Production").
 *   3. (Optional) Drop a short muted MP4 loop into `/public/videos/reel-loop.mp4`
 *      and set `loopVideoUrl: "/videos/reel-loop.mp4"` for instant autoplay!
 * ============================================================================
 */
export const DEMO_REEL: VideoItem & {
  badge: string;
  subtitle: string;
  loopVideoUrl?: string;
} = {
  id: "demo-reel",
  badge: "SHOWREEL · 2026",
  client: "Hover Studio",
  title: "Demo Reel 2026",
  subtitle: "Selected Commercial Animation, Brand Motion & Post-Production",
  categories: ["2D Animation", "3D Animation", "Brand Motion", "Compositing"],
  year: "2026",
  duration: "00:40",
  img: "/images/reel-2026-thumb.jpg",
  vimeoId: "1255321598",
  vimeoUrl: "https://vimeo.com/1255321598",
  summary:
    "40-second commercial showreel spanning 2D/3D brand animation, kinetic typography, and compositing for global brands.",
  role: "Senior Motion Design & Creative Direction",
  loopVideoUrl: "/videos/reel-loop.mp4",
};

export const PROJECTS: VideoItem[] = [
  {
    id: "wizard-rebrand",
    client: "Wizard",
    title: "New Brand Relaunch",
    categories: ["Brand Motion", "2D Animation"],
    year: "2025",
    duration: "01:08",
    img: "/images/wizard-thumb.jpg",
    vimeoId: "1060999864",
    vimeoUrl: "https://vimeo.com/1060999864",
    role: "Motion Direction & 2D Animation",
    summary:
      "High-contrast kinetic identity and OOH motion system launching Wizard's refreshed brand language.",
    gridSpan: "wide",
  },
  {
    id: "bmw-alexa",
    client: "BMW",
    title: "Alexa Integration",
    categories: ["2D Animation", "Brand Motion"],
    year: "2023",
    duration: "00:45",
    img: "/images/alexa.jpg",
    vimeoId: "838502302",
    vimeoUrl: "https://vimeo.com/838502302",
    role: "2D Motion Design & Lookdev",
    summary:
      "Tactile monochrome motion piece showcasing voice-first technology with automotive restraint.",
    gridSpan: "narrow",
  },
  {
    id: "pringles-new-visual",
    client: "Pringles",
    title: "New Visual Identity",
    categories: ["3D Animation", "2D Animation"],
    year: "2022",
    duration: "00:15",
    img: "/images/pringles.jpg",
    vimeoId: "687654288",
    vimeoUrl: "https://vimeo.com/687654288",
    role: "3D / 2D Hybrid Animation",
    summary:
      "Snappy, punchy product animation built for social launch of Pringles' redesigned visual identity.",
    gridSpan: "narrow",
    objectPosition: "object-center",
  },
  {
    id: "skol-sinuquinha",
    client: "Skol",
    title: "Sinuquinha × Snooker",
    categories: ["Compositing"],
    year: "2023",
    duration: "00:41",
    img: "/images/skol.jpg",
    vimeoId: "835112131",
    vimeoUrl: "https://vimeo.com/835112131",
    role: "Compositing & Post-Production",
    summary:
      "Cinematic live-action compositing and VFX finishing for Skol's campaign featuring Baianinho de Mauá.",
    gridSpan: "wide",
  },
  {
    id: "density-gtm",
    client: "Density",
    title: "Go to Market",
    categories: ["2D Animation", "3D Animation", "Brand Motion"],
    year: "2023",
    duration: "00:28",
    img: "/images/density.jpg",
    vimeoId: "795467853",
    vimeoUrl: "https://vimeo.com/795467853",
    role: "Motion Design & 3D Graphics",
    summary:
      "Sleek product storytelling and atmospheric gradients translating spatial analytics into clean motion.",
    gridSpan: "wide",
  },
  {
    id: "cinema-olympia",
    client: "Cinema Olympia",
    title: "Requalificação",
    categories: ["2D Animation"],
    year: "2024",
    duration: "01:35",
    img: "/images/olympia.jpg",
    vimeoId: "958021217",
    vimeoUrl: "https://vimeo.com/958021217",
    role: "2D Animation & Editorial Design",
    summary:
      "Illustrated historical narrative celebrating the restoration of Brazil's oldest operating cinema.",
    gridSpan: "narrow",
  },
  {
    id: "jeep-way",
    client: "Jeep",
    title: "Jeep Way — TV Spot",
    categories: ["Compositing", "2D Animation"],
    year: "2022",
    duration: "00:30",
    img: "/images/jeep.jpg",
    vimeoId: "701271967",
    vimeoUrl: "https://vimeo.com/701271967",
    role: "Broadcast Motion & Finishing",
    summary:
      "National broadcast TV spot combining live-action edit pacing, typography, and finishing.",
    gridSpan: "narrow",
  },
  {
    id: "vale-serra-sul",
    client: "Vale",
    title: "Serra Sul em Foco",
    categories: ["2D Animation"],
    year: "2023",
    duration: "00:56",
    img: "/images/serra.jpg",
    vimeoId: "894684757",
    vimeoUrl: "https://vimeo.com/894684757",
    role: "Mixed-Media 2D Motion",
    summary:
      "Playful editorial collage and paper-cut timing turning industrial metrics into clear visual beats.",
    gridSpan: "wide",
  },
  {
    id: "papo-de-raiz",
    client: "Papo de Raiz",
    title: "Illustrated Identity",
    categories: ["2D Animation"],
    year: "2023",
    duration: "00:32",
    img: "/images/raiz.jpg",
    vimeoId: "882669570",
    vimeoUrl: "https://vimeo.com/882669570",
    role: "2D Frame & Texture Animation",
    summary:
      "Tactile, hand-crafted illustrated motion rich in Amazonian visual textures and organic movement.",
    gridSpan: "half",
  },
  {
    id: "vale-stories",
    client: "Vale",
    title: "Stories We Can Avoid",
    categories: ["2D Animation"],
    year: "2022",
    duration: "01:54",
    img: "/images/stories.jpg",
    vimeoId: "777965821",
    vimeoUrl: "https://vimeo.com/777965821",
    role: "Character & Narrative 2D Animation",
    summary:
      "Expressive character-led safety campaign balancing human empathy with crisp narrative clarity.",
    gridSpan: "half",
  },
];

export const CLIENTS = [
  "BMW",
  "Pringles",
  "Vale",
  "Jeep",
  "Skol",
  "Wizard",
  "Density",
  "Cinema Olympia",
];

/** Official Hover Brand Pillars ("matizes." — BrandGuidelines_HOVER.pdf p.5) */
export const DISCIPLINES = [
  {
    index: "01",
    name: "animation",
    subtitle: "2D · 3D · Kinetic",
    description:
      "Character, product, and brand animation crafted with deliberate weight, spacing, and rhythm—built to hold attention from the very first frame.",
    deliverables: [
      "2D & 3D Commercial Spots",
      "Brand Launch Films",
      "Kinetic Typography",
      "Product & UI Storytelling",
    ],
  },
  {
    index: "02",
    name: "design",
    subtitle: "Direction · Systems",
    description:
      "Art direction, styleframes, and scalable motion languages developed in close collaboration with creative directors, agencies, and in-house teams.",
    deliverables: [
      "Art Direction & Styleframes",
      "Motion Identity Systems",
      "Storyboarding & Boards",
      "Look Development",
    ],
  },
  {
    index: "03",
    name: "post-production",
    subtitle: "Compositing · Finishing",
    description:
      "Clean compositing, VFX integration, editorial pacing, and broadcast-ready delivery engineered for agencies, production houses, and live-action shoots.",
    deliverables: [
      "Live-Action Compositing",
      "VFX Cleanup & Tracking",
      "Editorial Pacing & Cutdowns",
      "Broadcast & Digital Mastering",
    ],
  },
];

export const PRODUCTION_STACK = [
  "After Effects",
  "Cinema 4D / Blender",
  "Duik Rigging",
  "Illustrator / Photoshop",
  "Hybrid AI Workflows",
];

export const INTERNATIONAL_PARTNERS = [
  "Superside",
  "ContentoNY",
  "Light Touch Media Group",
  "Adopets",
];

export const PIPELINE_TOOLS = [
  "After Effects",
  "Cinema 4D / Blender",
  "Duik Rigging",
  "Illustrator / Photoshop",
  "Hybrid AI Workflows",
  "Premiere Pro",
  "Compositing",
  "Styleframes",
  "Brand Motion Systems",
];

export const CONTACT_INFO = {
  name: "Luan Carvalho",
  role: "Senior Motion Designer & Creative Director",
  studio: "Hover Studio",
  experience: "7+ Years",
  email: "luan@luanmcarvalho.com",
  phone: "+55 (91) 99158-9315",
  phoneHref: "tel:+5591991589315",
  location: "Belém, PA — Brazil",
  availability: "Available for select projects · Worldwide",
  formspreeEndpoint: "https://formspree.io/f/xovjgagl",
};

export const SOCIAL_LINKS = [
  {
    label: "Vimeo",
    handle: "vimeo.com/luanmcarvalho",
    href: "https://vimeo.com/luanmcarvalho",
  },
  {
    label: "LinkedIn",
    handle: "/in/luanmcarvalho",
    href: "https://www.linkedin.com/in/luanmcarvalho/",
  },
  {
    label: "Instagram",
    handle: "@hover.2d",
    href: "https://instagram.com/hover.2d",
  },
];
