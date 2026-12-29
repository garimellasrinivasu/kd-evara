import { villaElevations, FALLBACK_IMAGE } from "./gallery";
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
  corporateOffice: "Kalpavruksha Developers, Bowrampet Road, Hyderabad, Telangana 500043",
  siteOffice: "Kalpavruksha’s EVARA, Gowdavelli-Dundigal Road, Hyderabad, Telangana",
  siteMapUrl: "https://maps.app.goo.gl/A7puT9JaNgAy4WWQ7",
  corporateMapUrl: "https://maps.app.goo.gl/STA2YJSMYFF8tvJr9",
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
      { label: "Leadership and vision", href: "/about/leadership" },
    ],
  },
  {
    label: "Projects",
    href: "/project",
    children: [
      { label: "Ongoing", href: "/project#ongoing" },
      { label: "Upcoming", href: "/project#upcoming" },
      { label: "Completed", href: "/project#completed" },
    ],
  },
  { label: "Gallery", href: "/gallery" },
  { label: "Blogs", href: "/blogs" },
  { label: "Contact Us", href: "/contact" },
];

// The ongoing project: Evara
export const project = {
  name: "Evara",
  tagline: "Elevating Luxury Living",
  kind: "HMDA approved villas",
  place: "Dundigal, Exit No. 5, Hyderabad",
  siteAddress: "Dundigal, Exit No. 5 (ORR), Hyderabad",
  intro:
    "Evara is a villa community of 111 villas on 6.35 acres at Dundigal, Exit No. 5. Elevating luxury living with a premium clubhouse and a full range of lifestyle amenities.",
  approval: "HMDA approved",
  mapEmbedUrl: "https://maps.google.com/maps?q=17.608829,78.431950&z=17&output=embed", // Google Maps "Embed a map" src link for the exact pin
  brochureUrl: "", // e.g. /brochure/evara.pdf (put the file in the public folder)
  sizes: ["Any", "167 – 190 sq. yds", "191 – 223 sq. yds"],
  hero: villaElevations()[0]?.src ?? FALLBACK_IMAGE, // first synced villa elevation
};

export const stats = [
  { v: "6.35", u: "Acres", l: "Villa community" },
  { v: "111", u: "Villas", l: "Luxury villas" },
  { v: "167–223", u: "", l: "Sq. yards plots" },
  { v: "HMDA", u: "", l: "Approved" },
];

export const trust = [
  { icon: "shield", t: "HMDA approved", d: "Approved project at Dundigal, Exit No. 5" },
  { icon: "wall", t: "Premium clubhouse", d: "Multipurpose hall, gym and indoor games" },
  { icon: "bolt", t: "24/7 security", d: "A safe villa community with EV car charging provision" },
];

export const amenities = [
  { icon: "wall", t: "Premium clubhouse" },
  { icon: "ev", t: "EV car charging provision" },
  { icon: "shield", t: "24/7 security" },
  { icon: "hall", t: "Multipurpose hall" },
  { icon: "game", t: "Indoor games" },
  { icon: "amph", t: "Amphitheatre" },
  { icon: "tree", t: "Children’s play area" },
  { icon: "park", t: "Park and lawn" },
  { icon: "ball", t: "Cricket net" },
  { icon: "ball", t: "Pickle ball court" },
  { icon: "cycle", t: "Cycling and jogging track" },
  { icon: "gym", t: "Gym" },
];

export const evaraFacts: [string, string][] = [
  ["Project", "Evara by Kalpavruksha Developers"],
  ["Project type", "Luxury villas"],
  ["Location", "Dundigal"],
  ["Land", "6.35 acres"],
  ["Total villas", "111 villas"],
  ["Plot sizes", "167 – 223 sq. yards"],
  ["Approval", "HMDA approved"],
  ["RERA no.", "To be added"],
  ["Clubhouse", "Premium clubhouse with multipurpose hall, gym and indoor games"],
];

export const villaImages = villaElevations().slice(0, 4);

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
  { v: "6.35 Acres", l: "Evara villa community" },
];

// Shown on the Leadership page, just above the Managing Director's profile.
export const blessings = {
  kicker: "With blessings and gratitude",
  lines: [
    "Kalpavruksha Developers was established with the good wishes and blessings of Sri Narendra Kamaraju garu, Chairman & Managing Director of Praneeth Group.",
    "We are deeply grateful for his support in making this company a reality.",
  ],
};

export const md = {
  name: "Nanubala Bala Prakash",
  title: "Managing Director, Kalpavruksha Developers",
  sub: "Former Co-Founder Partner, Sri Developers",
  photo: "/team/bala-prakash-v2.jpg",
  summary: [
    "Civil engineering professional and real estate entrepreneur with 28+ years of on-ground project execution and development experience in the Indian residential real estate industry. His focus is the planning, construction and delivery of premium villa communities and apartment developments across Hyderabad and Telangana.",
    "He began his career in 1998 as a Site Engineer with civil contracting firms in and around Hyderabad. From 2007 to 2016 he worked with the Praneeth Group, rising from Project Manager to Assistant General Manager (Projects). He then co-founded Sri Developers (2017 to 2024) before founding Kalpavruksha Developers in 2024, where he is Founder & Managing Director.",
  ],
  figures: [
    { v: "28+", l: "Years of civil engineering and real estate experience" },
    { v: "600+", l: "Villas executed and delivered" },
    { v: "15 L+", l: "Sq. ft. of villa construction executed" },
    { v: "5 L+", l: "Sq. ft. delivered as a promoter" },
  ],
  expertise: [
    "Villa communities (3 BHK, 4 BHK, row houses) and high-rise apartments, built end to end",
    "Own-promoter experience, from land purchase to final handover",
    "Master plan and home design, with architects and structural engineers",
    "Construction planning: cost estimates, contractors and site supervision",
    "Quality checks on structure, finishing, plumbing and electrical work",
    "HMDA / GHMC approvals, RERA documentation and occupancy certificates",
    "Scheduling and progress tracking for large, multi-acre projects",
    "Site safety, labour management and legal compliance",
    "Smooth handover, snag closure and after-sales technical support",
  ],
};

