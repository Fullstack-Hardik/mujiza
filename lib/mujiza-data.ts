export interface ServiceDetail {
  slug: string;
  code: string;
  discipline: "Civil & Infrastructure" | "Mechanical & Manufacturing" | "BIM & Advisory";
  title: string;
  shortTitle: string;
  summary: string;
  description: string;
  deliverables: string[];
  hubSplit: {
    uae: string[];
    india: string[];
  };
  standards: string[];
  image: string;
  imageAlt: string;
}

export interface IndustrySector {
  id: string;
  code: string;
  title: string;
  description: string;
  scopeHighlights: string[];
  image: string;
  imageAlt: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
  deliverable: string;
}

export interface ClientBenefit {
  number: string;
  title: string;
  description: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  discipline: "Civil" | "Mechanical" | "BIM & MEP" | "Manufacturing";
  caption: string;
  note: string;
  image: string;
  imageAlt: string;
}

export interface BlogArticle {
  slug: string;
  category: string;
  readTime: string;
  publishedAt: string;
  author: string;
  title: string;
  seoDescription: string;
  excerpt: string;
  keyPoints: string[];
  sections: { heading: string; body: string }[];
  relatedServiceSlugs: string[];
  image: string;
  imageAlt: string;
}

export interface FaqItem {
  category: string;
  question: string;
  answer: string;
}

export const SITE_URL = "https://www.mujizaengineeringdesigns.ae";

export const MUJIZA_BRAND = {
  name: "Mu'jiza Engineering Designs",
  shortName: "MUJIZA",
  arabicName: "معجزة التصاميم الهندسية",
  tagline: "The Art of Building Wonders",
  pillars: ["Consult", "Plan", "Design", "Execute"],
  operatingHeadline: "Our engineering teams",
  operatingSubline: "Engineering design for UAE projects, supported by our team in India.",
  manufacturingNote:
    "Mu'jiza Designs proudly sources and manufactures precision products in India while delivering client-facing engineering coordination in the UAE.",
  contact: {
    phoneDisplay: "+971 56 454 9460",
    phoneRaw: "+971564549460",
    localPhone: "0564549460",
    whatsappUrl: "https://wa.me/971564549460",
    primaryEmail: "mujizadesigns@gmail.com",
    secondaryEmail: "mujizadesigns@gmail.com",
    website: `${SITE_URL}/`,
    instagramHandle: "@Designs.mujiza",
    instagramUrl: "https://instagram.com/Designs.mujiza",
    linkedinHandle: "/company/mujiza-designs",
    linkedinUrl: "https://www.linkedin.com/company/mujiza-designs",
    locationsLabel: "SHARJAH, UAE | INDIA",
  },
} as const;

export const UAE_INDIA_MODEL = {
  uae: {
    badge: "UAE Project Team",
    title: "Client and site coordination",
    location: "Sharjah Media City, Sharjah, UAE",
    summary:
      "Direct local engagement for requirement capture, site verification, authority submissions, and on-site engineering coordination.",
    capabilities: [
      "Client Meetings & Technical Consultations",
      "On-Site Measurements & Verification",
      "Consultant & Stakeholder Coordination",
      "Authority Approvals & Submission Support",
      "Project Management & Execution Oversight",
      "Installation & Site Engineering Support",
    ],
  },
  india: {
    badge: "India Engineering Team",
    title: "Design, Detailing & Manufacturing Hub",
    location: "India Engineering Center",
    summary:
      "Dedicated multidisciplinary engineering production delivering accurate 3D models, shop drawings, BOMs, and fabrication-ready documentation.",
    capabilities: [
      "3D Modelling & Parametric Assemblies",
      "2D Production & Fabrication Drawings",
      "Shop Drawings & As-Built Documentation",
      "Bill of Materials (BOM) & Cost Estimation",
      "Design Calculations & Engineering Analysis",
      "DFM / DFA & CNC / CAM Programming",
      "Revision Management & Technical Documentation",
    ],
  },
} as const;

export const VERIFIED_METRICS = [
  {
    value: 2,
    suffix: "",
    label: "Integrated Hubs",
    sublabel: "UAE Project Team & India Engineering Team",
  },
  {
    value: 5,
    suffix: "",
    label: "Design Phases",
    sublabel: "Requirements through Final Delivery",
  },
  {
    value: 6,
    suffix: "",
    label: "Core Sectors",
    sublabel: "Residential, Commercial, Industrial & Manufacturing",
  },
  {
    value: 5,
    suffix: "",
    label: "Client Benefits",
    sublabel: "Reduced errors, visualization, planning, cost & support",
  },
] as const;

