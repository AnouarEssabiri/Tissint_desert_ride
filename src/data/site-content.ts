import type { PackageId } from "@/types";

export const experiences = [
  {
    title: "Quad Biking",
    description:
      "Explore the desert on a powerful quad for a 2-hour adventure.",
    image: "/images/quad-ride.webp",
    alt: "Quad biking across the desert",
    icon: "bike",
  },
  {
    title: "Sandboarding",
    description: "Slide across the golden dunes.",
    image: "/images/sandboarding.webp",
    alt: "Sandboarding on a golden dune",
    icon: "mountain",
  },
  {
    title: "Oasis Discovery",
    description: "Ride through beautiful desert oasis landscapes.",
    image: "/images/palm-grove.webp",
    alt: "Palm grove in the desert",
    icon: "palmtree",
  },
  {
    title: "Panoramic Views",
    description: "Stop at breathtaking viewpoints.",
    image: "/images/quad-dunes.webp",
    alt: "Open desert dunes and panoramic views",
    icon: "sun",
  },
  {
    title: "Traditional Moroccan Tea",
    description: "Enjoy an authentic tea break.",
    image: "/images/restaurant-terrace.webp",
    alt: "Outdoor restaurant terrace",
    icon: "coffee",
  },
  {
    title: "Cultural Entertainment",
    description: "Experience Moroccan hospitality and entertainment.",
    image: "/images/sandboards-sunset.webp",
    alt: "Sandboards on the dunes at sunset",
    icon: "music",
  },
] as const;

export const riderPersonas = [
  {
    title: "First-time rider",
    description:
      "Curious about quad biking? Discover the desert on a two-hour ride with sandboarding and an oasis stop.",
    icon: "bike",
  },
  {
    title: "Group trip planner",
    description:
      "Plan a shared outing with up to two people per quad, plus sandboarding and a traditional tea break.",
    icon: "users",
  },
  {
    title: "Scenery seeker",
    description:
      "Take in open desert landscapes, panoramic viewpoints, and a pause at the oasis.",
    icon: "mountain",
  },
] as const;

export const adventureSteps = [
  ["Welcome & quad preparation", "settings"],
  ["Start the quad adventure", "bike"],
  ["Explore desert landscapes", "mountain"],
  ["Sandboarding experience", "mountain"],
  ["Discover the oasis", "palmtree"],
  ["Traditional tea break", "coffee"],
  ["Photo stop & panoramic view", "camera"],
  ["Entertainment & memorable moments", "music"],
] as const;

export const packageInclusions: Record<PackageId, readonly string[]> = {
  standard: [
    "2h Quad Biking",
    "Sandboarding",
    "Oasis Passage",
    "Traditional Tea Break",
    "Photo Stop",
    "Panoramic Viewpoint",
    "Entertainment / Animation",
  ],
  vip: [
    "2h Quad Biking",
    "Sandboarding",
    "Oasis Passage",
    "Traditional Tea Break",
    "Photo Stop",
    "Panoramic Viewpoint",
    "Entertainment / Animation",
    "Complete Lunch",
    "Traditional Moroccan Outfits",
    "Special Gift",
  ],
};

export const menuCategories = [
  {
    title: "Hot drinks",
    items: [
      "Mint tea",
      "Traditional coffee",
      "Verbena milk (Lwiza)",
      "Verbena infusion (Lwiza)",
    ],
  },
  {
    title: "Fresh drinks",
    items: [
      "Orange juice",
      "Lemon juice",
      "Mango juice",
      "Avocado juice",
      "Banana juice",
      "Apple juice",
    ],
  },
  {
    title: "Soft drinks",
    items: ["Sprite", "Hawaii", "Coca-Cola", "7up"],
  },
  {
    title: "Sandwiches",
    items: [
      "Turkey sandwich",
      "Ground beef sandwich",
      "Sausage sandwich",
      "Mixed sandwich",
    ],
  },
  {
    title: "Grilled dishes",
    items: ["Mixed grill platter", "Skewers"],
  },
] as const;

export const gallery = [
  {
    title: "Quad biking",
    image: "/images/quad-ride.webp",
    alt: "Quad biking across the desert",
  },
  {
    title: "Sandboarding",
    image: "/images/sandboarding.webp",
    alt: "Sandboarding on a golden dune",
  },
  {
    title: "Sunset with the quads",
    image: "/images/sunset-quads.webp",
    alt: "Quads beneath the desert sunset",
  },
  {
    title: "Riding into the sun",
    image: "/images/riding-sunset.webp",
    alt: "Riders heading toward the setting sun",
  },
  {
    title: "Sandboards at sunset",
    image: "/images/sandboards-sunset.webp",
    alt: "Sandboards resting on the dunes at sunset",
  },
  {
    title: "Quad on the dunes",
    image: "/images/quad-dunes.webp",
    alt: "Quad on the desert dunes",
  },
  {
    title: "Moroccan lounge",
    image: "/images/moroccan-lounge.webp",
    alt: "Traditional Moroccan lounge",
  },
  {
    title: "Riders and palm grove",
    image: "/images/palm-grove.webp",
    alt: "Desert riders near a palm grove",
  },
  {
    title: "Restaurant interior",
    image: "/images/restaurant-interior.webp",
    alt: "Restaurant interior",
  },
  {
    title: "Restaurant terrace",
    image: "/images/restaurant-terrace.webp",
    alt: "Restaurant terrace",
  },
  {
    title: "Evening ambience",
    image: "/images/evening-ambience.webp",
    alt: "Evening ambience at the restaurant",
  },
  {
    title: "Sandboarding the dunes",
    image: "/images/sandboarding-dunes.webp",
    alt: "Visitor sandboarding the dunes",
  },
] as const;

export const restaurantImages = [
  gallery[8],
  gallery[9],
  gallery[10],
] as const;

export const faqs = [
  {
    question: "How long is the quad experience?",
    answer: "The quad ride lasts 2 hours.",
  },
  {
    question: "Is sandboarding included?",
    answer:
      "Yes, sandboarding is included in both the Standard and VIP packages.",
  },
  {
    question: "Can two people ride one quad?",
    answer:
      "Yes. Choose 1 or 2 people per quad. The price per quad depends on the package and rider count.",
  },
  {
    question: "What should I wear?",
    answer:
      "Wear comfortable clothes for the desert. VIP guests also get traditional Moroccan outfits. Ask us on WhatsApp if you’re unsure.",
  },
  {
    question: "How can I reserve?",
    answer:
      "Fill in the booking form on this page and tap the WhatsApp button. Your request opens in WhatsApp, ready to send.",
  },
  {
    question: "Is lunch included in the Standard package?",
    answer:
      "No. A complete lunch is included in the VIP package. Standard includes a traditional tea break.",
  },
  {
    question: "How do I confirm my reservation?",
    answer:
      "Your reservation is confirmed only once our team replies to you on WhatsApp.",
  },
] as const;

export const reasonsToRide = [
  ["Unforgettable desert experience", "sun"],
  ["Professional quad adventure", "bike"],
  ["Authentic Moroccan hospitality", "coffee"],
  ["Beautiful photo opportunities", "camera"],
  ["Complete adventure packages", "gift"],
  ["Memories with friends & family", "users"],
] as const;
