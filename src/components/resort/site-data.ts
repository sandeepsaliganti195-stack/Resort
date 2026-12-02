export interface ResortCard {
  title: string;
  description: string;
  meta?: string;
  status?: string;
  statusKind?: "available" | "partner" | "pending" | "enquiry";
  details?: string[];
  scene?: "stay" | "food" | "coast" | "celebration" | "room" | "cafe";
}

export interface ResortSection {
  eyebrow: string;
  title: string;
  description: string;
  cards: ResortCard[];
}

export interface ResortPageContent {
  eyebrow: string;
  title: string;
  description: string;
  location: string;
  sections: ResortSection[];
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
  { label: "Home", to: "/" },
  { label: "Stay", to: "/stay" },
  { label: "Experiences", to: "/experiences" },
  { label: "Trip Plans", to: "/trip-plans" },
  { label: "Dining", to: "/dining" },
  { label: "Celebrations", to: "/celebrations" },
  { label: "Explore", to: "/explore" },
] as const;

export const pageMetadata: Record<ResortPageKey, { title: string; description: string }> = {
  stay: {
    title: "Stay | Resort Name, Chirala Beach",
    description: "Explore the three-bedroom beachside homestay, confirmed facilities, and room details at Resort Name in Chirala.",
  },
  experiences: {
    title: "Experiences | Resort Name, Chirala Beach",
    description: "Browse beach time, outdoor ideas, and partner-operated adventures around the Chirala coast.",
  },
  tripPlans: {
    title: "Trip Plans | Resort Name, Chirala Beach",
    description: "Compare flexible Basic and Premium stay plans and request a custom coastal itinerary.",
  },
  dining: {
    title: "Dining | Resort Name, Chirala Beach",
    description: "Discover homemade Andhra meals, customized food arrangements, a separate kitchen, and the rooftop coffee shop.",
  },
  celebrations: {
    title: "Celebrations | Resort Name, Chirala Beach",
    description: "Plan a birthday, anniversary, romantic dinner, or private gathering by the Chirala coast.",
  },
  explore: {
    title: "Explore Chirala | Resort Name",
    description: "Plan a coastal escape around Chirala, Vodarevu, Ramapuram, Suryalanka, and Vetapalem.",
  },
  gallery: {
    title: "Gallery | Resort Name, Chirala Beach",
    description: "Browse visual placeholders for the homestay, rooftop café, food, beach experiences, and celebrations.",
  },
  about: {
    title: "About | Resort Name, Chirala Beach",
    description: "Learn about the welcoming coastal homestay concept and hospitality philosophy at Resort Name.",
  },
  contact: {
    title: "Contact | Resort Name, Chirala Beach",
    description: "Contact Resort Name in Chirala for stay questions, trip planning, and celebration enquiries.",
  },
  faq: {
    title: "FAQs | Resort Name, Chirala Beach",
    description: "Find sample answers about stays, bookings, dining, activities, celebrations, and guest policies.",
  },
};

export function getPageHead(key: ResortPageKey): {
  meta: ({ title: string } | { name: string; content: string } | { property: string; content: string })[];
} {
  const { title, description } = pageMetadata[key];
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}

