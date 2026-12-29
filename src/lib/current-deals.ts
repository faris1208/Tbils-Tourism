export type CurrentDeal = {
  slug: string;
  destination: string;
  title: string;
  duration: string;
  dates: string;
  image: string;
  inclusions: string[];
  doublePrice: string;
  singlePrice: string;
  priceLabel?: string;
  priceDetail?: string;
};

export const currentDeals: CurrentDeal[] = [
  { slug: "qatar-holiday", destination: "Qatar", title: "Christmas in Doha", duration: "6 days · 5 nights", dates: "21–27 December 2026", image: "/qatar/doha-qatar-west-bay-skyline-travel-package.png", inclusions: ["Visa", "Return flight", "5-star hotel", "Daily breakfast", "City, desert and cruise experiences"], doublePrice: "₦2,700,000", singlePrice: "₦3,000,000", priceLabel: "Early bird rate", priceDetail: "Normal price ₦3,000,000 · ends 30 October 2026" },
  { slug: "singapore-easter-2027", destination: "Singapore", title: "Easter in Central Singapore", duration: "6 days · 5 nights", dates: "26–31 March 2027", image: "/singapore/singapore-marina-bay-easter-travel-package.png", inclusions: ["Visa", "Return flight", "4-star hotel", "Gardens by the Bay", "Universal Studios tour"], doublePrice: "₦3,200,000", singlePrice: "₦3,600,000" },
  { slug: "kenya-august-2027", destination: "Kenya", title: "Kenya August Escape", duration: "6 days · 5 nights", dates: "12–17 August 2027", image: "/destinations/kenya-nairobi-national-park.png", inclusions: ["Return flight", "Nairobi and Naivasha stays", "Nairobi city tour", "National Park", "Boat rides and cycling"], doublePrice: "₦2,100,000", singlePrice: "₦2,500,000" },
  { slug: "tanzania-zanzibar-july-2027", destination: "Tanzania & Zanzibar", title: "Tanzania / Zanzibar July Getaway", duration: "6 days · 5 nights", dates: "15–20 July 2027", image: "/destinations/zanzibar-beach-dhow.png", inclusions: ["Return flight", "Breakfast", "Visa fees", "Stone Town and Spice Tour", "Paradise Beach Resort"], doublePrice: "₦2,450,000", singlePrice: "₦2,600,000" },
  { slug: "ethiopia-october-2027", destination: "Ethiopia", title: "The Golden Season Tour", duration: "6 days · 5 nights", dates: "1–6 October 2027", image: "/destinations/ethiopia-tourism.jpg", inclusions: ["National Museum", "Entoto Natural Park", "3-star hotel", "Daily breakfast", "Visa processing"], doublePrice: "₦2,700,000", singlePrice: "₦3,000,000" },
  { slug: "rwanda-june-2027", destination: "Rwanda", title: "Wild & Refined: Rwanda in June", duration: "6 days · 5 nights", dates: "10–15 June 2027", image: "/destinations/rwanda-tourism.jpg", inclusions: ["Nyandungu Eco-Park", "King’s Palace Museum", "Akagera National Park", "Lake Muhazi boat cruise", "Breakfast"], doublePrice: "₦2,000,000", singlePrice: "₦2,200,000" },
  { slug: "morocco-april-2026", destination: "Morocco", title: "Discover Morocco", duration: "6 days · 5 nights", dates: "22–27 April 2026", image: "/destinations/morocco-marrakech.jpg", inclusions: ["Visa and return flight", "Airport transfer and 4-star hotel", "Marrakech city tour, Medina, souks and Jemaa el-Fna", "Ourika Valley and traditional Berber villages", "Local argan oil cooperative", "Casablanca tour and Mohammed V Square"], doublePrice: "₦2,400,000", singlePrice: "₦2,650,000", priceDetail: "Per person ₦2,650,000" },
];
