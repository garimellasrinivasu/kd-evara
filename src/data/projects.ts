// Completed projects. Add another project by copying one of the objects below.
// Images live in public/projects/<slug>/ and are fetched by scripts/download-images.ps1.
// Videos: add { title, url } with a YouTube link or an mp4 path, e.g. { title: "Walkthrough", url: "https://www.youtube.com/watch?v=XXXX" }.

export type Img = { src: string; alt: string };
export type Plan = { title: string; size?: string; note: string; src: string };

export type CompletedProject = {
  slug: string;
  name: string;
  type: string;
  location: string;
  status: string;
  developer: string;
  summary: string;
  description: string[];
  hero: string; // leave empty until photos are available
  intro?: Img[];
  highlights?: { t: string; d?: string }[];
  facts: [string, string][];
  planSets?: { title: string; note?: string; plans: Plan[] }[];
  amenities?: { title: string; items: string[]; src: string }[];
  phases?: { title: string; text: string; src: string }[];
  gallery: Img[];
  videos?: { title: string; url: string }[];
  locationAdvantages?: string[];
  specifications?: { t: string; d: string }[];
  mapEmbedUrl?: string;
  brochureUrl?: string;
  sourceUrl: string;
};

const WOOD = "Wooden flooring is shown for illustrative purposes only and is not included in the final output by default.";
const pad = (i: number) => String(i + 1).padStart(2, "0");
const many = (b: string, prefix: string, n: number, alt: string): Img[] =>
  Array.from({ length: n }, (_, i) => ({ src: `${b}/${prefix}-${pad(i)}.webp`, alt: `${alt} ${i + 1}` }));

const bl = "/projects/praneeth-pranav-blooms";
const sa = "/projects/sri-ganapathy-sachchidhananda-ashram";
const sk = "/projects/abbkn-satram";
const sn = "/projects/sri-nivasam";

const nivasamPlans = (prefix: string): Plan[] => {
  const rows: [string, string, string][] = [
    ["2BHK / East Facing", "1200 SFT", "Flats# 21, 23, 27 & 29"],
    ["2BHK / East Facing", "1200 SFT", "Flats# 22, 28"],
    ["2BHK / West Facing", "1200 SFT", "Flats# 24, 26, 30 & 32"],
    ["2BHK / West Facing", "1200 SFT", "Flats# 25 & 31"],
    ["2BHK / East Facing", "1258 SFT", "Flats# 12, 13, 14 & 15"],
    ["2BHK / West Facing", "1258 SFT", "Flats# 2, 3, 4 & 5"],
    ["3 BHK / East Facing", "1574 SFT", "Flats# 11"],
    ["3 BHK / North Facing", "1574 SFT", "Flats# 7, 8, 9 & 10"],
    ["3 BHK / West Facing", "1574 SFT", "Flats# 6"],
    ["3 BHK / East Facing", "1700 SFT", "Flats# 16, 18 & 20"],
    ["3 BHK / West Facing", "1700 SFT", "Flats# 1, 17 & 19"],
  ];
  return rows.map(([title, size, note], i) => ({ title, size, note, src: `${sn}/${prefix}-${pad(i)}.webp` }));
};

