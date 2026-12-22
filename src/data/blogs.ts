// Blog posts. To add one, copy an entry, give it a new slug, and write the paragraphs.
// Only publish facts you can stand behind (approvals, dates, figures).

export type BlogPost = {
  slug: string;
  title: string;
  date: string; // shown as written
  category: string;
  excerpt: string;
  cover?: string | null;
  coverNote?: string;
  body: string[];
};

export const blogPosts: BlogPost[] = [
  {
    slug: "kandlakoya-gateway-it-park-what-it-means-for-north-hyderabad",
    title: "Kandlakoya IT Park: what it could mean for North Hyderabad",
    date: "December 2026",
    category: "Location",
    excerpt: "The proposed Gateway IT Park at Kandlakoya, on the Outer Ring Road, is part of a push to spread IT growth to the north of Hyderabad.",
    cover: "/blogs/kandlakoya-gateway-it-park.webp",
    coverNote: "Artist’s impression of the proposed Gateway IT Park. For illustration only.",
    body: [
      "For many years, Hyderabad's IT growth has been centred in the west of the city. The Telangana government has been working to spread that growth to other parts of the city, and the north is one of them. One of the best-known projects in that plan is the Gateway IT Park at Kandlakoya, on the Outer Ring Road.",
      "The foundation stone for the park was laid in February 2022. It was announced as a 14-storey building with about 6 lakh sq. ft. of built-up area, planned by the Telangana State Industrial Infrastructure Corporation on around 10 acres at the Kandlakoya junction, and it was said to be able to accommodate more than 10,000 employees.",
      "The location was chosen for a reason. Kandlakoya sits on the Outer Ring Road in Medchal-Malkajgiri district, which connects Hyderabad with northern Telangana through several highways. That is why the project was named the Gateway IT Park.",
      "Why does this matter to a homebuyer? When jobs come to an area, people look for homes nearby, and good schools, colleges and healthcare tend to follow. Dundigal, where Evara is located, lies on the same stretch of the Outer Ring Road, close to Kandlakoya.",
      "A word of caution: this is a proposed project, and timelines for public projects can change. Please check the latest status with official sources before making any decision based on it. We share this as background on the area, not as a promise of future returns.",
      "If you would like to see the area for yourself, our team will be glad to arrange a site visit to Evara.",
    ],
  },
  {
    slug: "outer-ring-road-and-hyderabads-real-estate-growth",
    title: "How the Outer Ring Road is shaping Hyderabad's real estate",
    date: "December 2026",
    category: "Market insight",
    excerpt: "Why the Nehru Outer Ring Road has become the backbone of Hyderabad's housing growth, and what it means for villa buyers.",
    cover: "/blogs/orr-real-estate.webp",
    coverNote: "Illustrative image.",
    body: [
      "Look at a map of Hyderabad and one road stands out: the Nehru Outer Ring Road, or ORR. It is a 158 km, eight-lane, access-controlled expressway that circles the city, passing through areas such as Patancheru, Dundigal, Medchal, Shamirpet, Keesara, Ghatkesar and Shamshabad.",
      "A road like this changes how people think about distance. Journeys that once crossed the city centre can now go around it, and places that felt far away become practical to live in. Over time, housing, schools, hospitals and offices have followed the road.",
      "Many observers also point to more infrastructure on the way, including Metro Phase 2 and the proposed 340 km Regional Ring Road beyond the ORR. These are planned projects, and their timelines may change, but they show how much attention the corridor is getting.",
      "In the north, Dundigal is also close to an aerospace and defence cluster and to the Medchal industrial corridor, which add to local employment, along with the proposed IT park at Kandlakoya.",
      "For families, the appeal is simple. Land is more available near the ORR than inside the city, so villas with open space, a clubhouse and room to grow are possible at a more reasonable scale. Prices have been rising inside the city, and many buyers look outward for value.",
      "Still, a good location is only one part of a good purchase. Check the approvals, the builder's record and the specifications, and think about daily life, not just future appreciation. Property values can go up or down, and nobody can promise returns.",
      "Evara is an HMDA approved villa community at Dundigal, close to ORR Exit No. 5. If you would like to see how the location works in real life, book a site visit with our team.",
    ],
  },
  {
    slug: "what-to-check-before-buying-a-villa-in-hyderabad",
    title: "What to check before buying a villa in Hyderabad",
    date: "December 2026",
    category: "Buyer guide",
    excerpt: "A simple checklist for first-time villa buyers: approvals, land, builder track record, specifications and the agreement.",
    cover: "/blogs/what-to-check-before-buying-a-villa.webp",
    body: [
      "Buying a villa is one of the biggest decisions a family makes. A little homework at the start saves a great deal of worry later. Here are the points we suggest every buyer checks, whichever builder they choose.",
      "Approvals first. Ask to see the layout and building approvals. In and around Hyderabad, an HMDA approved project means the layout has been approved by the Hyderabad Metropolitan Development Authority. Also ask for the RERA registration number of the project and confirm it on the official RERA website.",
      "Then the land. Check that the title is clear and that the plot size and boundaries in the agreement match what you are shown on site. Visit the site more than once, at different times of the day, and look at the roads, drainage and surroundings.",
      "Look at the builder's record. Ask about earlier projects, visit one that is already completed, and speak to the people living there. A builder who is happy to show completed work is usually confident in the quality.",
      "Read the specifications and the agreement carefully. The materials, finishes and fittings should be written down, not just promised in conversation. Check the payment schedule, the delivery date and what is included in the price.",
      "Finally, think about daily life: distance to work, schools and hospitals, and the amenities inside the community. If you would like to see a project in person, our team will be happy to arrange a site visit.",
    ],
  },
  {
    slug: "why-dundigal-exit-5-orr",
    title: "Why Dundigal, Exit No. 5 on the ORR, is worth a look",
    date: "December 2026",
    category: "Location",
    excerpt: "Schools, colleges, a hospital and an IT park, all within a few minutes of Evara at Dundigal.",
    cover: "/blogs/dundigal-orr-exit-5.webp",
    coverNote: "Illustrative image.",
    body: [
      "Where you live shapes your daily routine. Evara sits at Dundigal, close to Exit No. 5 of the Outer Ring Road, and many everyday needs are only minutes away.",
      "Education is close by. Marri Laxman Reddy Engineering College and the Aeronautical Engineering College are about 2 minutes from Evara, Vitalis International School is about 5 minutes away, and Ryan International School is about 6 minutes away.",
      "The Outer Ring Road is about 6 minutes from the site at Exit No. 5, which makes it easier to reach other parts of Hyderabad. For healthcare, Arundhathi Institute of Medical Sciences and Hospitals is about 10 minutes away.",
      "Work is nearby as well. Evara is close to the proposed IT Park at Kandlakoya, which adds to the area's long-term appeal.",
      "Travel times are approximate and can change with traffic. We would be happy to show you the area on a site visit.",
    ],
  },
  {
    slug: "villa-or-apartment-which-suits-your-family",
    title: "Villa or apartment: which suits your family?",
    date: "December 2026",
    category: "Buyer guide",
    excerpt: "Space, privacy, maintenance and budget: a few honest questions to help you decide between a villa and an apartment.",
    cover: "/blogs/villa-or-apartment.webp",
    coverNote: "Illustrative image.",
    body: [
      "Both a villa and an apartment can be a wonderful home. The right choice depends on how your family lives. These questions can help.",
      "How much space and privacy do you want? A villa gives you your own plot, your own entrance and room to grow, with space for children to play and for guests to stay. An apartment gives you a compact, easy-to-manage home with shared facilities.",
      "How do you feel about upkeep? An apartment usually needs less day-to-day effort. A villa asks for a little more care, but gives you the freedom to shape the home as your family changes.",
      "What matters in the community? A well-planned villa community can offer the best of both: your own home, with shared amenities such as a clubhouse, play areas, a gym and a jogging track, and round-the-clock security.",
      "Think about budget and the long term as well. Look at the total cost, not only the price, and at how the location is likely to develop. Whichever you choose, buy from a builder you trust and check the approvals.",
    ],
  },
  {
    slug: "life-at-evara-amenities",
    title: "Life at Evara: a look at the amenities",
    date: "December 2026",
    category: "Evara",
    excerpt: "From a premium clubhouse to a cycling and jogging track, here is what daily life at Evara is designed to offer.",
    cover: "/blogs/life-at-evara.webp",
    coverNote: "Illustrative image.",
    body: [
      "Evara is a community of 111 HMDA approved villas on 6.35 acres at Dundigal. A home is more than its walls, so the community has been planned with everyday life in mind.",
      "At the centre is a premium clubhouse with a multipurpose hall, a gym and indoor games, a place for celebrations, workouts and time with neighbours.",
      "For families and children there is a children's play area, a park and lawn, and an amphitheatre for gatherings. For sport and fitness there is a cricket net, a pickle ball court, and a cycling and jogging track.",
      "Evara also offers 24/7 security and EV car charging provision, so that the community is ready for the way people live today.",
      "Amenities are indicative and subject to approvals. To see the project and the plans, book a site visit with our team.",
    ],
  },
];
