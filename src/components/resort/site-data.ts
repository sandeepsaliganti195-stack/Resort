export const brandName = "Chirala Coast";
export const brandFullName = "Chirala Coast Homestay";
export const brandTagline = "Stay. Explore. Celebrate.";
export const brandLocation = "Chirala Beach · Andhra Pradesh";
export const brandPhone = "+91 98765 43210";
export const brandEmail = "hello@chiralacoast.in";
export const brandAddress = "Near Chirala Beach, Chirala, Andhra Pradesh 523157";

export const resortImages = {
  hero: "/images/hero-coast.jpg",
  pageHero: "/images/page-hero.jpg",
  property: "/images/property.jpg",
  homestay: "/images/homestay.jpg",
  stay: "/images/stay-interior.jpg",
  bedroom: "/images/bedroom.jpg",
  bathroom: "/images/bathroom.jpg",
  balcony: "/images/balcony.jpg",
  cafe: "/images/rooftop-cafe.jpg",
  cafeDetail: "/images/cafe-detail.jpg",
  food: "/images/food.jpg",
  coast: "/images/beach-sunset.jpg",
  coastAerial: "/images/coast-aerial.jpg",
  adventure: "/images/adventure.jpg",
  celebration: "/images/celebration.jpg",
  tents: "/images/beach-tents.jpg",
} as const;

export type SceneVariant = "stay" | "food" | "coast" | "celebration" | "room" | "cafe";

export const sceneImageMap: Record<SceneVariant, string> = {
  stay: resortImages.homestay,
  food: resortImages.food,
  coast: resortImages.coast,
  celebration: resortImages.celebration,
  room: resortImages.bedroom,
  cafe: resortImages.cafe,
};

export interface ResortCard {
  title: string;
  description: string;
  meta?: string;
  status?: string;
  statusKind?: "available" | "partner" | "pending" | "enquiry";
  details?: Array<string>;
  scene?: SceneVariant;
  image?: string;
}

export interface ResortSection {
  eyebrow: string;
  title: string;
  description: string;
  cards: Array<ResortCard>;
}

export interface ResortPageContent {
  eyebrow: string;
  title: string;
  description: string;
  location: string;
  heroImage?: string;
  sections: Array<ResortSection>;
}

export type PageMetaTag =
  | { title: string }
  | { name: string; content: string }
  | { property: string; content: string };

export interface PageHeadResult {
  meta: Array<PageMetaTag>;
}

export type ResortPageKey =
  | "stay"
  | "experiences"
  | "tripPlans"
  | "dining"
  | "celebrations"
  | "explore"
  | "gallery"
  | "about"
  | "contact"
  | "faq";

export const resortNavigation = [
  { label: "Resort", to: "/" },
  { label: "Stay", to: "/stay" },
  { label: "Experiences", to: "/experiences" },
  { label: "Trip Plans", to: "/trip-plans" },
  { label: "Dining", to: "/dining" },
  { label: "Celebrations", to: "/celebrations" },
  { label: "Explore", to: "/explore" },
  { label: "Gallery", to: "/gallery" },
] as const;

export const pageMetadata: Record<ResortPageKey, { title: string; description: string }> = {
  stay: {
    title: `Stay | ${brandName}, Chirala Beach`,
    description: `Explore the three-bedroom beachside homestay, facilities, and room details at ${brandName} in Chirala.`,
  },
  experiences: {
    title: `Experiences | ${brandName}, Chirala Beach`,
    description: "Browse beach time, outdoor ideas, and partner-operated adventures around the Chirala coast.",
  },
  tripPlans: {
    title: `Trip Plans | ${brandName}, Chirala Beach`,
    description: "Compare flexible Basic and Premium stay plans and request a custom coastal itinerary.",
  },
  dining: {
    title: `Dining | ${brandName}, Chirala Beach`,
    description: "Discover homemade Andhra meals, customized food arrangements, a separate kitchen, and the rooftop coffee shop.",
  },
  celebrations: {
    title: `Celebrations | ${brandName}, Chirala Beach`,
    description: "Plan a birthday, anniversary, romantic dinner, or private gathering by the Chirala coast.",
  },
  explore: {
    title: `Explore Chirala | ${brandName}`,
    description: "Plan a coastal escape around Chirala, Vodarevu, Ramapuram, Suryalanka, and Vetapalem.",
  },
  gallery: {
    title: `Gallery | ${brandName}, Chirala Beach`,
    description: "Browse photographs of the homestay, rooftop café, food, beach experiences, and celebrations.",
  },
  about: {
    title: `About | ${brandName}, Chirala Beach`,
    description: `Learn about the welcoming coastal homestay concept and hospitality philosophy at ${brandName}.`,
  },
  contact: {
    title: `Contact | ${brandName}, Chirala Beach`,
    description: `Contact ${brandName} in Chirala for stay questions, trip planning, and celebration enquiries.`,
  },
  faq: {
    title: `FAQs | ${brandName}, Chirala Beach`,
    description: "Find answers about stays, bookings, dining, activities, celebrations, and guest policies.",
  },
};

