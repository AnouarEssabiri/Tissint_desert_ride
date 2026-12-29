export const siteConfig = {
  name: "Tissint Desert Ride",
  description:
    "Two-hour quad biking and sandboarding in the Moroccan desert, with tea, an oasis, panoramic views, and Moroccan hospitality. Reserve on WhatsApp.",
  whatsappNumber:
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.trim() || "212655726254",
  phone: "+212 655 726 254",
  instagram: "https://www.instagram.com/tissint_desert_ride",
  location: "Tissint, Morocco",
  mapUrl: "https://maps.google.com/?q=Tissint%2C+Tata+Province%2C+Morocco",
  copyrightYear: 2026,
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL,
} as const;
