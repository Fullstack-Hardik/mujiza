export const SITE_CONFIG = {
  name: "Mu'jiza Engineering Designs",
  shortName: "Mu'jiza",
  tagline: "The Art of Building Wonders — Consult, Plan, Design, Execute.",
  url: "https://mujizadesigns.ae",
  phone: "+971 56 454 9460",
  phoneHref: "tel:+971564549460",
  email: "info@mujizadesigns.ae",
  secondaryEmail: "mujizadesigns@gmail.com",
  instagram: "https://instagram.com/Designs.mujiza",
  linkedin: "https://www.linkedin.com/company/mujiza-designs",
  locations: "UAE | India",
  accentColor: "#d95f2b",
  charcoalColor: "#1e1d1b",
} as const;

export const PRIMARY_NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Work", href: "/work" },
  { label: "Vision", href: "/vision" },
  { label: "About", href: "/about" },
  { label: "Gallery", href: "/gallery" },
  { label: "FAQs", href: "/faqs" },
  { label: "Blogs", href: "/blogs" },
  { label: "Contact Us", href: "/contact" },
] as const;

export const MOBILE_NAV_LINKS = [
  ...PRIMARY_NAV_LINKS,
  { label: "Policies", href: "/policies" },
] as const;

export const CORE_DISCIPLINES = [
  {
    code: "01 • Civil & Structural",
    title: "Civil & Infrastructure",
    summary: "Building strong foundations through smart design.",
    description:
      "Comprehensive civil, structural, and site development solutions focused on safety, functionality, and full regulatory compliance.",
    bullets: [
      "Structural Design: RCC, Steel Structures, Foundation & Seismic Analysis",
      "Site Development, Grading, Stormwater Drainage & Utilities",
      "Topographical, Boundary & Construction Layout Surveys",
      "Quantity Estimation, BOQ & Shop / As-Built Drawings",
    ],
    badge: "UAE + IN • Dual-Hub Delivery",
    image:
      "https://images.unsplash.com/photo-1513694203232-719a280e022f?w=1200&q=80&auto=format&fit=crop",
  },
  {
    code: "02 • Architecture & BIM",
    title: "MEP & 3D / 4D BIM",
    summary: "Coordinated architecture, MEP & digital twins.",
    description:
      "Integrated architectural master planning and MEP systems with 3D/4D BIM clash detection before construction begins.",
    bullets: [
      "HVAC, Power Distribution (EHT/HT/LT) & Public Health Engineering",
      "3D/4D BIM Modelling, Clash Detection & Virtual Design Construction",
      "Healthcare, Hospital & Commercial Master Planning",
      "Design Brief Reports (DBR) & Energy Conservation Audits",
    ],
    badge: "Zero On-Site Clashes • Full Coordination",
    image:
      "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1200&q=80&auto=format&fit=crop",
  },
  {
    code: "03 • Mechanical & CAM",
    title: "Mechanical & Fabrication",
    summary: "Precision engineering for modern industries.",
    description:
      "Convert concepts into detailed, manufacturable designs with 3D CAD, FEA structural analysis, and complete production documentation.",
    bullets: [
      "3D CAD Modelling, 2D Production & Fabrication Drawings",
      "FEA Structural Analysis, Piping & Plant Layouts",
      "DFM / DFA Manufacturing Optimization",
      "Complete As-Built & Handover Documentation",
    ],
    badge: "Precision CAD • Production Ready",
    image:
      "https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=1200&q=80&auto=format&fit=crop",
  },
] as const;

export const CLIENT_BENEFITS = [
  {
    id: "01",
    title: "01. Reduced Design Errors",
    description:
      "Clash-free BIM coordination and rigorous design verification before site execution.",
  },
  {
    id: "02",
    title: "02. Better Project Visualization",
    description:
      "Detailed 3D/4D CAD and BIM models so stakeholders see every detail clearly.",
  },
  {
    id: "03",
    title: "03. Improved Construction Planning",
    description:
      "Accurate schedules, BOQs, and shop drawings that keep site teams aligned.",
  },
  {
    id: "04",
    title: "04. Cost-Effective Solutions",
    description:
      "Value engineering and smart material optimization that protect your budget.",
  },
  {
    id: "05",
    title: "05. Professional Engineering Support",
    description:
      "Dedicated UAE front-end coordination backed by India engineering excellence.",
  },
] as const;
