// ALL website content lives in src/data. Edit these files to change text, numbers and images.
// Items marked "to be added" are placeholders.

export const company = {
  name: "Kalpavruksha Developers",
  tagline: "Crafting Spaces, Shaping Future.",
  phone: "+91 99596 15846",
  phone2: "+91 91210 47799",
  whatsapp: "919959615846", // digits only, with country code
  email: "info@kalpavrukshadevelopers.com", // placeholder
  website: "www.kalpavrukshadevelopers.com",
  corporateOffice: "Bowrampet Road, Hyderabad, Telangana 500043",
  siteOffice: "Gowdavelli-Dundigal Road, Hyderabad, Telangana",
  legalName: "", // e.g. "Kalpavruksha Developers Private Limited"
  cin: "", // company CIN, if applicable
  rera: "", // RERA registration number for Evara, once available
};

export const nav: { label: string; href: string; children?: { label: string; href: string }[] }[] = [
  { label: "Home", href: "/" },
  {
    label: "About Us",
    href: "/about",
    children: [
      { label: "Company profile", href: "/about" },
      { label: "Leadership", href: "/about/leadership" },
      { label: "Mission and values", href: "/about/mission-values" },
    ],
  },
  {
    label: "Projects",
    href: "/project",
    children: [
      { label: "Completed", href: "/project#completed" },
      { label: "Ongoing", href: "/project#ongoing" },
      { label: "Upcoming", href: "/project#upcoming" },
    ],
  },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
];

// The ongoing project: Evara
export const project = {
  name: "Evara",
  tagline: "Elevating Luxury Living",
  kind: "HMDA approved villas",
  place: "Dundigal, Exit No. 5, Hyderabad",
  siteAddress: "Dundigal, Exit No. 5 (ORR), Hyderabad",
  intro:
    "Evara is a gated community of 111 villas on 6.35 acres at Dundigal, Exit No. 5. Elevating luxury living with a premium clubhouse and a full range of lifestyle amenities.",
  approval: "HMDA approved",
  mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4680.498973748959!2d78.37869247591304!3d17.563084197718453!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb8d0078b4ab7b%3A0xb537efbf69245d77!2sKalpavruksha%20Developers!5e1!3m2!1sen!2sin!4v1796143860128!5m2!1sen!2sin", // Google Maps "Embed a map" src link for the exact pin
  brochureUrl: "", // e.g. /brochure/evara.pdf (put the file in the public folder)
  sizes: ["Any", "167 – 190 sq. yds", "191 – 223 sq. yds"],
  hero: "/evara/entrance.jpg",
};

export const stats = [
  { v: "6.35", u: "Acres", l: "Gated community" },
  { v: "111", u: "Villas", l: "Luxury villas" },
  { v: "167–223", u: "", l: "Sq. yards plots" },
  { v: "HMDA", u: "", l: "Approved" },
];

export const trust = [
  { icon: "shield", t: "HMDA approved", d: "Approved project at Dundigal, Exit No. 5" },
  { icon: "wall", t: "Premium clubhouse", d: "Multipurpose hall, gym and indoor games" },
  { icon: "bolt", t: "24/7 security", d: "A safe, gated community with 2 car EV charging" },
];

export const amenities = [
  { icon: "wall", t: "Premium clubhouse" },
  { icon: "ev", t: "2 car EV charging" },
  { icon: "shield", t: "24/7 security" },
  { icon: "hall", t: "Multipurpose hall" },
  { icon: "game", t: "Indoor games" },
  { icon: "amph", t: "Amphitheatre" },
  { icon: "tree", t: "Children’s play area" },
  { icon: "ball", t: "Cricket net" },
  { icon: "ball", t: "Pickle ball court" },
  { icon: "cycle", t: "Cycling and jogging track" },
  { icon: "gym", t: "Gym" },
];

export const evaraFacts: [string, string][] = [
  ["Project", "Evara by Kalpavruksha Developers"],
  ["Project type", "Luxury villas"],
  ["Location", "Dundigal, Exit No. 5 (ORR), Hyderabad"],
  ["Land", "6.35 acres"],
  ["Total villas", "111 villas"],
  ["Plot sizes", "167 – 223 sq. yards"],
  ["Approval", "HMDA approved"],
  ["RERA no.", "To be added"],
  ["Clubhouse", "Premium clubhouse"],
];

export const villaImages = [
  { src: "/evara/villa-row-front.jpg", alt: "Evara villas, front elevation" },
  { src: "/evara/villa-single-a.jpg", alt: "Evara villa elevation with balcony" },
  { src: "/evara/villa-single-b.jpg", alt: "Evara villa, front view" },
  { src: "/evara/villa-row-angle.jpg", alt: "Evara villas, street view" },
];

