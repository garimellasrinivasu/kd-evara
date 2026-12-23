import type { Showcase } from "@/components/arcadia/showcase";

const r = "/redfern-square";
const a = "/aalaya-aravindam";

export const redfern: Showcase = {
  slug: "praneeth-redfern-square",
  name: "Praneeth Redfern Square",
  short: "Redfern Square",
  theme: "sc-redfern",
  description: "Praneeth Redfern Square: a planned community of 348 villas on 31 acres at Maheswaram, Hyderabad, with a clubhouse, parks and wide internal roads.",
  unit: "Villa",
  headline: "Praneeth Redfern Square",
  sub: "Independent Villas · Maheswaram",
  hero: { src: `${r}/villa.webp`, alt: "Redfern Square villa elevation", w: 2400, h: 1350 },
  logo: { src: `${r}/logo.webp`, alt: "Praneeth Pranav Redfern Square", w: 600, h: 283 },
  snapshot: [["31", "Acres"], ["348", "Villas"], ["195-289", "Sq. Yds."], ["3+", "Acres of parks"], ["Maheswaram", "Location"]],
  visuals: {
    title: "Clean lines, warm timber and open balconies.",
    text: "Take a closer look at the contemporary villa elevation planned for Redfern Square.",
    pics: [
      { src: `${r}/portrait.webp`, alt: "Redfern Square villa front elevation", w: 1380, h: 1500, label: "Villa Elevation" },
      { src: `${r}/garden.webp`, alt: "Landscaped frontage of a Redfern Square villa", w: 1600, h: 857, label: "Green Frontage" },
      { src: `${r}/balcony.webp`, alt: "Balcony of a Redfern Square villa", w: 1600, h: 1029, label: "Open Balcony" },
    ],
  },
  intro: {
    kicker: "The Redfern Experience",
    title: "A villa community with room to breathe.",
    text: "Praneeth Redfern Square brings together 348 independent villas across 31 acres at Maheswaram, Hyderabad, with a clubhouse, a temple, over 3 acres of parks and play areas, and wide 40 to 50 ft roads.",
    pic: { src: `${r}/facade.webp`, alt: "Facade detail of a Redfern Square villa", w: 1600, h: 1125 },
  },
  sizes: {
    title: "Find the space that feels like yours.",
    text: "Villa plots range from 195 to 289 square yards, facing East or West.",
    rows: [["195–201", "120 villas"], ["208–233", "73 villas"], ["239–260", "24 villas"], ["267–274", "101 villas"], ["285–289", "30 villas"]],
    facts: [["Total villas", "348"], ["East facing", "155"], ["West facing", "193"]],
  },
  plan: { src: `${r}/layout.webp`, alt: "Redfern Square master plan showing villas, roads, clubhouse, temple and open spaces", w: 1600, h: 3504, title: "Redfern Square master plan and community layout.", note: "Proposed layout, subject to change as per approvals." },
  gallery: [
    { src: `${r}/villa.webp`, alt: "Redfern Square villa elevation", w: 2400, h: 1350, label: "Villa elevation" },
    { src: `${r}/entrance.webp`, alt: "Entrance and parking of a Redfern Square villa", w: 1600, h: 777, label: "Entrance and parking" },
    { src: `${r}/balcony.webp`, alt: "Balcony of a Redfern Square villa", w: 1600, h: 1029, label: "Balcony" },
    { src: `${r}/facade.webp`, alt: "Facade detail of a Redfern Square villa", w: 1600, h: 1125, label: "Facade detail" },
    { src: `${r}/garden.webp`, alt: "Landscaped frontage of a Redfern Square villa", w: 1600, h: 857, label: "Green frontage" },
  ],
  features: {
    kicker: "Features",
    title: "Planned for everyday living",
    note: "Features are as planned and subject to approvals.",
    cards: [
      ["Clubhouse", "A central clubhouse with a swimming pool."],
      ["Badminton Court", "An indoor court within the clubhouse."],
      ["Temple", "A temple for the community within the layout."],
      ["Parks & Play Areas", "Over 3 acres of parks and children’s play areas."],
      ["Wide Roads", "A 50 ft main road and 40 ft internal roads."],
      ["East & West Facing", "155 East-facing and 193 West-facing villas."],
    ],
  },
  location: {
    title: "At Maheswaram, in the south of Hyderabad.",
    text: "Redfern Square is at Maheswaram, next to a proposed 150 ft wide road.",
    facts: [["Location", "Maheswaram, Hyderabad"], ["Approach", "Proposed 150 ft road"], ["Internal roads", "40 ft and 50 ft"]],
    place: "Maheswaram, Hyderabad",
    map: "https://maps.app.goo.gl/UDC5oxbH6ScTsJtV9",
  },
  status: "HMDA approval and TG RERA registration are awaited. This page is for general information only and is not an offer or an invitation to book. Layout, sizes and features may change as per approvals.",
};