export const SERVICES: ServiceDetail[] = [
  {
    slug: "civil-infrastructure-structural",
    code: "01",
    discipline: "Civil & Infrastructure",
    title: "Civil, Infrastructure & Structural Engineering",
    shortTitle: "Civil & Structural",
    summary:
      "We deliver safe, code-compliant structural and site engineering packages built to keep UAE construction moving from survey to approval.",
    description:
      "From early feasibility studies to authority-ready drawings, our civil team helps developers and contractors across Dubai and Sharjah build durable foundations, roads, drainage networks, and steel or concrete frames.",
    deliverables: [
      "Site Development, Grading & Earthworks",
      "Stormwater Drainage & Water Distribution",
      "Pavement & Roadway Design",
      "Reinforced Concrete & Steel Structures",
      "Foundation Engineering & Seismic Analysis",
      "Topographical, Boundary & Layout Surveys",
    ],
    hubSplit: {
      uae: ["Site inspection & survey coordination", "Authority approvals & consultant review"],
      india: ["Structural analysis & calculations", "Reinforcement & steel detailing drawings"],
    },
    standards: ["Design Brief Report (DBR)", "Preliminary & Detailed BOQ", "Quality Control Documentation"],
    image:
      "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "Structural steel framework and commercial tower construction in the UAE",
  },
  {
    slug: "architecture-master-planning",
    code: "02",
    discipline: "Civil & Infrastructure",
    title: "Architectural & Master Planning",
    shortTitle: "Architecture & Planning",
    summary:
      "Practical spatial planning that aligns architecture, structure, and building services early so your project avoids costly redesigns later.",
    description:
      "We design functional residential, commercial, and healthcare spaces shaped around real buildability, local municipality rules, and clear visual presentations for faster stakeholder sign-off.",
    deliverables: [
      "Pre-Design & Master Spatial Planning",
      "Conceptual Architectural Design",
      "Healthcare & Hospital Architectural Layouts",
      "MEP Incorporation in Architectural Planning",
      "3D Modelling & Photorealistic Rendering",
      "Interior Design (Manufacturing Focused)",
    ],
    hubSplit: {
      uae: ["Client brief workshops", "Local code & municipality alignment"],
      india: ["3D visualization & rendering", "Detailed architectural CAD drafting"],
    },
    standards: ["Spatial Efficiency Review", "MEP Coordination Matrix", "Material & Technical Datasheets"],
    image:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "Modern glass and steel commercial architecture",
  },
  {
    slug: "bim-mep-coordination",
    code: "03",
    discipline: "BIM & Advisory",
    title: "3D BIM, Clash Detection & MEP Engineering",
    shortTitle: "BIM & MEP Services",
    summary:
      "Coordinated 3D building models that resolve service conflicts before site work begins, keeping contractors on schedule and within budget.",
    description:
      "Our engineers bring mechanical, electrical, and plumbing systems into one accurate digital model so your teams can verify clearances, reduce rework, and issue clear shop drawings on the first pass.",
    deliverables: [
      "3D / 4D BIM Modeling & Virtual Design Construction",
      "Multi-Discipline Clash Detection & Resolution",
      "HVAC & Mechanical BIM Coordination",
      "Power Distribution (EHT / HT / LT) & Electrical Layouts",
      "Public Health Engineering (PHE)",
      "Shop Drawings & As-Built Drawing Packages",
    ],
    hubSplit: {
      uae: ["Consultant BIM coordination meetings", "Site clash verification & installation support"],
      india: ["LOD 300–400 BIM authoring", "Coordinated MEP shop & as-built drawings"],
    },
    standards: ["Clash-Free Coordination Report", "Design Brief Report (DBR)", "Detailed Engineering Layouts"],
    image:
      "https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "MEP piping and industrial HVAC engineering installation",
  },
  {
    slug: "mechanical-piping-fabrication",
    code: "04",
    discipline: "Mechanical & Manufacturing",
    title: "Mechanical, Piping & Fabrication Engineering",
    shortTitle: "Mechanical & Fabrication",
    summary:
      "Shop-floor-ready mechanical designs backed by Indian fabrication expertise, turning complex specs into accurate, buildable assemblies.",
    description:
      "We bridge concept design and real production by pairing structural stress checks with practical tolerances, clear bills of materials, and CNC-ready files that cut waste and speed up manufacturing.",
    deliverables: [
      "Mechanical & Piping Engineering",
      "Machine Component & Product Design",
      "Sheet Metal Production Support (India)",
      "Fabrication Engineering & Welding Details",
      "FEA / Engineering / Structural Analysis",
      "DFM / DFA & CNC / CAM Programming Support",
    ],
    hubSplit: {
      uae: ["On-site dimensional survey", "Installation & commissioning coordination"],
      india: ["3D CAD assemblies & FEA validation", "2D production drawings, BOM & CAM files"],
    },
    standards: ["DFM / DFA Compliance", "Revision-Controlled BOM", "Technical Datasheets"],
    image:
      "https://images.unsplash.com/photo-1565043589221-1a6fd9ae45c7?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "Precision CNC machining and mechanical fabrication",
  },
  {
    slug: "quantity-surveying-project-assurance",
    code: "05",
    discipline: "BIM & Advisory",
    title: "Quantity Estimation, BOQ & Project Assurance",
    shortTitle: "BOQ & Project Management",
    summary:
      "Quantity take-offs, cost estimates and quality reviews from tender preparation to handover.",
    description:
      "By combining model-based quantity take-offs with practical value engineering, we help UAE developers and consultants submit sharper tenders, prevent cost surprises, and track site quality closely.",
    deliverables: [
      "Quantity Estimation & BOQ Services",
      "Preliminary Budgetary & Detailed Estimates",
      "Value Engineering & Design Verification",
      "Energy Audits & Technical Specifications",
      "Construction & Quality Control Management",
      "Dedicated Engineering Outsourcing Support",
    ],
    hubSplit: {
      uae: ["Client budget reviews & site QC audits", "Contractor & vendor alignment"],
      india: ["Model-based quantity take-offs", "Supporting documentation & cost breakdowns"],
    },
    standards: ["Detailed Estimate + Supporting Docs", "Quality Control Checklists", "Timely Milestone Tracking"],
    image:
      "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "Engineering blueprints, technical drawings, and project planning",
  },
];