export const brochure = {
  title: "Evara Brochure",
  pages: "Villa elevations, clubhouse, amenities and project details.",
  points: [
    "Project overview: 111 villas on 6.35 acres",
    "Villa elevations and plot sizes (167 – 223 sq. yds)",
    "Premium clubhouse and amenities",
    "HMDA approval and RERA details",
    "Location at Dundigal, Exit No. 5",
  ],
};

export const leadership = [{ name: "Nanubala Bala Prakash", role: "Managing Director" }];

export const values = [
  { t: "Transparency", d: "Clear titles, registered agreements and approved layouts – every document available for verification." },
  { t: "Quality", d: "Infrastructure built to last: proper roads, drainage, power and water, delivered on schedule." },
  { t: "Long-term value", d: "Locations chosen for growth, so that every plot is a sound investment for the family." },
  { t: "Customer first", d: "Honest guidance from the first site visit to registration and beyond." },
];

export const companyMilestones = [
  { v: "2024", l: "Kalpavruksha Developers established" },
  { v: "111", l: "Villas at Evara, Dundigal" },
  { v: "6.35 Acres", l: "Evara gated community" },
];

export const md = {
  name: "Nanubala Bala Prakash",
  title: "Managing Director, Kalpavruksha Developers",
  sub: "Former Co-Founder Partner, Sri Developers",
  photo: "/team/bala-prakash-v2.jpg",
  summary: [
    "Civil engineering professional and real estate entrepreneur with 28+ years of on-ground project execution and development experience in the Indian residential real estate industry. His focus is the planning, construction and delivery of premium villa communities and apartment developments across Hyderabad and Telangana.",
    "His career blends a decade-long tenure with the Praneeth Group (2007 to 2016), where he executed and delivered 632 villa units aggregating 11.45 lakh sq. ft. of built-up area, with nearly a decade as an own promoter: Co-Founder of Sri Developers (2017) and Founder & Managing Director of Kalpavruksha Developers (2024).",
  ],
  figures: [
    { v: "28+", l: "Years of civil engineering and real estate experience" },
    { v: "632", l: "Villas executed and delivered" },
    { v: "11.45 L", l: "Sq. ft. of villa construction executed" },
    { v: "5 L+", l: "Sq. ft. delivered as a promoter" },
  ],
  career: [
    { years: "2024 – Present", role: "Founder & Managing Director", org: "Kalpavruksha Developers", text: "Established Kalpavruksha Developers in 2024 as sole promoter, with a focus on premium villa communities in Hyderabad’s high-growth corridor. Direct, end-to-end accountability for land aggregation, design, statutory approvals, civil construction, sales and customer handover. Flagship project: Evara villa community at Dundigal." },
    { years: "2017 – 2024", role: "Co-Founder Partner", org: "Sri Developers", text: "Co-founded Sri Developers in 2017, a partnership firm focused on residential villa, apartment and institutional / charitable construction projects across Telangana and Andhra Pradesh. Responsibilities included partner-level governance, project planning, civil execution oversight and customer delivery management." },
    { years: "2007 – 2016", role: "Project Manager / Assistant General Manager (Projects)", org: "Praneeth Group", text: "Close to a decade with the Praneeth Group, growing from Project Manager to Assistant General Manager (Projects), owning villa community and apartment developments across western Hyderabad (Mallampet, Bowrampet, Beeramguda and Bachupally). Work covered master plan and unit design coordination, BOQ preparation and contracting, vendor and labour management, on-site civil and MEP execution, RCC and finishing quality control, statutory liaison with HMDA / GHMC, and customer handover and post-handover support." },
    { years: "1998 – 2007", role: "Site Engineer", org: "Civil contracting firms", text: "Nine years as a Site Engineer with reputed civil contracting firms in and around Hyderabad, gaining hands-on exposure across the full construction lifecycle: earthwork and excavation, RCC framing, masonry, plastering, plumbing and electrical coordination, finishing trades and final handover." },
  ],
  expertise: [
    "End-to-end execution of large villa communities (3 BHK / 4 BHK / row houses) and high-rise apartment projects",
    "Own-promoter experience across the project lifecycle: land aggregation, due diligence, JD / JV structuring, design, financing, execution, sales and handover",
    "Master plan, unit plan and architectural design coordination with consultant architects and structural engineers",
    "Civil construction management: BOQ preparation, vendor and sub-contractor empanelment, rate analysis, contracting and on-site supervision",
    "RCC, masonry and finishing quality control; MEP, plumbing and external development coordination",
    "Statutory approvals and liaison: HMDA / GHMC building and layout permissions, RERA documentation, occupancy certificates",
    "Project planning, scheduling and progress monitoring for multi-block, multi-acre developments",
    "Construction safety, site labour management and statutory compliance",
    "Customer handover protocols, snag list closure and post-handover technical support",
  ],
  education: { degree: "Diploma in Civil Engineering", body: "State Board of Technical Education & Training", year: "1991" },
};