export function getPageHead(key: ResortPageKey): PageHeadResult {
  const { title, description } = pageMetadata[key];
  const meta: Array<PageMetaTag> = [
    { title },
    { name: "description", content: description },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:type", content: "website" },
    { property: "og:image", content: resortImages.hero },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:image", content: resortImages.hero },
  ];
  return { meta };
}

export const resortPages: Record<ResortPageKey, ResortPageContent> = {
  stay: {
    eyebrow: "Stay by the shore",
    title: "Room to slow down.",
    description: "A three-bedroom beachside homestay with relaxed shared spaces and the essentials for a comfortable coastal visit.",
    location: brandLocation,
    heroImage: resortImages.homestay,
    sections: [
      {
        eyebrow: "The homestay",
        title: "A little space for everyone",
        description: "Three private bedrooms in a whole-home setting for families, couples, and friends.",
        cards: [
          {
            title: "Sea Breeze Room",
            description: "A bright private bedroom with soft coastal light and space to settle in.",
            meta: "Queen bed · Sleeps 2",
            status: "Available on enquiry",
            statusKind: "available",
            scene: "room",
            image: resortImages.bedroom,
          },
          {
            title: "Palm Courtyard Room",
            description: "A comfortable base for family or friends travelling together.",
            meta: "Twin / double · Sleeps 2–3",
            status: "Available on enquiry",
            statusKind: "available",
            scene: "stay",
            image: resortImages.stay,
          },
          {
            title: "Horizon Room",
            description: "Your quiet corner after a day outdoors, with balcony access nearby.",
            meta: "Queen bed · Sleeps 2",
            status: "Available on enquiry",
            statusKind: "available",
            scene: "coast",
            image: resortImages.balcony,
          },
        ],
      },
      {
        eyebrow: "Confirmed highlights",
        title: "The comforts that are here",
        description: "Thoughtful essentials, plus shared places to gather and unwind.",
        cards: [
          { title: "Three bedrooms", description: "A whole-home setting for groups and families.", scene: "stay", image: resortImages.homestay },
          { title: "Balcony & shared spaces", description: "Take a slower moment between beach plans.", scene: "coast", image: resortImages.balcony },
          { title: "Everyday comforts", description: "Air conditioning and bathroom heaters for a comfortable stay.", scene: "room", image: resortImages.bathroom },
          { title: "Separate kitchen", description: "A dedicated kitchen space, with grocery arrangements available by enquiry.", scene: "food", image: resortImages.food },
          { title: "Rooftop coffee shop", description: "A relaxed place for coffee, beverages, and snacks.", scene: "cafe", image: resortImages.cafe },
          {
            title: "Guest facilities",
            description: "Wi-Fi, on-site parking, and daily housekeeping for a smooth stay.",
            status: "Included",
            statusKind: "available",
            scene: "stay",
            image: resortImages.stay,
          },
        ],
      },
      {
        eyebrow: "Before you arrive",
        title: "Arrival details",
        description: "Share your travel plans so we can prepare the home for your group.",
        cards: [
          { title: "Check-in & check-out", description: "Standard check-in from 2:00 PM and check-out by 11:00 AM. Early or late options on request.", status: "Flexible on request", statusKind: "enquiry" },
          { title: "House rules", description: "A calm residential stay — please keep evenings considerate and ask about any special requests in advance.", status: "Shared on booking", statusKind: "available" },
          { title: "Guest capacity", description: "Comfortably hosts up to 6–8 guests across three bedrooms. Share your group size when you enquire.", status: "Enquire", statusKind: "enquiry" },
        ],
      },
    ],
  },
  experiences: {
    eyebrow: "Salt air, your way",
    title: "Make a day of it.",
    description: "Easy beach time, outdoor plans, and partner-led adventures. We confirm activity availability before your visit.",
    location: "Experiences around Chirala",
    heroImage: resortImages.coast,
    sections: [
      {
        eyebrow: "Adventure",
        title: "For a little more thrill",
        description: "Some activities are provided by trusted local partners and confirmed based on season and conditions.",
        cards: [
          {
            title: "Buggy rides",
            description: "Coastal buggy outings with local operators — timing and routes confirmed before you go.",
            meta: "Duration · 30–60 mins",
            status: "Partner-operated",
            statusKind: "partner",
            scene: "coast",
            image: resortImages.coastAerial,
          },
          {
            title: "Jet skiing",
            description: "Water thrills when sea conditions and operators allow.",
            meta: "Duration · 15–30 mins",
            status: "Partner-operated",
            statusKind: "partner",
            scene: "coast",
            image: resortImages.adventure,
          },
          {
            title: "Paragliding",
            description: "Seasonal tandem flights — we will confirm permissions and operators when you plan.",
            meta: "Seasonal",
            status: "Coming soon",
            statusKind: "pending",
            scene: "coast",
            image: resortImages.coast,
          },
        ],
      },
      {
        eyebrow: "Beach days",
        title: "Keep the shoreline close",
        description: "Simple plans for families, couples, and groups to enjoy the coast at their own pace.",
        cards: [
          {
            title: "Beach tent arrangements",
            description: "Shaded beach setups timed around your day.",
            meta: "Half-day or sunset",
            status: "Enquiry-led",
            statusKind: "enquiry",
            scene: "stay",
            image: resortImages.tents,
          },
          {
            title: "Sunset & beach relaxation",
            description: "A slower stretch of the day for the sea breeze and changing light.",
            meta: "Duration · Flexible",
            status: "Plan with us",
            statusKind: "enquiry",
            scene: "coast",
            image: resortImages.coast,
          },
          {
            title: "Beach games & bonfire",
            description: "Evening games and a coastal bonfire when weather and permissions allow.",
            meta: "Evening",
            status: "On request",
            statusKind: "enquiry",
            scene: "celebration",
            image: resortImages.celebration,
          },
          {
            title: "Photography & outdoor dining",
            description: "Add a thoughtful moment to a gathering or a family day.",
            meta: "By arrangement",
            status: "Enquiry-led",
            statusKind: "enquiry",
            scene: "food",
            image: resortImages.food,
          },
          {
            title: "Family activities",
            description: "Share your group’s interests and we will suggest a suitable day plan.",
            meta: "Duration · Flexible",
            status: "Plan with us",
            statusKind: "enquiry",
            scene: "stay",
            image: resortImages.property,
          },
          {
            title: "Stargazing",
            description: "A quiet evening idea, weather and conditions permitting.",
            meta: "Duration · Flexible",
            status: "Plan with us",
            statusKind: "enquiry",
            scene: "coast",
            image: resortImages.coastAerial,
          },
        ],
      },
    ],
  },
  tripPlans: {
    eyebrow: "A stay that fits",
    title: "Choose your kind of escape.",
    description: "Start with a simple stay or shape a more considered trip with food, experiences, and celebration details discussed in advance.",
    location: "Flexible plans · Quote on request",
    heroImage: resortImages.stay,
    sections: [
      {
        eyebrow: "Two ways to begin",
        title: "A plan, not a price list",
        description: "Tell us your dates and group size — we will send a clear quote with inclusions.",
        cards: [
          {
            title: "Basic",
            description: "A straightforward coastal visit, centered on the homestay and exploring nearby beaches.",
            meta: "Price · Quote on request",
            status: "Flexible duration",
            statusKind: "enquiry",
            details: [
              "Three-bedroom homestay",
              "Wi-Fi, parking & essentials",
              "Food arrangements by advance enquiry",
              "Beach exploration planning",
            ],
            image: resortImages.property,
          },
          {
            title: "Premium",
            description: "A more tailored visit, bringing food preferences, activities, and celebration ideas together.",
            meta: "Price · Quote on request",
            status: "Custom enquiry",
            statusKind: "enquiry",
            details: [
              "Preferred room setup",
              "Customized food requests",
              "Experience planning, subject to availability",
              "Celebration arrangements by enquiry",
            ],
            image: resortImages.celebration,
          },
        ],
      },
      {
        eyebrow: "Make it yours",
        title: "Trips for different kinds of groups",
        description: "Tell us what matters to your group; these are starting points, not fixed itineraries.",
        cards: [
          { title: "Family vacation", description: "A relaxed base with room for shared meals and beach time.", scene: "stay", image: resortImages.property },
          { title: "Couple getaway", description: "A slower coastal visit with optional dining or celebration ideas.", scene: "celebration", image: resortImages.celebration },
          { title: "Friends’ group trip", description: "Coordinate rooms, meals, and local plans around your group.", scene: "coast", image: resortImages.coast },
          { title: "Weekend or extended stay", description: "Share your dates to discuss a suitable pace and arrangements.", scene: "cafe", image: resortImages.cafe },
        ],
      },
      {
        eyebrow: "Optional add-ons",
        title: "Discuss before you decide",
        description: "Add-on availability and costs depend on the final arrangements.",
        cards: [
          { title: "Customized meals", description: "Share dietary preferences and meal timings in advance.", status: "Quote on request", statusKind: "enquiry" },
          { title: "Local experiences", description: "Partner-operated activities require a separate availability check.", status: "Confirm first", statusKind: "partner" },
          { title: "Celebration details", description: "Discuss décor, cake, photography, and outdoor dining requests.", status: "Quote on request", statusKind: "enquiry" },
        ],
      },
    ],
  },
  dining: {
    eyebrow: "Made with care",
    title: "Good food, easy evenings.",
    description: "Homemade food arrangements, room for personal preferences, and a rooftop coffee shop — planned with you ahead of time.",
    location: "Menus shared on enquiry",
    heroImage: resortImages.food,
    sections: [
      {
        eyebrow: "Homemade meals",
        title: "The comfort of a meal together",
        description: "Traditional Andhra cooking with vegetarian and non-vegetarian options arranged in advance.",
        cards: [
          {
            title: "Breakfast",
            description: "South Indian staples and lighter coastal mornings — served by arrangement.",
            meta: "Advance booking",
            status: "Enquire for menu",
            statusKind: "enquiry",
            scene: "food",
            image: resortImages.food,
          },
          {
            title: "Lunch & dinner",
            description: "Homestyle Andhra meals timed around your day.",
            meta: "Advance booking",
            status: "Enquire for menu",
            statusKind: "enquiry",
            scene: "food",
            image: resortImages.food,
          },
          {
            title: "Vegetarian & non-vegetarian",
            description: "Share preferences and dietary requirements before arrival.",
            meta: "Custom options",
            status: "Advance enquiry",
            statusKind: "enquiry",
            scene: "cafe",
            image: resortImages.cafeDetail,
          },
        ],
      },
      {
        eyebrow: "Made personal",
        title: "Your preferences matter",
        description: "A little notice helps us prepare what your group will enjoy most.",
        cards: [
          { title: "Food preferences", description: "Let us know what your group enjoys and avoids.", scene: "food", image: resortImages.food },
          { title: "Dietary requirements", description: "Share allergies or dietary needs before confirming arrangements.", scene: "stay", image: resortImages.stay },
          { title: "Separate kitchen", description: "A separate kitchen is part of the property; grocery arrangements can be discussed.", scene: "food", image: resortImages.food },
        ],
      },
      {
        eyebrow: "Above the everyday",
        title: "Rooftop coffee shop",
        description: "A relaxed rooftop spot for coffee, beverages, snacks, and an evening pause.",
        cards: [
          {
            title: "Coffee & beverages",
            description: "Fresh coffee, chai, and soft drinks with a sea breeze.",
            status: "Open for guests",
            statusKind: "available",
            scene: "cafe",
            image: resortImages.cafeDetail,
          },
          {
            title: "Rooftop seating",
            description: "A shared place to pause after a day by the coast.",
            status: "Sunset favourite",
            statusKind: "available",
            scene: "coast",
            image: resortImages.cafe,
          },
        ],
      },
    ],
  },
  celebrations: {
    eyebrow: "Gather by the sea",
    title: "Little moments, made memorable.",
    description: "Bring your people together for a celebration shaped around your date, guest count, and ideas.",
    location: "Custom arrangements · Enquiry-led",
    heroImage: resortImages.celebration,
    sections: [
      {
        eyebrow: "Occasions",
        title: "A reason to come together",
        description: "Share your occasion and we will discuss which arrangements are possible.",
        cards: [
          {
            title: "Birthday celebrations",
            description: "Discuss a gathering, cake arrangements, and decoration ideas.",
            status: "Enquiry-led",
            statusKind: "enquiry",
            scene: "celebration",
            image: resortImages.celebration,
          },
          {
            title: "Anniversaries & proposals",
            description: "Plan a thoughtful dinner or a special moment for two.",
            status: "Enquiry-led",
            statusKind: "enquiry",
            scene: "coast",
            image: resortImages.coast,
          },
          {
            title: "Family gatherings",
            description: "Bring everyone together around a shared meal and coastal time.",
            status: "Enquiry-led",
            statusKind: "enquiry",
            scene: "stay",
            image: resortImages.property,
          },
          {
            title: "Private parties & groups",
            description: "Discuss the group size, timing, and space requirements in advance.",
            status: "Subject to availability",
            statusKind: "enquiry",
            scene: "celebration",
            image: resortImages.celebration,
          },
        ],
      },
      {
        eyebrow: "Consider the details",
        title: "Make a celebration feel like yours",
        description: "All options are subject to confirmation and any local requirements.",
        cards: [
          { title: "Décor & lighting", description: "Share a theme or mood and ask what can be arranged.", scene: "celebration", image: resortImages.celebration },
          { title: "Cake & photography", description: "Ask about local arrangements, timing, and any separate costs.", scene: "food", image: resortImages.food },
          { title: "Outdoor dining & bonfire", description: "Weather, safety, and local permissions may affect availability.", scene: "coast", image: resortImages.tents },
        ],
      },
    ],
  },
  explore: {
    eyebrow: "Along the Andhra coast",
    title: "Let Chirala set the pace.",
    description: "Use the homestay as a starting point for the beaches and coastal places nearby.",
    location: "Chirala coast & nearby beaches",
    heroImage: resortImages.coastAerial,
    sections: [
      {
        eyebrow: "Nearby places",
        title: "A coast worth wandering",
        description: "Suggested stops with approximate distances from the Chirala Beach area.",
        cards: [
          {
            title: "Chirala Beach",
            description: "A local stretch of coastline for unhurried beach time.",
            meta: "About 1–3 km",
            status: "5–10 min drive",
            statusKind: "available",
            scene: "coast",
            image: resortImages.coast,
          },
          {
            title: "Vodarevu Beach",
            description: "A nearby coastal destination for a half-day outing.",
            meta: "About 18–22 km",
            status: "30–40 min drive",
            statusKind: "available",
            scene: "coast",
            image: resortImages.coastAerial,
          },
          {
            title: "Ramapuram Beach",
            description: "Add another beach stop to a relaxed coastal itinerary.",
            meta: "About 12–15 km",
            status: "25–35 min drive",
            statusKind: "available",
            scene: "stay",
            image: resortImages.tents,
          },
          {
            title: "Suryalanka Beach",
            description: "A popular beach destination for a full-day coastal trip.",
            meta: "About 45–55 km",
            status: "1–1.5 hr drive",
            statusKind: "available",
            scene: "coast",
            image: resortImages.adventure,
          },
          {
            title: "Vetapalem",
            description: "Include the nearby town in a broader local outing.",
            meta: "About 8–10 km",
            status: "15–20 min drive",
            statusKind: "available",
            scene: "stay",
            image: resortImages.property,
          },
        ],
      },
      {
        eyebrow: "Make a day of it",
        title: "Itinerary starting points",
        description: "Loose outlines you can refine with us once dates are set.",
        cards: [
          {
            title: "Half-day beach trip",
            description: "Choose one beach, keep the plan relaxed, and leave time for a meal.",
            meta: "Suggested · Morning or sunset",
            scene: "coast",
            image: resortImages.coast,
          },
          {
            title: "Full-day coastal trip",
            description: "Combine beach time with nearby stops after checking local travel times.",
            meta: "Suggested · Full day",
            scene: "stay",
            image: resortImages.coastAerial,
          },
          {
            title: "Weekend with family",
            description: "Balance a beach outing, shared meals, and down time at the homestay.",
            meta: "Suggested · 2–3 days",
            scene: "celebration",
            image: resortImages.celebration,
          },
        ],
      },
    ],
  },
  gallery: {
    eyebrow: "A glimpse of the coast",
    title: "The feeling of being here.",
    description: `Spaces, meals, and coastal moments from a stay at ${brandName}.`,
    location: "Homestay · Café · Coast",
    heroImage: resortImages.hero,
    sections: [
      {
        eyebrow: "Gallery",
        title: "Spaces, meals, and moments",
        description: "A visual walk through the property, food, and experiences nearby.",
        cards: [
          { title: "Property", description: "Exterior and shared spaces by the coast.", scene: "stay", image: resortImages.homestay },
          { title: "Bedrooms", description: "Calm rooms made for rest after beach days.", scene: "room", image: resortImages.bedroom },
          { title: "Bathroom", description: "Clean, simple comforts for every guest.", scene: "room", image: resortImages.bathroom },
          { title: "Balcony", description: "A quiet corner for sea air and slower mornings.", scene: "coast", image: resortImages.balcony },
          { title: "Rooftop café", description: "Coffee and rooftop seating above the day.", scene: "cafe", image: resortImages.cafe },
          { title: "Homemade food", description: "Shared Andhra meals, arranged with care.", scene: "food", image: resortImages.food },
          { title: "Beach experiences", description: "Coastal light, sand, and unhurried hours.", scene: "coast", image: resortImages.coast },
          { title: "Adventure", description: "Partner-led thrills when conditions allow.", scene: "stay", image: resortImages.adventure },
          { title: "Celebrations", description: "Gatherings shaped around your people.", scene: "celebration", image: resortImages.celebration },
          { title: "Beach tents", description: "Shaded setups for a softer beach day.", scene: "coast", image: resortImages.tents },
        ],
      },
    ],
  },
  about: {
    eyebrow: "A coastal welcome",
    title: "A homestay with room to be together.",
    description: `${brandName} is a beachside homestay in Chirala, bringing accommodation, homemade food, coastal experiences, and celebrations into one relaxed stay.`,
    location: "Chirala Beach · Andhra Pradesh, India",
    heroImage: resortImages.property,
    sections: [
      {
        eyebrow: "Our story",
        title: "Hospitality, at a human pace",
        description: "We built this stay for families and friends who want the coast without the rush — a home base with warm food and room to gather.",
        cards: [
          {
            title: "A place to settle in",
            description: "Three bedrooms and shared spaces make room for a family, couple, or group to spend time together.",
            scene: "stay",
            image: resortImages.property,
          },
          {
            title: "Food with a personal touch",
            description: "Homemade meal arrangements can be discussed around your preferences.",
            scene: "food",
            image: resortImages.food,
          },
          {
            title: "A coast to explore",
            description: "Use Chirala as a base for a slower visit to nearby coastal places.",
            scene: "coast",
            image: resortImages.coast,
          },
        ],
      },
      {
        eyebrow: "Why stay here",
        title: "The essentials of a coastal break",
        description: "Everything you need for an easy Chirala escape, without the resort crowds.",
        cards: [
          {
            title: "Beachside homestay",
            description: "A three-bedroom home in the Chirala Beach area.",
            scene: "stay",
            image: resortImages.stay,
          },
          {
            title: "Comfortable shared spaces",
            description: "Balcony, common relaxation areas, and a rooftop coffee shop.",
            scene: "cafe",
            image: resortImages.cafe,
          },
          {
            title: "Plan around your group",
            description: "Enquire about food, experiences, and celebration arrangements before arrival.",
            scene: "celebration",
            image: resortImages.celebration,
          },
        ],
      },
    ],
  },
  contact: {
    eyebrow: "We’re happy to help",
    title: "Let’s plan your time by the sea.",
    description: "Send a stay, food, activity, or celebration question — we usually reply within a day.",
    location: "Chirala Beach · Andhra Pradesh, India",
    heroImage: resortImages.coast,
    sections: [
      {
        eyebrow: "Get in touch",
        title: "Choose what you need",
        description: "Call, email, or send an enquiry form — whichever is easiest for you.",
        cards: [
          {
            title: "Phone / WhatsApp",
            description: brandPhone,
            status: "Daily 9 AM – 8 PM",
            statusKind: "available",
          },
          {
            title: "Email",
            description: brandEmail,
            status: "Reply within 24 hrs",
            statusKind: "available",
          },
          {
            title: "Address",
            description: brandAddress,
            status: "Chirala Beach area",
            statusKind: "available",
          },
        ],
      },
    ],
  },
  faq: {
    eyebrow: "Good to know",
    title: "A few helpful questions.",
    description: "Clear answers for planning your stay. For anything specific, send us an enquiry.",
    location: guestFacingFaqLocation(),
    sections: [
      {
        eyebrow: "Accommodation",
        title: `Staying at ${brandName}`,
        description: "Room setup and arrival timings for a smooth visit.",
        cards: [
          {
            title: "How many bedrooms does the homestay have?",
            description: "Three private bedrooms, comfortably hosting around 6–8 guests depending on your setup. Share your group size when you enquire.",
          },
          {
            title: "What time is check-in and check-out?",
            description: "Check-in from 2:00 PM and check-out by 11:00 AM. Early check-in or late check-out can often be arranged on request.",
          },
        ],
      },
      {
        eyebrow: "Booking & food",
        title: "Planning your stay",
        description: "How enquiries, quotes, and meals work.",
        cards: [
          {
            title: "Can I check live room availability here?",
            description: "Use the booking planner or contact form to share dates. We confirm availability and send a quote directly — no online payment is taken on this site.",
          },
          {
            title: "Can meals be customized?",
            description: "Yes. Homemade Andhra meals can be arranged in advance around vegetarian, non-vegetarian, and dietary needs.",
          },
          {
            title: "Are menu items and prices available?",
            description: "Menus and meal pricing are shared when you enquire, based on guest count and preferences.",
          },
        ],
      },
      {
        eyebrow: "Activities & gatherings",
        title: "Experiences and celebrations",
        description: "What we can help arrange around your stay.",
        cards: [
          {
            title: "Are adventure activities operated by the resort?",
            description: "Some activities such as buggy rides and jet skiing are partner-operated. We help coordinate and confirm operator details, safety notes, and costs first.",
          },
          {
            title: "Can I arrange a beach tent or bonfire?",
            description: "Yes — these are enquiry-led and depend on weather and local permissions. Tell us your preferred timing.",
          },
          {
            title: "Can you help plan a celebration?",
            description: "Share the event type, date, and guest count so we can discuss décor, cake, dining, and outdoor options.",
          },
        ],
      },
      {
        eyebrow: "Policies & facilities",
        title: "Comforts and house guidelines",
        description: "What to expect during your stay.",
        cards: [
          {
            title: "What are the house rules?",
            description: "This is a calm residential homestay. We share current guidelines when you book, including quiet hours and care for shared spaces.",
          },
          {
            title: "Is parking or Wi-Fi available?",
            description: "Yes — guest Wi-Fi and on-site parking are available. Ask us if you need space for multiple vehicles.",
          },
        ],
      },
    ],
  },
};

function guestFacingFaqLocation(): string {
  return `${brandFullName} · Guest information`;
}