export const ENGINEERING_PROCESS: ProcessStep[] = [
  {
    step: "01",
    title: "Understanding Requirements",
    description:
      "We meet with your team in the UAE to confirm site conditions, project goals, and local authority expectations.",
    deliverable: "Design Brief Report (DBR)",
  },
  {
    step: "02",
    title: "Planning & Concept Development",
    description:
      "We shape practical early layouts alongside realistic budget estimates so everyone aligns before detailed drafting begins.",
    deliverable: "Concept Layouts & Budgetary Estimate",
  },
  {
    step: "03",
    title: "Detailed Design",
    description:
      "Our engineers build coordinated 3D models, run structural and mechanical checks, and prepare clear drawings ready for site or factory use.",
    deliverable: "3D Models, Calculations & Shop Drawings",
  },
  {
    step: "04",
    title: "Review & Modification",
    description:
      "We check every discipline for conflicts, refine details for cost efficiency, and track every revision cleanly.",
    deliverable: "Verified & Clash-Free Revisions",
  },
  {
    step: "05",
    title: "Final Delivery",
    description:
      "You receive complete construction or fabrication packages plus ongoing technical support through installation and handover.",
    deliverable: "As-Built, BOM & Execution Support",
  },
];

export const CLIENT_BENEFITS: ClientBenefit[] = [
  {
    number: "01",
    title: "Reduced Design Errors",
    description: "Coordinated 3D BIM clash detection and multi-level technical verification before site execution.",
  },
  {
    number: "02",
    title: "Better Project Visualization",
    description: "Clear 3D parametric models and renderings that align consultants, contractors, and stakeholders early.",
  },
  {
    number: "03",
    title: "Improved Construction Planning",
    description: "Accurate shop drawings, BOQs, and sequenced engineering layouts that keep site schedules predictable.",
  },
  {
    number: "04",
    title: "Cost-Effective Solutions",
    description: "UAE client-facing agility paired with India-based engineering & manufacturing efficiency.",
  },
  {
    number: "05",
    title: "Professional Engineering Support",
    description: "Dedicated multidisciplinary engineers supporting every phase from initial survey to installation.",
  },
];

export const WHY_CHOOSE_MUJIZA = [
  {
    title: "Professional Engineering Approach",
    description: "Structured DBR, calculation, and review workflows built around international codes.",
  },
  {
    title: "Accurate & Detailed Designs",
    description: "Production-ready 2D/3D deliverables with tight dimensional and revision control.",
  },
  {
    title: "Client-Focused Solutions",
    description: "Tailored engineering packages adapted to commercial, industrial, and fabrication realities.",
  },
  {
    title: "Innovative Design Thinking",
    description: "Value engineering and DFM/DFA practices that optimize material and installation cost.",
  },
  {
    title: "Quality Documentation",
    description: "Complete technical specifications, datasheets, BOMs, and as-built records.",
  },
  {
    title: "Timely Project Delivery",
    description: "Our UAE and India teams coordinate design reviews and delivery schedules.",
  },
];