export const missionVision = {
  mission:
    "To deliver trust through quality, integrity and on-time delivery: well-planned homes, built with attention to detail and handed over with complete documentation.",
  vision:
    "To build communities that go beyond housing: gated, green and well connected, in locations chosen for long-term growth, where families feel at home for generations.",
};

export const coreValues = [
  { t: "Customer first", d: "Every decision begins with what the buyer and the family need, from the first site visit to registration and handover." },
  { t: "Transparency", d: "Approved layouts, clear titles and registered agreements, with every document open to verification before you book." },
  { t: "Quality in construction", d: "Sound engineering, good materials and careful supervision, backed by 28+ years of site experience." },
  { t: "Timely delivery", d: "A home is a family’s most important investment. We plan realistically and keep our commitments." },
  { t: "Thoughtful design", d: "Vastu-aware planning, modern amenities and gated, green communities designed for everyday comfort." },
  { t: "Lasting communities", d: "We create spaces where neighbours connect and families belong, and we stay available after handover." },
];

export const commitments = [
  { t: "Approved and verified", d: "HMDA-approved projects with clear documentation." },
  { t: "Fair, upfront pricing", d: "Honest value, with no hidden charges." },
  { t: "Regular updates", d: "Construction progress shared with buyers." },
  { t: "After-sales support", d: "A named contact for registration and handover." },
];

export const companyProfile = {
  intro: [
    "Kalpavruksha Developers is a Hyderabad-based real estate company focused on premium villa communities in the city’s high-growth corridor. The company is led by Nanubala Bala Prakash, a civil engineer with more than 28 years of experience in planning, construction and project delivery.",
    "Our approach is simple: choose the right location, plan the community carefully, build to a high standard and hand over on time. Our flagship project, Evara, is an HMDA-approved gated villa community at Dundigal, Exit No. 5.",
  ],
  pillars: [
    { t: "Prime locations", d: "Sites picked for connectivity, infrastructure and long-term appreciation, close to the Outer Ring Road." },
    { t: "Engineering-led delivery", d: "Planning and construction guided by decades of hands-on civil engineering experience." },
    { t: "Complete lifestyle", d: "Clubhouse, landscaped open spaces, security and modern amenities within a gated community." },
    { t: "Approved and transparent", d: "HMDA approvals and clear documentation, so buyers can decide with confidence." },
  ],
};

// Drone clips for the home page hero. Put the files in public/videos/ with these names.
export const heroVideos = ["/videos/drone-1.mp4", "/videos/drone-2.mp4"];

export const heroStats = [
  { to: 28, suffix: "+", label: "Years of experience" },
  { to: 111, suffix: "", label: "Villas at Evara" },
  { to: 6.35, suffix: "", label: "Acres gated community", decimals: 2 },
  { text: "HMDA", label: "Approved project" },
];

// Real customer reviews go here. Leave empty until you have genuine ones: placeholders show instead.
export const testimonials: { name: string; project?: string; text: string; photo?: string }[] = [];

export const homeAbout = [
  "We believe that great spaces begin with a strong foundation of trust. As a real estate development company, we are dedicated to creating thoughtfully designed residential and commercial spaces that bring together quality, comfort, and lasting value.",
  "With integrity at the heart of everything we do, we combine modern design, superior craftsmanship, and meticulous planning to turn aspirations into reality. Our commitment to transparency, timely delivery, and customer satisfaction guides us through every stage of development.",
  "We build more than just structures — we create places where families make memories, businesses flourish, and communities grow. Every project is a reflection of our promise to build better, deliver excellence, and earn trust that lasts for generations.",
];

export const homeStory = [
  "Life is a collection of moments, milestones, and new beginnings. From the excitement of owning your first home to the joy of watching your family grow, every chapter deserves a special place of its own.",
  "At Kalpavruksha Developers, we understand that choosing a home is a deeply personal journey. It is about finding a space that reflects your individuality, complements your lifestyle, and gives you the freedom to imagine a future of your own.",
  "Whether it is a quiet morning on your balcony, a festive gathering with loved ones, or the simple comfort of returning home after a long day, it is these everyday moments that make a place truly yours. We believe the most beautiful stories are not written on paper, but lived within the walls we call home.",
];