export const completedProjects: CompletedProject[] = [
  {
    slug: "sri-nivasam",
    name: "Sri Nivasam",
    type: "2 and 3 BHK apartments",
    location: "Bachupally, Hyderabad",
    status: "Completed",
    developer: "Sri Developers",
    summary: "A gated neighbourhood of 190 flats on 2 acres, with 8 feet wide corridors, 9 elevators and a 10,000 SFT club house.",
    description: [
      "Thoughtfully designed homes and commercial spaces built with quality, trust and long-term value in mind. Delivering well-planned properties that combine modern living, strong construction and prime locations.",
      "Sri Nivasam is a gated neighbourhood spread across 2 acres of land that can accommodate 190 families. It is designed to assure maximum peace, serenity and abundance of light and air, with an 8 feet corridor, 9 elevators and a service lift. The club house also equips everything you need.",
    ],
    hero: `${sn}/landing.webp`,
    intro: [
      { src: `${sn}/aerial.webp`, alt: "Sri Nivasam aerial view" },
      { src: `${sn}/clubhouse.webp`, alt: "Sri Nivasam club house" },
    ],
    highlights: [
      { t: "2 Acres", d: "of land" },
      { t: "Coworking", d: "space" },
      { t: "190", d: "flats" },
      { t: "Solar power", d: "common areas" },
      { t: "8 ft wide", d: "corridors" },
    ],
    facts: [
      ["Project type", "2 BHK and 3 BHK apartments"],
      ["Location", "Bachupally, Hyderabad"],
      ["Land", "2 acres, gated community"],
      ["Total flats", "190 flats for 190 families"],
      ["Flat sizes", "1200, 1258, 1574 and 1700 SFT"],
      ["Facings", "East, West and North facing"],
      ["Built-up area", "2.50 lakh sq. ft."],
      ["Club house", "10,000 SFT club house"],
      ["Lifts", "9 elevators and a service lift"],
      ["Developer", "Sri Developers"],
    ],
    planSets: [
      { title: "Floor plans", note: WOOD, plans: nivasamPlans("plan") },
      { title: "Spotlight views", note: WOOD, plans: nivasamPlans("spot") },
    ],
    amenities: [
      { title: "Garden & Landscaping", items: ["Multiple tot-lots", "Badminton court", "Nets for cricket practice", "Half basketball court", "Jogging track", "Benches", "Illuminated internal pathways"], src: `${sn}/amenity-1.webp` },
      { title: "10,000 SFT Club House", items: ["Multipurpose hall", "Terrace swimming pool", "Air-conditioned gymnasium", "Yoga / aerobics room", "Multiple guest rooms", "Indoor games"], src: `${sn}/amenity-2.webp` },
      { title: "24×7 Security", items: ["Solar fencing", "Intercom", "CCTV surveillance"], src: `${sn}/amenity-3.webp` },
      { title: "Unique selling points", items: ["Solar power for common areas", "8 feet wide corridors", "Grey and black water treatment plant", "Entrance lounge and guest lounge", "Service lift", "Electric car and bike charging points"], src: `${sn}/amenity-4.webp` },
      { title: "Other facilities", items: ["100% vaastu compliance", "9 elevators", "Sewage treatment plant", "Generator backup for common areas", "Inverter wiring for each house", "Rain water sump", "Excellent ventilation"], src: `${sn}/amenity-5.webp` },
    ],
    gallery: many(sn, "gallery", 12, "Sri Nivasam photo"),
    videos: [],
    locationAdvantages: [
      "Adjacent to Miyapur – Gandimaisamma highway",
      "0.5 km to Sri Chaitanya Jr College",
      "1 km to VNR Vignana College of Engineering, Silver Oaks School, Keshava Reddy School",
      "4 km to Outer Ring Road (ORR)",
      "3 km to Creek Planet School",
      "4 km to Delhi Public School, Ambitus and Unicent School",
      "5 km to Oakridge International School",
      "5 km to DRK group of institutions",
      "5 km from upcoming ICBT at Miyapur",
      "7 km to JNTU / JNTU metro station",
      "8 km to Miyapur metro",
      "13 km from Hitech City",
      "Close to ATMs, supermarkets, banks and fuel stations",
      "Close to Mamatha Academy of Medical Sciences, Relief Hospital and SLG Hospital",
    ],
    specifications: [
      { t: "Framework", d: "RCC framed structure to withstand wind and seismic loads, Zone II." },
      { t: "Super structure", d: "Machine made CC blocks in cement mortar; external walls of 8 inch thick and internal walls of 4 inch thick." },
      { t: "Plastering & painting", d: "Rich cement mortar plaster for both external and internal walls and ceiling. Premium emulsion paint with luppum finish for internal walls and ceiling. 2 coats of premium brand antifungal paint with textured finish on the elevation and plain finish on other external surfaces. Synthetic enamel paint for MS railings." },
      { t: "Flooring", d: "Hall, kitchen, dining and bedrooms: double charged premium quality vitrified tiles. Toilets and utility: designer tiles. Corridor and balconies: matt finished premium quality tiles." },
      { t: "Painting", d: "Tractor emulsion with Altek or Luppam on internal walls. Birla Wall Care Putty or texture paint on the front side of the external façade as per the elevation, and primer with two coats of exterior paint on the other three external sides." },
      { t: "Kitchen", d: "Granite platform with stainless steel sink. Provision of water in and out points, electrical points for exhaust fan, electrical appliances and water purifier. Remaining appurtenances in owner’s scope." },
      { t: "Lifts", d: "Passenger lifts as per NBC norms with collapsible shutters." },
      { t: "Power back-up", d: "100% power backup through generator for common areas, club house, lifts, water pumps and security checkpoints." },
    ],
    mapEmbedUrl: "https://maps.google.com/maps?q=Sri%20Developers%20Mithila%20Nagari&t=m&z=13&output=embed&iwloc=near",
    brochureUrl: `${sn}/brochure.pdf`,
    sourceUrl: "https://sridevelopers.com/project/sri-nivasam/",
  },
  {
    slug: "praneeth-pranav-blooms",
    name: "Praneeth Pranav Blooms",
    type: "3 BHK luxury villas",
    location: "Bowrampet, Hyderabad",
    status: "Completed · Ready to move",
    developer: "Sri Developers",
    summary: "Skillfully and aesthetically designed 3 BHK villas with optimum ventilation, privacy and green surroundings.",
    description: [
      "Praneeth Pranav Blooms is a residential development offering skillfully and aesthetically designed 3 BHK villas. The project is designed to facilitate perfect living conditions with optimum ventilation, privacy, coupled with fresh and green surroundings. Each villa brings the joy of unhindered living.",
    ],
    hero: `${bl}/hero.webp`,
    intro: [
      { src: `${bl}/intro-1.webp`, alt: "Praneeth Pranav Blooms villas" },
      { src: `${bl}/intro-2.webp`, alt: "Praneeth Pranav Blooms gymnasium" },
    ],
    facts: [
      ["Project type", "3 BHK luxury villas"],
      ["Location", "Bowrampet, Hyderabad"],
      ["Land", "5.00 acres"],
      ["Total villas", "77 villas"],
      ["Built-up area", "1.50 lakh sq. ft."],
      ["Status", "Completed · Ready to move"],
      ["Villa facings", "East facing and West facing villas"],
      ["Club house", "10,000 SFT club house"],
      ["Roads", "40 feet wide roads"],
      ["Developer", "Sri Developers"],
    ],
    planSets: [
      {
        title: "Villa layouts",
        note: WOOD,
        plans: [
          { title: "West facing", note: "All West facing villas floor plan", src: `${bl}/floorplan-west.webp` },
          { title: "East facing", note: "All East facing villas floor plans", src: `${bl}/floorplan-east.webp` },
        ],
      },
    ],
    amenities: [
      { title: "Garden & Landscaping", items: ["Children’s Play Area", "40 feet wide roads"], src: `${bl}/amenity-1.webp` },
      { title: "10,000 SFT Club House", items: ["Multipurpose hall", "Air-conditioned gymnasium", "Multiple guest rooms", "Indoor games"], src: `${bl}/amenity-2.webp` },
      { title: "24×7 Security", items: ["Solar fencing", "Intercom facility", "CCTV surveillance"], src: `${bl}/amenity-3.webp` },
    ],
    gallery: many(bl, "gallery", 27, "Praneeth Pranav Blooms photo"),
    videos: [],
    locationAdvantages: [
      "3 km from ORR exit",
      "0.5 km to Oakridge International School",
      "0.5 km to Sri Chaitanya Junior College",
      "3 km to VNR Vignana Jyothi Institute of Engineering and Technology, Silver Oaks International School, Keshava Reddy School",
      "4 km to Delhi Public School, Ambitus World School, Unicent School",
      "11 km to Jawaharlal Nehru Technological University Hyderabad / JNTU College Metro Station",
      "Close to Mamatha Academy of Medical Sciences, Relief Hospital and SLG Hospital",
    ],
    specifications: [
      { t: "Framework", d: "Reinforced cement concrete." },
      { t: "Super structure", d: "Table moulded bricks in cement mortar for external walls (8 inch thick) and internal walls (4 inch thick). Smooth finish plastering for internal walls and sponge finish to external walls." },
      { t: "Doors & windows", d: "Main door with teak wood frames and teak wood shutters with best quality hardware. Internal doors with teak wood frames and flush doors with best quality hardware. Double-track UPVC windows for all windows." },
      { t: "Electrical installations", d: "Concealed copper wiring with modular switches. Wiring make: Finecab or equivalent. Switches make: Anchor Roma or equivalent." },
      { t: "Ventilation", d: "Aluminium ventilators with provision for exhaust." },
      { t: "Flooring", d: "Vitrified tile flooring in living, dining and kitchen areas. Ceramic tile flooring in toilets with ceramic tile dado up to door height. Granite flooring in corridors on every floor." },
      { t: "Sanitary & plumbing works", d: "Ceramic sanitary ware (such as CERA or equivalent) and CP fittings of Plumber or equivalent make in toilets and kitchen. Three wash basins: one in dining area, one in guest bedroom toilet, and one in master bedroom toilet." },
      { t: "Water supply", d: "Superior quality CPVC piping for internal lines and within compound wall; HDPE piping for all external lines." },
    ],
    mapEmbedUrl: "https://maps.google.com/maps?q=H97J%2B8J4&t=m&z=14&output=embed&iwloc=near",
    sourceUrl: "https://sridevelopers.com/project/praneeth-pranav-blooms/",
  },
  {
    slug: "sri-ganapathy-sachchidhananda-ashram",
    name: "Sri Ganapathy Sachchidhananda Ashram",
    type: "Spiritual ashram",
    location: "Dundigal, Hyderabad",
    status: "Completed",
    developer: "Sri Developers",
    summary: "An ashram dedicated to serene living and the cause of humanity, led by Swamy Ganapathi Sachchidananda.",
    description: [
      "Sri Ganapathi Sachchidananda Ashrama is dedicated to the cause of humanity. The spiritual leader, Swamy Ganapathi Sachchidananda, is a Guru in the Dattatreya Avadhoota lineage.",
      "He believes in ancient Vedic traditions and promotes them through his teachings. He is well-known for his healing powers and meditation music. Swamiji is considered a divine guide who respects every religion and believes that God can be reached through various ways.",
    ],
    hero: `${sa}/hero.webp`,
    intro: [
      { src: `${sa}/intro-1.webp`, alt: "Sri Ganapathy Sachchidhananda Ashram view" },
      { src: `${sa}/intro-2.webp`, alt: "Sri Ganapathy Sachchidhananda Ashram campus" },
    ],
    facts: [
      ["Project type", "Spiritual ashram"],
      ["Location", "Dundigal, Hyderabad"],
      ["Status", "Completed"],
      ["Built-up area", "1.00 lakh sq. ft."],
      ["Spiritual leader", "Swamy Ganapathi Sachchidananda"],
      ["Lineage", "Dattatreya Avadhoota"],
      ["Developer", "Sri Developers"],
    ],
    gallery: many(sa, "gallery", 4, "Sri Ganapathy Sachchidhananda Ashram photo"),
    videos: [],
    mapEmbedUrl: "https://maps.google.com/maps?q=Sri%20Ganapathi%20Sachhidananda%20Swamiji%20Ashram&t=m&z=14&output=embed&iwloc=near",
    sourceUrl: "https://sridevelopers.com/project/sri-ganapathy-sachchidhananda-ashram/",
  },
  {
    slug: "abbkn-satram",
    name: "Akhila Bharatiya Brahmana Karivena Nityannadana Satram",
    type: "Satram, rooms and kitchen",
    location: "Srisailam",
    status: "Completed",
    developer: "Sri Developers",
    summary: "A new campus for Srisailam’s 100+ year old Karivena satram, with a modern kitchen, all AC rooms and student facilities.",
    description: [
      "Srisailam’s Karivena satram marks 100+ years of legacy. This legacy now gets a brand new campus with an absolutely stunning elevation which is second to none.",
      "The kitchen that is well known for its taste, authenticity and cleanliness is revered to be one of the best around and has been ever improving for more than a century. A big thank you to each of our Brahmin community to have achieved this feat of never letting anyone go back hungry for 100+ long years, a divine blessing of Goddess Annapurna.",
      "However, the stay options have been minimal all these years. There have been sincere attempts to enhance the experience and add more rooms, but they have mainly been falling short of funds and ended up being additions to existing structures.",
      "Now, we are determined to give our Karivena satram a new shape with a modern kitchen, chic new premises, all AC rooms and good facilities for students at the Veda Paathashaala.",
      "Sri Developers constructed the Karivena satram, Srisailam. With the blessings of Lord Mallikarjuna, we were awarded the reconstruction of the heritage building of Karivena satram, Srisailam.",
    ],
    hero: `${sk}/hero.webp`,
    intro: [
      { src: `${sk}/intro-1.webp`, alt: "Karivena satram exterior" },
      { src: `${sk}/intro-2.webp`, alt: "Karivena satram elevation" },
    ],
    highlights: [
      { t: "Modern", d: "kitchen" },
      { t: "Chic new", d: "premises" },
      { t: "All AC", d: "rooms" },
      { t: "Good facilities", d: "for students" },
    ],
    facts: [
      ["Project type", "Reconstruction of a heritage satram"],
      ["Location", "Srisailam"],
      ["Status", "Completed"],
      ["Built-up area", "50,000 sq. ft."],
      ["Legacy", "100+ years"],
      ["Rooms", "Suite, deluxe and standard rooms, all AC"],
      ["Also includes", "Modern kitchen and facilities for Veda Paathashaala students"],
      ["Developer", "Sri Developers"],
    ],
    planSets: [
      {
        title: "Floor plans",
        note: WOOD,
        plans: [
          { title: "Suite room", note: "All suite room floor plan", src: `${sk}/plan-01.webp` },
          { title: "Deluxe room", note: "All deluxe room floor plan", src: `${sk}/plan-02.webp` },
          { title: "Standard room", note: "All standard room floor plan", src: `${sk}/plan-03.webp` },
        ],
      },
    ],
    phases: [
      { title: "Phase 1", text: "In the first phase, only the rooms were constructed, leaving the kitchen, dining, reception area and a few rooms for the next phases. Expected to be complete by Dec ’22.", src: `${sk}/phase-1.webp` },
      { title: "Phase 2", text: "Demolition of the existing building and construction to commence in Jan ’23. Expected to be complete by Jun ’24.", src: `${sk}/phase-2.webp` },
      { title: "Phase 3", text: "Demolition of the existing building and construction to commence in Jul ’24. Expected to be complete by Dec ’25.", src: `${sk}/phase-3.webp` },
    ],
    gallery: many(sk, "gallery", 16, "Karivena satram photo"),
    videos: [],
    specifications: [
      { t: "Framed structure", d: "RCC framed structure to withstand wind and seismic loads, Zone II." },
      { t: "Super structure", d: "Red bricks; external walls of 9 inch thick and internal walls of 4 inch thick." },
      { t: "Doors & windows", d: "Main door: engineered wood frame, best quality flush door shutter with teak veneer, finished with melamine spray polish and designer hardware of reputed make. Internal doors: engineered wood frame and best quality flush door shutters with standard hardware. Railings: staircase and balcony provided with stainless steel." },
      { t: "Electrical installations", d: "Concealed conduiting with copper fire retardant low smoke (FRLS) wiring with modular switches conforming to BIS. Standard number of electrical points in all rooms, Anchor / Panasonic / Legrand make. Power outlets for air conditioners in all bedrooms and for geysers in all bathrooms. Power plug for cooking range chimney / mixer grinder and plug point for RO unit in kitchen. Plug point for refrigerator." },
      { t: "Corridors & balconies", d: "Matt finished premium quality tiles." },
      { t: "Cable TV & internet", d: "Cable TV, internet, intercom and telephone ready network provision. CCTVs at required locations." },
      { t: "Flooring", d: "Double charged premium quality vitrified tiles in all rooms. Toilets: designer tiles." },
      { t: "Cladding & dadoing", d: "Dadoing up to door height with designer tiles in all toilets." },
      { t: "Communication", d: "Telephone and TV provision in all rooms." },
      { t: "Lifts", d: "Passenger lifts as per NBC norms with collapsible shutters." },
      { t: "Water supply & sanitary", d: "CPVC / UPVC piping conforming to BIS. All sanitary and plumbing fixtures of premium quality." },
      { t: "Drainage", d: "All PVC sanitary piping conforming to BIS." },
      { t: "Toilet fittings", d: "All toilets consisting of EWC with flush valve, hot and cold diverter point with shower, and plumbing provision for geyser in all toilets." },
      { t: "Power back-up", d: "100% power backup through generator for common areas, lifts, water pumps and CCTV points." },
    ],
    mapEmbedUrl: "https://maps.google.com/maps?q=Akhila%20Bharteeya%20Brahmana%20Karivena%20Nityaannadana%20Satram&t=m&z=14&output=embed&iwloc=near",
    sourceUrl: "https://sridevelopers.com/project/akhila-baratiya-brahmana-karivena-nityannadana-satram/",
  },
  {
    slug: "sri-rajarajeshwari-shakthi-panchayatana-temple",
    name: "Sri Rajarajeshwari Shakthi Panchayatana Temple",
    type: "Temple project",
    location: "Indresham",
    status: "Completed",
    developer: "Kalpavruksha Developers",
    summary: "A temple project completed by Kalpavruksha Developers. Details and photographs will be added shortly.",
    description: [
      "A temple project completed by Kalpavruksha Developers, built with the same care and attention to quality as our residences.",
      "The full project details and photographs will be added here shortly.",
    ],
    hero: "",
    facts: [
      ["Project type", "Temple project"],
      ["Status", "Completed"],
      ["Developer", "Kalpavruksha Developers"],
    ],
    gallery: [],
    videos: [],
    mapEmbedUrl: "https://maps.google.com/maps?q=17.5524656,78.2641177&z=16&output=embed",
    sourceUrl: "https://maps.app.goo.gl/tY5w2dbhaQBLngRU8",
  },
];