export const INDUSTRIES: IndustrySector[] = [
  {
    id: "residential",
    code: "SECTOR 01",
    title: "Residential Construction",
    description: "Practical, buildable designs and clear tender documents for villas, townhouses, and apartment buildings across the UAE.",
    scopeHighlights: ["Structural RC & Steel", "MEP & PHE Layouts", "Shop & As-Built Drawings"],
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=80",
    imageAlt: "Contemporary residential architecture",
  },
  {
    id: "commercial",
    code: "SECTOR 02",
    title: "Commercial Buildings",
    description: "Coordinated engineering packages that keep offices, retail spaces, and mixed-use towers efficient to build and run.",
    scopeHighlights: ["3D/4D BIM & Clash Detection", "HVAC & Electrical BIM", "Value Engineering"],
    image:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1400&q=80",
    imageAlt: "Commercial high-rise building",
  },
  {
    id: "industrial",
    code: "SECTOR 03",
    title: "Industrial Projects",
    description: "Heavy-duty site, structural, and utility engineering designed for safe operation in warehouses, plants, and logistics hubs.",
    scopeHighlights: ["Steel & Foundation Design", "Mechanical & Piping", "Energy Audits & QC"],
    image:
      "https://images.unsplash.com/photo-1513828583688-c52646db42da?auto=format&fit=crop&w=1400&q=80",
    imageAlt: "Industrial plant and piping infrastructure",
  },
  {
    id: "manufacturing",
    code: "SECTOR 04",
    title: "Manufacturing & Sheet Metal",
    description: "Accurate shop drawings and Indian production support that shorten lead times and cut material waste.",
    scopeHighlights: ["Sheet Metal Production Support", "BOM & Production Docs", "CNC / CAM Programming"],
    image:
      "https://images.unsplash.com/photo-1565043589221-1a6fd9ae45c7?auto=format&fit=crop&w=1400&q=80",
    imageAlt: "Precision manufacturing and metal fabrication",
  },
  {
    id: "product-dev",
    code: "SECTOR 05",
    title: "Product Development",
    description: "Hands-on mechanical engineering that helps teams test, refine, and document new industrial products faster.",
    scopeHighlights: ["Product & Component Design", "FEA Structural Analysis", "Technical Datasheets"],
    image:
      "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1400&q=80",
    imageAlt: "Mechanical product engineering and CAD precision",
  },
  {
    id: "consultancies",
    code: "SECTOR 06",
    title: "Engineering Consultancies",
    description: "Dependable back-office drafting, modeling, and estimation capacity that scales seamlessly with your project pipeline.",
    scopeHighlights: ["Engineering Outsourcing", "CAD Drafting & Rendering", "Quantity Surveying"],
    image:
      "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1400&q=80",
    imageAlt: "Architectural and engineering consultancy workspace",
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "gal-1",
    title: "Foundation and Structural Engineering",
    discipline: "Civil",
    caption: "Foundation design, reinforcement detailing and structural analysis for construction.",
    note: "Civil & Structural Engineering",
    image:
      "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1400&q=80",
    imageAlt: "Construction site with foundation reinforcement and site personnel",
  },
  {
    id: "gal-2",
    title: "Industrial Piping and MEP Coordination",
    discipline: "BIM & MEP",
    caption: "BIM coordination for mechanical, electrical and plumbing systems, including HVAC and piping.",
    note: "BIM & MEP Coordination",
    image:
      "https://images.unsplash.com/photo-1513828583688-c52646db42da?auto=format&fit=crop&w=1400&q=80",
    imageAlt: "Representative industrial piping infrastructure",
  },
  {
    id: "gal-3",
    title: "Precision CNC & Sheet Metal Fabrication",
    discipline: "Manufacturing",
    caption: "DFM/DFA engineering, CNC/CAM programming, and production-ready BOM documentation in India.",
    note: "Manufacturing Support",
    image:
      "https://images.unsplash.com/photo-1565043589221-1a6fd9ae45c7?auto=format&fit=crop&w=1400&q=80",
    imageAlt: "Representative CNC metal fabrication workshop",
  },
  {
    id: "gal-4",
    title: "Commercial Architecture & Facade Planning",
    discipline: "Civil",
    caption: "Spatial master planning with early MEP incorporation and authority-ready architectural packages.",
    note: "Architectural Planning",
    image:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1400&q=80",
    imageAlt: "Representative modern commercial architecture facade",
  },
  {
    id: "gal-5",
    title: "Mechanical Component & FEA Validation",
    discipline: "Mechanical",
    caption: "Parametric 3D assemblies, tolerance stack-up, and structural FEA validation for industrial equipment.",
    note: "Mechanical Product Engineering",
    image:
      "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1400&q=80",
    imageAlt: "Representative mechanical engineering component inspection",
  },
  {
    id: "gal-6",
    title: "Engineering Drawings and Quantity Estimation",
    discipline: "BIM & MEP",
    caption: "Detailed engineering layouts, Design Brief Reports (DBR), and quantity estimation packages.",
    note: "Documentation & BOQ Control",
    image:
      "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1400&q=80",
    imageAlt: "Representative engineering blueprints and technical review",
  },
  {
    "id": "gal-7",
    "title": "Industrial Machinery and Mechanical Systems",
    "discipline": "Mechanical",
    "caption": "Mechanical equipment layouts, component design and fabrication documentation.",
    "note": "Illustrative photo · Gábor Szűts / Unsplash",
    "image": "https://images.unsplash.com/photo-1777360208554-29a1eba4be0e?auto=format&fit=crop&w=1600&q=85",
    "imageAlt": "Industrial machinery with metal panels and piping"
  },
  {
    "id": "gal-8",
    "title": "Steel Sections and Fabrication Materials",
    "discipline": "Manufacturing",
    "caption": "Steel profiles and tubular sections used in fabrication and production planning.",
    "note": "Illustrative photo · Zoshua Colah / Unsplash",
    "image": "https://images.unsplash.com/photo-1763950865631-4ca11bebe017?auto=format&fit=crop&w=1600&q=85",
    "imageAlt": "Stacked steel pipes and rectangular metal sections in a workshop"
  },
];

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    slug: "uae-india-dual-hub-engineering-model",
    category: "Operating Model",
    readTime: "4 min read",
    publishedAt: "2026-11-12",
    author: "Mu'jiza Engineering Editorial Team",
    title: "How a UAE Project Team & India Engineering Team Accelerates Project Delivery",
    seoDescription:
      "Learn how combining UAE on-site client coordination and authority approvals with an India 3D CAD, BIM, and BOM engineering back-end improves delivery speed and cost control.",
    excerpt:
      "Combining on-site UAE client coordination and authority approvals with dedicated India 3D modeling, shop drawings, and BOM production.",
    keyPoints: [
      "Direct UAE site measurements and consultant alignment eliminate briefing gaps.",
      "Dedicated India back-end handles 3D CAD/BIM, DFM/DFA, and revision-controlled documentation.",
      "Seamless handoff between design calculations and manufacturing execution.",
    ],
    sections: [
      {
        heading: "Why Distributed Civil & Mechanical Delivery Fits UAE Developments",
        body: "Construction and industrial schedules in Dubai and across the UAE demand immediate on-site responsiveness alongside deep drafting, 3D BIM, and calculation capacity. When requirements are captured locally in the UAE and executed by a dedicated engineering production team in India, project owners gain continuous engineering momentum without sacrificing consultant coordination.",
      },
      {
        heading: "Clear Responsibility Split Across Both Hubs",
        body: "Mu'jiza's UAE front-end manages client meetings, site measurements, consultant coordination, authority approvals, project management, and installation or site support. In parallel, our India engineering back-end executes 3D modelling, 2D production and shop drawings, Bills of Materials (BOM), design calculations, DFM/DFA validation, CNC/CAM programming, and revision-controlled documentation.",
      },
      {
        heading: "Measurable Impact on Cost, Schedule, and Quality Control",
        body: "By pairing UAE client-facing agility with India-based engineering and manufacturing efficiency, contractors and consultancies achieve fewer design errors, clearer 3D visualization prior to mobilization, and predictable construction planning backed by Design Brief Reports (DBR) and detailed BOQs.",
      },
    ],
    relatedServiceSlugs: ["civil-infrastructure-structural", "quantity-surveying-project-assurance"],
    image:
      "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1400&q=80",
    imageAlt: "Dubai skyline representing UAE front-end civil and mechanical engineering operations",
  },
  {
    slug: "reducing-site-rework-with-3d-bim-clash-detection",
    category: "BIM & MEP",
    readTime: "5 min read",
    publishedAt: "2026-11-24",
    author: "Mu'jiza Engineering Editorial Team",
    title: "Reducing Site Rework Through Early MEP Incorporation & 3D BIM Clash Detection",
    seoDescription:
      "Discover how integrating HVAC, EHT/HT/LT power distribution, and public health engineering into 3D BIM models reduces site clashes on UAE commercial and industrial projects.",
    excerpt:
      "Why integrating HVAC, EHT/HT/LT power, and public health systems during architectural and structural planning prevents costly site delays.",
    keyPoints: [
      "Identify structural-to-MEP collisions virtually prior to site mobilization.",
      "Generate coordinated shop drawings and accurate BOQ take-offs directly from verified models.",
      "Maintain strict revision control across multi-consultant teams.",
    ],
    sections: [
      {
        heading: "Integrating MEP Into Architectural & Structural Planning Early",
        body: "Many costly site variations begin when HVAC ductwork, chilled-water risers, EHT/HT/LT electrical rooms, and public health piping are coordinated too late. Incorporating MEP service corridors during architectural spatial planning and structural slab design prevents structural coring conflicts and ceiling height compromises.",
      },
      {
        heading: "Virtual Design Construction (VDC) & Multi-Discipline Clash Detection",
        body: "Using 3D and 4D BIM workflows, structural frames, architectural partitions, and mechanical/electrical routes are federated and checked for hard and soft clearances before shop drawings are issued. This ensures consultants, main contractors, and MEP subcontractors work from a single coordinated baseline.",
      },
      {
        heading: "From Coordinated Models to Shop Drawings, As-Builts & BOQs",
        body: "Once clashes are resolved in the Review & Modification phase, the verified model directly drives shop drawings, as-built documentation, and quantity estimation / BOQ schedules—eliminating manual take-off discrepancies and keeping site execution predictable.",
      },
    ],
    relatedServiceSlugs: ["bim-mep-coordination", "architecture-master-planning"],
    image:
      "https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=1400&q=80",
    imageAlt: "Industrial MEP piping, HVAC ductwork, and 3D BIM coordination infrastructure",
  },
  {
    slug: "dfm-dfa-sheet-metal-manufacturing-documentation",
    category: "Mechanical & Manufacturing",
    readTime: "4 min read",
    publishedAt: "2026-12-01",
    author: "Mu'jiza Engineering Editorial Team",
    title: "Bridging Design and Shop Floor: DFM/DFA, CNC/CAM & Production BOM Discipline",
    seoDescription:
      "How FEA structural validation, DFM/DFA mechanical engineering, CNC/CAM programming, and India sheet metal production support streamline manufacturing delivery.",
    excerpt:
      "How rigorous mechanical drafting, FEA validation, and manufacturing-focused documentation streamline sheet metal and product fabrication.",
    keyPoints: [
      "Design for Manufacturability (DFM) and Assembly (DFA) reduce material waste and machining time.",
      "Complete 2D production drawings, BOMs, and CNC/CAM files ensure first-pass shop-floor accuracy.",
      "Supported by Mu'jiza's India sourcing and manufacturing ecosystem.",
    ],
    sections: [
      {
        heading: "Why Manufacturing-Focused Engineering Prevents Shop-Floor Bottlenecks",
        body: "A 3D CAD concept only becomes manufacturable when bend allowances, welding clearances, fastener access, and material stock dimensions are engineered upfront. Design for Manufacturability (DFM) and Design for Assembly (DFA) remove ambiguity before sheet metal cutting or machining begins.",
      },
      {
        heading: "FEA Validation, Tolerance Stack-Up & BOM Control",
        body: "Mechanical assemblies, piping supports, and custom machine components undergo Finite Element Analysis (FEA) and engineering calculations to verify structural integrity under operational loads. Every approved revision is paired with an itemized Bill of Materials (BOM) and technical datasheets.",
      },
      {
        heading: "Connected India Sourcing, Fabrication & UAE Site Installation Support",
        body: "Because Mu'jiza sources and manufactures precision products in India while supporting client installations in the UAE, our CNC/CAM programming and 2D fabrication packages stay tightly aligned with real shop-floor tooling and on-site commissioning schedules.",
      },
    ],
    relatedServiceSlugs: ["mechanical-piping-fabrication", "quantity-surveying-project-assurance"],
    image:
      "https://images.unsplash.com/photo-1565043589221-1a6fd9ae45c7?auto=format&fit=crop&w=1400&q=80",
    imageAlt: "Precision CNC machining and sheet metal manufacturing documentation",
  },
  {
    slug: "dubai-authority-approvals-engineering-submission-guide",
    category: "UAE Approvals & Codes",
    readTime: "5 min read",
    publishedAt: "2026-12-10",
    author: "Mu'jiza Engineering Editorial Team",
    title: "Preparing Engineering Drawings for Dubai Approvals: DM, Trakhees, DDA & DEWA Checklist",
    seoDescription:
      "Practical checklist for structuring civil, architectural, structural, and MEP engineering packages for Dubai Municipality, Trakhees, DDA, and DEWA submission reviews.",
    excerpt:
      "Why clean drawing discipline, coordinated MEP corridors, and complete calculation books reduce resubmission cycles across Dubai authorities.",
    keyPoints: [
      "Identify the governing authority early (Dubai Municipality, Trakhees, DDA, or JAFZA/free zone).",
      "Cross-check structural slab penetrations, HVAC loads, and EHT/HT/LT power schematics before lodging.",
      "Maintain a clear revision log and Design Brief Report (DBR) to answer authority comments faster.",
    ],
    sections: [
      {
        heading: "Matching the Drawing Package to the Right Dubai Authority",
        body: "Projects in Dubai fall under different regulatory bodies depending on plot jurisdiction—such as Dubai Municipality (DM) for mainland developments, Trakhees for specific free zones, and Dubai Development Authority (DDA) for designated clusters, alongside DEWA for power and water connections. Confirming the exact submission matrix during the Concept Development stage prevents costly redrafting later.",
      },
      {
        heading: "Common Causes of Resubmission Delays",
        body: "Most approval comments stem from mismatches between disciplines rather than major design flaws: missing structural load notes, uncoordinated MEP risers conflicting with beams, incomplete public health drainage gradients, or discrepancies between architectural areas and BOQ schedules. Running a 3D BIM clash check and internal QA/QC review prior to submission clears these issues before the file leaves your desk.",
      },
      {
        heading: "How Dual-Hub Coordination Keeps Submissions Moving",
        body: "Our UAE front-end team attends authority and consultant reviews directly in Dubai, capturing comments accurately and clarifying local code expectations. Our India engineering back-end then turns around updated CAD/BIM sheets, calculation revisions, and response matrices quickly—shortening the time between comment receipt and resubmission.",
      },
    ],
    relatedServiceSlugs: ["civil-infrastructure-structural", "bim-mep-coordination"],
    image:
      "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1400&q=80",
    imageAlt: "Dubai skyline illustrating commercial and residential engineering approvals",
  },
  {
    slug: "boq-estimation-cost-control-dubai-construction",
    category: "BOQ & Cost Control",
    readTime: "4 min read",
    publishedAt: "2026-12-18",
    author: "Mu'jiza Engineering Editorial Team",
    title: "BOQ Estimation & Value Engineering for Dubai Villas, Towers & Industrial Projects",
    seoDescription:
      "How accurate quantity surveying, model-based BOQ take-offs, and value engineering protect budgets on Dubai residential, commercial, and industrial tenders.",
    excerpt:
      "Practical ways to tighten preliminary and detailed Bills of Quantities (BOQ) before tender so contractors and developers avoid mid-project variations.",
    keyPoints: [
      "Separate preliminary budgetary estimates from tender-ready detailed BOQs with supporting take-offs.",
      "Tie quantity schedules directly to coordinated 3D BIM models to eliminate double counting.",
      "Use value engineering during Detailed Design to trim material waste without weakening performance.",
    ],
    sections: [
      {
        heading: "Why Tender Variations Start With Weak Take-Offs",
        body: "When tender drawings are rushed or uncoordinated, quantity surveyors are forced to rely on allowances and provisional sums. On competitive Dubai tenders, those gaps quickly turn into variation claims once reinforcement, ductwork, or piping hits the site. Clear supporting measurement sheets protect both the client and the contractor.",
      },
      {
        heading: "Pairing Model-Based Quantities With Local Specifications",
        body: "By extracting concrete volumes, steel tonnages, duct areas, and piping lengths directly from verified 3D models—and cross-checking them against technical specifications and datasheets—project teams get an auditable baseline for procurement, rate comparison, and interim payment certification.",
      },
      {
        heading: "Targeted Value Engineering Without Cutting Quality",
        body: "Effective value engineering looks at constructability: standardizing steel sections, optimizing sheet metal fabrication bends for India-based production, simplifying congested MEP routing, and reducing non-standard site joints. These adjustments lower total installed cost while keeping structural safety and maintenance access intact.",
      },
    ],
    relatedServiceSlugs: ["quantity-surveying-project-assurance", "mechanical-piping-fabrication"],
    image:
      "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1400&q=80",
    imageAlt: "Engineering blueprints and BOQ estimation review for Dubai construction projects",
  },
];