export const missionVision = {
  mission:
    "To deliver trust through quality, integrity and on-time delivery: well-planned homes, built with attention to detail and handed over with complete documentation.",
  vision:
    "To build communities that go beyond housing: green and well connected, in locations chosen for long-term growth, where families feel at home for generations.",
};

export const coreValues = [
  { img: "/about/values/customer-first.webp", t: "Customer first", d: "Every decision begins with what the buyer and the family need, from the first site visit to registration and handover." },
  { img: "/about/values/transparency.webp", t: "Transparency", d: "Approved layouts, clear titles and registered agreements, with every document open to verification before you book." },
  { img: "/about/values/quality.webp", t: "Quality in construction", d: "Sound engineering, good materials and careful supervision, backed by 28+ years of site experience." },
  { img: "/about/values/timely-delivery.webp", t: "Timely delivery", d: "A home is a family’s most important investment. We plan realistically and keep our commitments." },
  { img: "/about/values/thoughtful-design.webp", t: "Thoughtful design", d: "Vastu-aware planning, modern amenities and green communities designed for everyday comfort." },
  { img: "/about/values/lasting-communities.webp", t: "Lasting communities", d: "We create spaces where neighbours connect and families belong, and we stay available after handover." },
];

export const commitments = [
  { t: "Approved and verified", d: "HMDA-approved projects with clear documentation." },
  { t: "Fair, upfront pricing", d: "Honest value, with no hidden charges." },
  { t: "Regular updates", d: "Construction progress shared with buyers." },
  { t: "After-sales support", d: "A named contact for registration and handover." },
];

export const companyProfile = {
  intro: [
    "Kalpavruksha Developers is a Hyderabad-based real estate company creating residential and commercial spaces, with a focus on premium villa communities in the city’s high-growth corridor. We are built on hands-on civil engineering experience, with a focus on well-located land, clear documentation and careful construction, so families can invest in their homes with confidence.",
    "Our approach is simple: choose the right location, plan the community carefully, build to a high standard and hand over on time.",
  ],
  pillars: [
    { img: "/about/pillars/prime-locations.webp", t: "Prime locations", d: "Sites picked for connectivity, infrastructure and long-term appreciation, close to the Outer Ring Road." },
    { img: "/about/pillars/engineering.webp", t: "Engineering-led delivery", d: "Planning and construction guided by decades of hands-on civil engineering experience." },
    { img: "/about/pillars/community-living.webp", t: "Community living", d: "Clubhouse, landscaped open spaces, security and modern amenities within a villa community." },
    { img: "/about/pillars/hmda-approved.webp", t: "HMDA approved, fully documented", d: "HMDA-approved layouts and clear documentation, so buyers can decide with confidence." },
  ],
};

// Drone clips for the home page hero. Put the files in public/videos/ with these names.
// One edited reel (5 drone clips, ~43s, crossfaded). The old single clips stay in /public/videos as backups.
export const heroVideos = ["/videos/hero-reel.mp4"];
export const heroPoster = "/videos/hero-reel-poster.jpg";

export const heroStats = [
  { to: 28, suffix: "+", label: "Years of experience" },
  { to: 111, suffix: "", label: "Villas at Evara" },
  { to: 6.35, suffix: "", label: "Acres villa community", decimals: 2 },
  { text: "HMDA", label: "Approved project" },
];

// Real customer reviews go here. Leave empty until you have genuine ones: placeholders show instead.
export const testimonials: { name: string; project?: string; text: string; photo?: string }[] = [
  { name: "Prasad", project: "Independent villa owner", text: "I still remember the independent house Prakash Garu constructed for us in Secunderabad back in 2005. His dedication, attention to quality and commitment left a lasting impression on our family. Even after all these years, we remember the experience with great satisfaction. It’s wonderful to see his journey continue with projects like EVARA." },
  { name: "Administrative Head", project: "SGS Ashram", text: "The dedication shown by Prakash Garu and his team throughout the SGS Ashram project was commendable. Their responsiveness, commitment to quality and willingness to address our requirements made the association a good experience." },
  { name: "Rajesh Kumar", project: "Flat owner", text: "Our experience with Srinivasam gave us a positive impression of Prakash Garu. We are happy to explore another opportunity with his new venture, EVARA." },
  { name: "Ajay Kumar", project: "Villa owner", text: "Good construction practices and timely project progress make EVARA an interesting choice. We look forward to our dream villa taking shape." },
  { name: "P Srinivas Rao", project: "Kalpavruksha’s EVARA", text: "Having known Prakash Garu for some time, his vision and commitment give us confidence. EVARA is another project we’re excited to be associated with." },
];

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


export const locationAdvantages: [string, string][] = [
  ["Close to", "Proposed IT Park, Kandlakoya"],
  ["2 min", "Marri Laxman Reddy Engineering College"],
  ["2 min", "Aeronautical Engineering College"],
  ["5 min", "Vitalis International School"],
  ["6 min", "ORR Exit 5"],
  ["6 min", "Ryan International School"],
  ["10 min", "Arundhathi Institute of Medical Sciences & Hospitals"],
];