export const resortPages: Record<ResortPageKey, ResortPageContent> = {
  stay: {
    eyebrow: "Stay by the shore",
    title: "Room to slow down.",
    description: "A three-bedroom beachside homestay with relaxed shared spaces and the essentials for a comfortable coastal visit.",
    location: "Chirala Beach · Andhra Pradesh",
    sections: [
      {
        eyebrow: "The homestay",
        title: "A little space for everyone",
        description: "Room names are placeholders; bed setups and guest capacities are awaiting confirmation.",
        cards: [
          { title: "Bedroom One", description: "A private room in the three-bedroom homestay.", meta: "Bed configuration · To be confirmed", status: "Capacity to be confirmed", statusKind: "pending", scene: "room" },
          { title: "Bedroom Two", description: "A comfortable base for a family or friends travelling together.", meta: "Bed configuration · To be confirmed", status: "Capacity to be confirmed", statusKind: "pending", scene: "stay" },
          { title: "Bedroom Three", description: "Make this room your own quiet corner after a day outdoors.", meta: "Bed configuration · To be confirmed", status: "Capacity to be confirmed", statusKind: "pending", scene: "coast" },
        ],
      },
      {
        eyebrow: "Confirmed highlights",
        title: "The comforts that are here",
        description: "A few thoughtful essentials, plus shared places to gather and unwind.",
        cards: [
          { title: "Three bedrooms", description: "A whole-home setting for groups and families.", scene: "stay" },
          { title: "Balcony & shared spaces", description: "Take a slower moment between beach plans.", scene: "coast" },
          { title: "Everyday comforts", description: "Air conditioning and bathroom heaters are part of the listed facilities.", scene: "room" },
          { title: "Separate kitchen", description: "A dedicated kitchen space, with grocery arrangements available by enquiry.", scene: "food" },
          { title: "Rooftop coffee shop", description: "A relaxed place for coffee, beverages, and snacks.", scene: "cafe" },
          { title: "Other facilities", description: "Wi-Fi, parking, power backup, and housekeeping details are pending confirmation.", status: "Please confirm", statusKind: "pending", scene: "stay" },
        ],
      },
      {
        eyebrow: "Before you arrive",
        title: "Details to confirm together",
        description: "We have left unconfirmed house information open rather than guessing.",
        cards: [
          { title: "Check-in & check-out", description: "Times to be confirmed with the resort before your visit.", status: "To be confirmed", statusKind: "pending" },
          { title: "House rules", description: "Please ask about the current house rules and guest guidelines.", status: "To be confirmed", statusKind: "pending" },
          { title: "Guest capacity", description: "Share your group size so the stay details can be confirmed.", status: "Enquire", statusKind: "enquiry" },
        ],
      },
    ],
  },
  experiences: {
    eyebrow: "Salt air, your way",
    title: "Make a day of it.",
    description: "Easy beach time, outdoor plans, and partner-led adventures. Activity operations and availability must be confirmed before travel.",
    location: "Experiences around Chirala",
    sections: [
      {
        eyebrow: "Adventure",
        title: "For a little more thrill",
        description: "Some activities may be provided by local partners and are not represented as resort-operated.",
        cards: [
          { title: "Buggy rides", description: "Ask about local operator details, safety arrangements, and timing.", meta: "Duration · To be confirmed", status: "Partner-operated · confirm", statusKind: "partner", scene: "coast" },
          { title: "Jet skiing", description: "Water activities depend on local operators and conditions.", meta: "Duration · To be confirmed", status: "Partner-operated · confirm", statusKind: "partner", scene: "coast" },
          { title: "Paragliding", description: "Availability, permissions, and operating conditions need confirmation.", meta: "Duration · To be confirmed", status: "Coming soon · confirm", statusKind: "pending", scene: "coast" },
        ],
      },
      {
        eyebrow: "Beach days",
        title: "Keep the shoreline close",
        description: "Simple plans for families, couples, and groups to enjoy the coast at their own pace.",
        cards: [
          { title: "Beach tent arrangements", description: "Ask about the setup, timing, and current availability.", meta: "Duration · To be confirmed", status: "Enquiry-led", statusKind: "enquiry", scene: "stay" },
          { title: "Sunset & beach relaxation", description: "A slower stretch of the day for the sea breeze and changing light.", meta: "Duration · Flexible", status: "Plan with us", statusKind: "enquiry", scene: "coast" },
          { title: "Beach games & bonfire", description: "Ask what can be arranged locally and what conditions apply.", meta: "Duration · To be confirmed", status: "Availability to confirm", statusKind: "pending", scene: "celebration" },
          { title: "Photography & outdoor dining", description: "Add a thoughtful moment to a gathering or a family day.", meta: "Duration · To be confirmed", status: "Enquiry-led", statusKind: "enquiry", scene: "food" },
          { title: "Family activities", description: "Share your group’s interests and we can discuss suitable ideas.", meta: "Duration · Flexible", status: "Plan with us", statusKind: "enquiry", scene: "stay" },
          { title: "Stargazing", description: "A quiet evening idea, weather and conditions permitting.", meta: "Duration · Flexible", status: "Plan with us", statusKind: "enquiry", scene: "coast" },
        ],
      },
    ],
  },
  tripPlans: {
    eyebrow: "A stay that fits",
    title: "Choose your kind of escape.",
    description: "Start with a simple stay or shape a more considered trip with food, experiences, and celebration details discussed in advance.",
    location: "Flexible plans · Quote on request",
    sections: [
      {
        eyebrow: "Two ways to begin",
        title: "A plan, not a price list",
        description: "Package prices, duration, and guest capacity are not set here. Request a quote based on your dates and group.",
        cards: [
          { title: "Basic", description: "A straightforward coastal visit, centered on the homestay and exploring nearby beaches.", meta: "Price · Quote on request", status: "Flexible duration", statusKind: "enquiry", details: ["Three-bedroom homestay details to confirm", "Essential facilities", "Food arrangements by advance enquiry", "Beach exploration planning"] },
          { title: "Premium", description: "A more tailored visit, bringing food preferences, additional activities, and celebration ideas together.", meta: "Price · Quote on request", status: "Custom enquiry", statusKind: "enquiry", details: ["Accommodation details to confirm", "Customized food requests", "Experience planning, subject to availability", "Celebration arrangements by enquiry"] },
        ],
      },
      {
        eyebrow: "Make it yours",
        title: "Trips for different kinds of groups",
        description: "Tell us what matters to your group; these are enquiry categories, not fixed itineraries.",
        cards: [
          { title: "Family vacation", description: "A relaxed base with room for shared meals and beach time.", scene: "stay" },
          { title: "Couple getaway", description: "A slower coastal visit with optional dining or celebration ideas.", scene: "celebration" },
          { title: "Friends’ group trip", description: "Coordinate rooms, meals, and local plans around your group.", scene: "coast" },
          { title: "Weekend or extended stay", description: "Share your dates to discuss a suitable pace and arrangements.", scene: "cafe" },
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
    description: "Homemade food arrangements, room for personal preferences, and a rooftop coffee shop—all planned with you ahead of time.",
    location: "Menu and prices · To be confirmed",
    sections: [
      {
        eyebrow: "Homemade meals",
        title: "The comfort of a meal together",
        description: "Food choices and arrangements are discussed in advance; no menu or prices are listed here.",
        cards: [
          { title: "Breakfast", description: "Ask about breakfast choices and serving arrangements.", meta: "Menu · To be confirmed", status: "Advance enquiry", statusKind: "enquiry", scene: "food" },
          { title: "Lunch & dinner", description: "Traditional Andhra meals and meal timing can be discussed with the team.", meta: "Menu · To be confirmed", status: "Advance enquiry", statusKind: "enquiry", scene: "food" },
          { title: "Vegetarian & non-vegetarian", description: "Share preferences and dietary requirements before arrival.", meta: "Options · To be confirmed", status: "Advance enquiry", statusKind: "enquiry", scene: "cafe" },
        ],
      },
      {
        eyebrow: "Made personal",
        title: "Your preferences matter",
        description: "A little notice helps the team discuss what can be arranged for your group.",
        cards: [
          { title: "Food preferences", description: "Let the team know what your group enjoys and avoids.", scene: "food" },
          { title: "Dietary requirements", description: "Share allergies or dietary needs before confirming arrangements.", scene: "stay" },
          { title: "Separate kitchen", description: "A separate kitchen is part of the property; grocery arrangements can be discussed.", scene: "food" },
        ],
      },
      {
        eyebrow: "Above the everyday",
        title: "Rooftop coffee shop",
        description: "A relaxed rooftop spot for coffee, beverages, snacks, and an evening pause.",
        cards: [
          { title: "Coffee & beverages", description: "Ask about current options and opening details.", status: "Menu · To be confirmed", statusKind: "pending", scene: "cafe" },
          { title: "Rooftop seating", description: "A shared place to pause after a day by the coast.", status: "Details · To be confirmed", statusKind: "pending", scene: "coast" },
        ],
      },
    ],
  },
  celebrations: {
    eyebrow: "Gather by the sea",
    title: "Little moments, made memorable.",
    description: "Bring your people together for a celebration shaped around your date, guest count, and ideas.",
    location: "Custom arrangements · Enquiry-led",
    sections: [
      {
        eyebrow: "Occasions",
        title: "A reason to come together",
        description: "Share your occasion and the team can discuss which arrangements are possible.",
        cards: [
          { title: "Birthday celebrations", description: "Discuss a gathering, cake arrangements, and decoration ideas.", status: "Enquiry-led", statusKind: "enquiry", scene: "celebration" },
          { title: "Anniversaries & proposals", description: "Plan a thoughtful dinner or a special moment for two.", status: "Enquiry-led", statusKind: "enquiry", scene: "coast" },
          { title: "Family gatherings", description: "Bring everyone together around a shared meal and coastal time.", status: "Enquiry-led", statusKind: "enquiry", scene: "stay" },
          { title: "Private parties & groups", description: "Discuss the group size, timing, and space requirements in advance.", status: "Availability to confirm", statusKind: "pending", scene: "celebration" },
        ],
      },
      {
        eyebrow: "Consider the details",
        title: "Make a celebration feel like yours",
        description: "All options are subject to confirmation and any local requirements.",
        cards: [
          { title: "Décor & lighting", description: "Share a theme or mood and ask what can be arranged.", scene: "celebration" },
          { title: "Cake & photography", description: "Ask about local arrangements, timing, and any separate costs.", scene: "food" },
          { title: "Outdoor dining & bonfire", description: "Weather, safety, and local permissions may affect availability.", scene: "coast" },
        ],
      },
    ],
  },
  explore: {
    eyebrow: "Along the Andhra coast",
    title: "Let Chirala set the pace.",
    description: "Use the homestay as a starting point for the beaches and coastal places nearby. Distances and drive times need local confirmation.",
    location: "Map & travel details · Placeholder",
    sections: [
      {
        eyebrow: "Nearby places",
        title: "A coast worth wandering",
        description: "Suggested stops with unverified distances and travel times clearly left open.",
        cards: [
          { title: "Chirala Beach", description: "A local stretch of coastline for unhurried beach time.", meta: "Distance · To be confirmed", status: "Travel time · To be confirmed", statusKind: "pending", scene: "coast" },
          { title: "Vodarevu Beach", description: "A nearby coastal destination to consider for a day out.", meta: "Distance · To be confirmed", status: "Travel time · To be confirmed", statusKind: "pending", scene: "coast" },
          { title: "Ramapuram Beach", description: "Add another beach stop to a relaxed coastal itinerary.", meta: "Distance · To be confirmed", status: "Travel time · To be confirmed", statusKind: "pending", scene: "stay" },
          { title: "Suryalanka Beach", description: "A popular beach destination to discuss when planning your trip.", meta: "Distance · To be confirmed", status: "Travel time · To be confirmed", statusKind: "pending", scene: "coast" },
          { title: "Vetapalem", description: "Include the nearby town in a broader local outing.", meta: "Distance · To be confirmed", status: "Travel time · To be confirmed", statusKind: "pending", scene: "stay" },
        ],
      },
      {
        eyebrow: "Make a day of it",
        title: "Itinerary starting points",
        description: "These outlines are ideas only; timings and transport are to be confirmed.",
        cards: [
          { title: "Half-day beach trip", description: "Choose one beach, keep the plan relaxed, and leave time for a meal.", meta: "Suggested visit · To be planned", scene: "coast" },
          { title: "Full-day coastal trip", description: "Combine beach time with nearby stops after checking local travel times.", meta: "Suggested visit · To be planned", scene: "stay" },
          { title: "Weekend with family", description: "Balance a beach outing, shared meals, and down time at the homestay.", meta: "Suggested visit · To be planned", scene: "celebration" },
        ],
      },
    ],
  },
  gallery: {
    eyebrow: "A glimpse of the coast",
    title: "The feeling of being here.",
    description: "This gallery uses design placeholders until real property and experience photographs are supplied.",
    location: "Photography · Placeholder visuals",
    sections: [
      {
        eyebrow: "Gallery",
        title: "Spaces, meals, and moments",
        description: "Replace each visual placeholder with an approved photograph when one is available.",
        cards: [
          { title: "Property", description: "Exterior and shared spaces · Photo placeholder", scene: "stay" },
          { title: "Bedrooms", description: "Bedroom details · Photo placeholder", scene: "room" },
          { title: "Bathroom", description: "Bathroom details · Photo placeholder", scene: "room" },
          { title: "Balcony", description: "A quiet corner · Photo placeholder", scene: "coast" },
          { title: "Rooftop café", description: "Coffee and rooftop seating · Photo placeholder", scene: "cafe" },
          { title: "Homemade food", description: "Shared meals · Photo placeholder", scene: "food" },
          { title: "Beach experiences", description: "Coastal moments · Photo placeholder", scene: "coast" },
          { title: "Adventure", description: "Partner activity · Photo placeholder", scene: "stay" },
          { title: "Celebrations", description: "Gatherings and details · Photo placeholder", scene: "celebration" },
          { title: "Beach tents", description: "Tent arrangements · Photo placeholder", scene: "coast" },
        ],
      },
    ],
  },
  about: {
    eyebrow: "A coastal welcome",
    title: "A homestay with room to be together.",
    description: "Resort Name is a beachside homestay concept in Chirala, bringing accommodation, homemade food, coastal experiences, and celebrations into one relaxed stay.",
    location: "Chirala Beach · Andhra Pradesh, India",
    sections: [
      {
        eyebrow: "Our story",
        title: "Hospitality, at a human pace",
        description: "This editable introduction leaves business history and ownership details open until the resort team confirms them.",
        cards: [
          { title: "A place to settle in", description: "Three bedrooms and shared spaces make room for a family, couple, or group to spend time together.", scene: "stay" },
          { title: "Food with a personal touch", description: "Homemade meal arrangements can be discussed around your preferences.", scene: "food" },
          { title: "A coast to explore", description: "Use Chirala as a base for a slower visit to nearby coastal places.", scene: "coast" },
        ],
      },
      {
        eyebrow: "Why stay here",
        title: "The essentials of a coastal break",
        description: "The property highlights below reflect the details supplied for this website brief.",
        cards: [
          { title: "Beachside homestay", description: "A three-bedroom home in the Chirala Beach area.", scene: "stay" },
          { title: "Comfortable shared spaces", description: "Balcony, common relaxation areas, and a rooftop coffee shop.", scene: "cafe" },
          { title: "Plan around your group", description: "Enquire about food, experiences, and celebration arrangements before arrival.", scene: "celebration" },
        ],
      },
    ],
  },
  contact: {
    eyebrow: "We’re happy to help",
    title: "Let’s plan your time by the sea.",
    description: "Send a stay, food, activity, or celebration question. Contact details remain editable placeholders until confirmed.",
    location: "Chirala Beach · Andhra Pradesh, India",
    sections: [
      {
        eyebrow: "Get in touch",
        title: "Choose what you need",
        description: "Phone, email, and the full street address are not yet provided.",
        cards: [
          { title: "Phone", description: "Phone number placeholder — replace before publishing.", status: "Not supplied", statusKind: "pending" },
          { title: "Email", description: "Email address placeholder — replace before publishing.", status: "Not supplied", statusKind: "pending" },
          { title: "Address", description: "Resort address placeholder, Chirala, Andhra Pradesh.", status: "Exact address to confirm", statusKind: "pending" },
        ],
      },
    ],
  },
  faq: {
    eyebrow: "Good to know",
    title: "A few helpful questions.",
    description: "These sample responses are intentionally cautious. Confirm current details with the resort before booking or travel.",
    location: "Editable sample information",
    sections: [
      {
        eyebrow: "Accommodation",
        title: "Staying at Resort Name",
        description: "Room capacities and arrival details have not been confirmed.",
        cards: [
          { title: "How many bedrooms does the homestay have?", description: "The property is described as a three-bedroom homestay. Please ask about the current room setup and guest capacity." },
          { title: "What time is check-in and check-out?", description: "Times are not listed yet. Confirm your arrival and departure times with the resort before travel." },
        ],
      },
      {
        eyebrow: "Booking & food",
        title: "Planning your stay",
        description: "Availability, prices, meal options, and policies need direct confirmation.",
        cards: [
          { title: "Can I check live room availability here?", description: "No. This website is a visual prototype and does not check inventory or accept reservations." },
          { title: "Can meals be customized?", description: "Customized food arrangements can be discussed in advance. Ask the team about current options and any costs." },
          { title: "Are menu items and prices available?", description: "A confirmed menu and prices have not been supplied. Please enquire before making meal plans." },
        ],
      },
      {
        eyebrow: "Activities & gatherings",
        title: "Experiences and celebrations",
        description: "Availability can depend on local partners, conditions, and advance arrangements.",
        cards: [
          { title: "Are adventure activities operated by the resort?", description: "Some activities may be partner-operated or coming soon. Confirm the operator, availability, safety details, and costs first." },
          { title: "Can I arrange a beach tent or bonfire?", description: "These are enquiry-led ideas; availability and any local requirements must be confirmed." },
          { title: "Can you help plan a celebration?", description: "Share the event type, date, and guest count so possible arrangements can be discussed." },
        ],
      },
      {
        eyebrow: "Policies & safety",
        title: "Confirm before you travel",
        description: "No unconfirmed property or safety policy is presented as fact.",
        cards: [
          { title: "What are the house rules?", description: "House rules are not provided here. Request the current guidelines directly from the resort." },
          { title: "Is parking or Wi-Fi available?", description: "These facilities are awaiting confirmation. Please check with the resort before relying on them." },
        ],
      },
    ],
  },
};