export const FAQS: FaqItem[] = [
  {
    category: "Operating Model",
    question: "How does Mu'jiza's UAE Project Team and India Engineering Team model work?",
    answer:
      "Our UAE front-end team manages client meetings, site measurements, consultant coordination, authority approvals, project management, and site support. Simultaneously, our India engineering hub executes 3D modeling, 2D production/shop drawings, BOMs, design calculations, DFM/DFA, CNC/CAM programming, and documentation.",
  },
  {
    category: "Services",
    question: "What Civil and Mechanical engineering services does Mu'jiza provide?",
    answer:
      "In Civil & Infrastructure, we cover site development, grading, drainage, surveying, structural RC/steel design, architectural planning, 3D/4D BIM, MEP, and BOQ estimation. In Mechanical & Manufacturing, we deliver HVAC & MEP BIM, piping, fabrication engineering, FEA analysis, machine component design, sheet metal production support, and CNC/CAM documentation.",
  },
  {
    category: "Process",
    question: "What is your standard engineering design workflow?",
    answer:
      "We follow a structured 5-step process: (1) Understanding Requirements, (2) Planning & Concept Development, (3) Detailed Design, (4) Review & Modification, and (5) Final Delivery—supported by Design Brief Reports (DBR), preliminary/detailed estimates, and quality control management.",
  },
  {
    category: "Manufacturing",
    question: "Does Mu'jiza support manufacturing and product sourcing?",
    answer:
      "Yes. Mu'jiza Designs sources and manufactures precision products in India, providing complete manufacturing support including DFM/DFA, sheet metal production documentation, BOMs, and CNC/CAM programming alongside UAE installation support.",
  },
  {
    category: "Engagement",
    question: "Can engineering consultancies and contractors outsource CAD/BIM or BOQ packages to Mu'jiza?",
    answer:
      "Yes. We serve residential, commercial, industrial, manufacturing, product development, and engineering consultancy clients—providing dedicated engineering outsourcing, CAD drafting, 3D BIM modeling, shop drawings, and quantity surveying.",
  },
  {
    category: "UAE Coverage",
    question: "Which areas in Dubai and the UAE do you serve?",
    answer:
      "Our UAE front-end team supports clients across Dubai—including Business Bay, Downtown Dubai, JLT, Dubai Silicon Oasis, and JAFZA—as well as projects in Abu Dhabi, Sharjah, and the wider UAE, backed by our engineering and manufacturing hub in India.",
  },
  {
    category: "Approvals",
    question: "Do you prepare drawing packages for Dubai authority approvals?",
    answer:
      "Yes. Our front-end team coordinates local submission requirements and consultant reviews aligned with Dubai Municipality (DM), Trakhees, DDA, and DEWA workflows, while our back-end engineering team produces coordinated drawings, calculations, and revision response packages.",
  },
  {
    category: "Contact",
    question: "How can we request a technical consultation or quotation?",
    answer:
      "You can submit your project requirements through our Contact page, email mujizadesigns@gmail.com, or reach us directly on +971 56 454 9460 (WhatsApp).",
  },
];