export const aravindam: Showcase = {
  slug: "aalaya-aravindam",
  name: "Aalaya Aravindam",
  short: "Aravindam",
  theme: "sc-aravindam",
  description: "Aalaya Aravindam: a plotted community of 430 plots on 29.7 acres at Didgi, Zaheerabad, near NIMZ, with parks and 33 ft and 40 ft roads.",
  unit: "Plot",
  headline: "Aravindam by Aalaya",
  sub: "Where Life Blossoms · Zaheerabad",
  hero: { src: `${a}/hero.webp`, alt: "Aravindam layout drawn in gold lines", w: 2200, h: 1300 },
  logo: { src: `${a}/logo.webp`, alt: "Aravindam by Aalaya", w: 1270, h: 250 },
  snapshot: [["29.7", "Acres"], ["430", "Plots"], ["150+", "Sq. Yds."], ["3", "Parks"], ["Zaheerabad", "Location"]],
  intro: {
    kicker: "The Aravindam Promise",
    title: "A calm, green and well-planned place to build.",
    text: "Aravindam is Sanskrit for the lotus. This plotted community brings 430 plots to about 30 acres at Didgi, Zaheerabad, near NIMZ, the National Investment and Manufacturing Zone. It is planned as a mini township with an international school, club house and hospital.",
    pic: { src: `${a}/card.webp`, alt: "Aravindam by Aalaya lotus emblem", w: 1200, h: 900 },
  },
  sizes: {
    title: "Choose the plot that suits your plans.",
    text: "Most plots are 150 square yards, with larger corner plots and three large sites along the main road side.",
    rows: [["150", "290 plots"], ["151–199", "107 plots"], ["200–299", "27 plots"], ["300–413", "3 plots"], ["3,225+", "3 large sites"]],
    facts: [["Total layout area", "29.725 acres"], ["Plotted area", "82,662 sq. yds."], ["Parks and open space", "2.972 acres"], ["Roads", "9.674 acres"]],
  },
  plan: { src: `${a}/layout.webp`, alt: "Aravindam layout showing 430 plots, roads and three parks", w: 1908, h: 2200, title: "Aravindam layout: plots, parks and wide roads.", note: "DTCP draft technical layout, T.L.P. No. 31/2026/H. Indicative; the final layout is as released by the competent authority." },
  features: {
    kicker: "Features",
    title: "Thoughtfully planned",
    note: "Features are as planned and subject to approvals.",
    cards: [
      ["Wide Internal Roads", "40 ft and 33 ft wide roads throughout the layout."],
      ["Three Parks", "Nearly 3 acres reserved as parks and open space."],
      ["100 ft Road Frontage", "On the existing 100 ft road between Bidar and Pastapur."],
      ["Mini Township", "Planned with an international school, club house and hospital."],
      ["Gated Community", "Planned with a compound wall and entrance arch."],
      ["Essential Services", "Water supply, electricity, street lights and drainage."],
    ],
  },
  growth: {
    title: "A growing destination",
    note: "Compiled from published sources and indicative only. Planned projects may change.",
    cards: [
      ["NIMZ Zaheerabad", "A planned manufacturing zone of over 12,000 acres, approved as an Industrial Smart City under the National Industrial Corridor programme."],
      ["Established Industry", "Mahindra & Mahindra’s tractor plant and other manufacturers are already here."],
      ["On NH-65", "On the Hyderabad–Mumbai highway corridor, about 1.5 hours from Hyderabad."],
      ["Regional Ring Road", "The RRR is planned through Sangareddy district."],
      ["Rail Link", "Zaheerabad station is on the Vikarabad–Bidar line."],
      ["Three-State Gateway", "Close to where Telangana, Karnataka and Maharashtra meet."],
    ],
  },
  location: {
    title: "At Didgi, in the NIMZ growth belt.",
    text: "Aravindam is on the Bidar–Pastapur road at Didgi village, Zaheerabad, close to NIMZ and the Hyderabad–Mumbai highway.",
    facts: [["Survey number", "71/P, Didgi Village"], ["Mandal", "Zaheerabad"], ["District", "Sangareddy, Telangana"], ["Approach", "Existing 100 ft road"]],
    place: "Didgi, Zaheerabad",
    map: "https://maps.app.goo.gl/nTACjCvpRPxNvhV9A",
  },
  status: "DTCP draft technical layout T.L.P. No. 31/2026/H. TG RERA registration is awaited. This page is for general information only and is not an offer or an invitation to book. Layout, sizes and features may change as per approvals.",
};
