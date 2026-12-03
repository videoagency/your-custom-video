export const bookingUrl = "https://cal.com/customvideos/meeting";
export const welcomeVideoUrl = "https://player.vimeo.com/video/1141725070?h=4a7f7c8c8f&title=0&byline=0&portrait=0";
export const offer = {
  deliveryDays: [7, 14],
  revisionRounds: 1,
  scriptingIncluded: true,
  commercialRightsIncluded: true,
  filmingOrActorsRequired: false,
} as const;

export const packages = [
  { name: "Starter", minPrice: 300, maxPrice: 500, price: "$300–$500", popular: false },
  { name: "Pro", minPrice: 1000, maxPrice: 1500, price: "$1,000–$1,500", popular: true },
  { name: "Premium", minPrice: 4000, maxPrice: 8000, price: "$4,000–$8,000", popular: false },
] as const;

export const comparisonRows = [
  { category: "Turnaround", customVideos: `${offer.deliveryDays[0]}–${offer.deliveryDays[1]} days`, traditional: "2–6+ weeks" },
  { category: "Pricing", customVideos: "$300–$8,000", traditional: "$10,000–$50,000+" },
  { category: "Scripting", customVideos: "Included", traditional: "Often Extra" },
  { category: "On-Camera Talent", customVideos: "AI spokesperson options", traditional: "Actors, studios, scheduling" },
];