export const UNRESOLVED_CLIENT_ITEMS = [
  "Exact Dubai street/office address and P.O. Box (for Google Maps embed and footer postal address; PDF lists 'UAE | INDIA' and Dubai-based operations without street address).",
  "Completed project case studies with client names, project locations, built areas, and completion years (omitted to avoid fabricating portfolio claims).",
  "Official trade license number, Dubai Municipality / DM / ISO certification numbers (omitted until verified by client).",
  "Exact team headcount, years in operation, and leadership biographies (not present in Mujiza design.pdf).",
  "Custom client-owned project photography or rendered 3D BIM portfolio imagery (currently using clearly labeled representative sector visuals).",
] as const;

export const ENGINEERING_SCOPE_PACK = [
  {
    code: "01",
    title: "MEP Incorporation in Architectural Planning",
    description: "Integrating HVAC, electrical, and plumbing corridors early in spatial master planning.",
  },
  {
    code: "02",
    title: "MEP Incorporation in Structural Design",
    description: "Coordinating structural sleeves, slab penetrations, and load allowances before casting.",
  },
  {
    code: "03",
    title: "Design Brief Report (DBR)",
    description: "Formal technical basis of design covering project criteria, codes, and system assumptions.",
  },
  {
    code: "04",
    title: "Preliminary Budgetary Estimate",
    description: "Early-stage cost benchmarking to align design ambition with commercial feasibility.",
  },
  {
    code: "05",
    title: "Detailed Engineering Services Layouts",
    description: "Authority- and construction-ready 2D/3D engineering layouts across all disciplines.",
  },
  {
    code: "06",
    title: "Detailed Estimate with Supporting Documents",
    description: "Itemized Bill of Quantities (BOQ) and take-off schedules backed by model quantities.",
  },
  {
    code: "07",
    title: "Technical Specifications with Datasheets",
    description: "Material, equipment, and performance specifications with vendor-ready datasheets.",
  },
  {
    code: "08",
    title: "Construction Management",
    description: "UAE-based site coordination, technical RFI resolution, and execution oversight.",
  },
  {
    code: "09",
    title: "Quality Control Management",
    description: "Multi-stage design verification, revision tracking, and installation QA/QC audits.",
  },
] as const;