// Upcoming projects. Replace the placeholder when a launch is announced.
export const upcomingProjects = [
  { name: "New launch", type: "Details to be announced", location: "Hyderabad" },
];

// Other ongoing projects shown beside Evara. Fill in the details and add a hero photo when ready.
export const otherOngoing = [
  { slug: "praneeth-pranav-arcadia-premium", name: "Praneeth Pranav Arcadia Premium", short: "Arcadia Premium", tag: "Luxury triplex villas", place: "Dundigal, Hyderabad", hero: "/arcadia-premium/images/villa-east-original.webp", intro: "An exclusive villa community in Dundigal, created for families who value privacy, larger spaces, refined elevations and a calm gated-neighbourhood experience." },
  { slug: "praneeth-redfern-square", name: "Praneeth Redfern Square", short: "Redfern Square", tag: "Contemporary independent villas", place: "Maheswaram, Hyderabad", hero: "/redfern-square/villa.webp", intro: "A planned community of 348 villas across 31 acres at Maheswaram, with a clubhouse, a temple, over 3 acres of parks and play areas, and wide internal roads." },
  { slug: "aalaya-aravindam", name: "Aalaya Aravindam", short: "Aravindam", tag: "Plotted community near NIMZ", place: "Didgi, Zaheerabad", hero: "/aalaya-aravindam/card.webp", intro: "A plotted community of 430 plots on about 30 acres at Didgi, Zaheerabad, planned with three parks and 33 ft and 40 ft wide roads, close to NIMZ." },
];