export const DISCIPLINE_BREAKDOWN = {
  civil: {
    eyebrow: "Civil, Structural & Infrastructure — UAE & India",
    title: "Civil & Infrastructure Engineering Scope",
    description:
      "End-to-end civil design, surveying integration, structural engineering, architectural planning, and 3D BIM coordination for residential, commercial, healthcare, and industrial developments.",
    items: [
      "Site Development, Grading, Stormwater Drainage & Water Distribution",
      "Pavement & Roadway Design",
      "Topographical, Boundary, Engineering & Construction Layout Surveys",
      "Reinforced Concrete, Steel Structures, Foundation Engineering & Seismic Analysis",
      "Architectural & Master Planning (including Healthcare / Hospital Architecture)",
      "3D / 4D BIM Modeling, Clash Detection & Virtual Design Construction",
      "MEP Engineering (HVAC, EHT/HT/LT Power Distribution, Public Health Engineering)",
      "Shop & As-Built Drawings, Quantity Estimation & BOQ Services",
      "CAD Drafting, 3D Modelling & Rendering, Value Engineering & Energy Audits",
    ],
  },
  mechanical: {
    eyebrow: "Mechanical, CAD & India Manufacturing Support",
    title: "Mechanical Design & Fabrication Scope",
    description:
      "Precision mechanical engineering, FEA validation, piping layouts, and manufacturing-focused documentation backed by Mu'jiza's India sourcing and sheet metal production ecosystem.",
    items: [
      "HVAC & MEP BIM Coordination & Mechanical / Piping Layouts",
      "Machine Component Design & Parametric Product Engineering",
      "Fabrication Engineering & Production Line Documentation Support",
      "FEA, Engineering & Structural Stress Analysis",
      "Sheet Metal Production Support (India) & Manufacturing-Focused Interior Design",
      "Bill of Materials (BOM) & Revision-Controlled Production Documentation",
      "Design for Manufacturability (DFM) & Design for Assembly (DFA)",
      "CNC / CAM Programming Support & Complete Manufacturing Support",
      "Dedicated Mechanical CAD Drafting & Engineering Outsourcing",
    ],
  },
} as const;
