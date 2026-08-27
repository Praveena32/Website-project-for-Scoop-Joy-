// Mock data layer – works without Sanity.
// Later you can replace these functions with real Sanity queries.

export type Flavor = {
  id: string;
  name: string;
  description: string;
  price: number;
  tag: "Popular" | "New" | "Seasonal" | "Classic" | null;
  image: string;
  allergens?: string[];
  isAvailable: boolean;
  slug?: string;
};

export type Location = {
  id: string;
  name: string;
  address: string;
  hours: string;
  isOpen: boolean;
};

export type ParlourPhoto = {
  id: string;
  title: string;
  category: "interior" | "exterior" | "counter";
  categoryLabel: string;
  description: string;
  image: string;
  featured?: boolean;
};

const MOCK_FLAVORS: Flavor[] = [
  {
    id: "1",
    name: "Salted Caramel Swirl",
    description: "Rich caramel with a touch of sea salt and buttery notes.",
    price: 650,
    tag: "Popular",
    image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=600&q=80",
    allergens: ["Milk"],
    isAvailable: true,
    slug: "salted-caramel-swirl",
  },
  {
    id: "2",
    name: "Matcha Black Sesame",
    description: "Earthy matcha meets nutty toasted black sesame.",
    price: 700,
    tag: "New",
    image: "https://images.unsplash.com/photo-1576506295286-5cda18df43e7?w=600&q=80",
    allergens: ["Milk", "Sesame"],
    isAvailable: true,
    slug: "matcha-black-sesame",
  },
  {
    id: "3",
    name: "Strawberry Basil",
    description: "Fresh strawberries with a hint of aromatic basil.",
    price: 675,
    tag: "Seasonal",
    image: "https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?w=600&q=80",
    allergens: ["Milk"],
    isAvailable: true,
    slug: "strawberry-basil",
  },
  {
    id: "4",
    name: "Dark Chocolate Sea Salt",
    description: "Intense cocoa finished with flaky sea salt.",
    price: 650,
    tag: "Classic",
    image: "https://images.unsplash.com/photo-1580915411954-282cb1b0d780?w=600&q=80",
    allergens: ["Milk"],
    isAvailable: true,
    slug: "dark-chocolate-sea-salt",
  },
  {
    id: "5",
    name: "Vanilla Bean",
    description: "Madagascar vanilla beans in a silky base.",
    price: 575,
    tag: "Classic",
    image: "https://images.unsplash.com/photo-1570197788417-0e82375c9371?w=600&q=80",
    allergens: ["Milk"],
    isAvailable: true,
    slug: "vanilla-bean",
  },
  {
    id: "6",
    name: "Pistachio Rose",
    description: "Toasted pistachio with a delicate rose finish.",
    price: 725,
    tag: "Popular",
    image: "https://images.unsplash.com/photo-1567206563064-6f60f40a2b57?w=600&q=80",
    allergens: ["Milk", "Tree Nuts"],
    isAvailable: true,
    slug: "pistachio-rose",
  },
  {
    id: "7",
    name: "Mango Lassi",
    description: "Bright mango with a creamy yogurt twist.",
    price: 650,
    tag: "Seasonal",
    image: "https://images.unsplash.com/photo-1590080875515-8a3a8dc5735e?w=600&q=80",
    allergens: ["Milk"],
    isAvailable: true,
    slug: "mango-lassi",
  },
  {
    id: "8",
    name: "Cookies & Cream",
    description: "Classic vanilla loaded with chocolate cookie pieces.",
    price: 625,
    tag: "Popular",
    image: "https://images.unsplash.com/photo-1557142046-c704a3adf364?w=600&q=80",
    allergens: ["Milk", "Wheat"],
    isAvailable: true,
    slug: "cookies-and-cream",
  },
];

export async function getFeaturedFlavors(): Promise<Flavor[]> {
  // Simulate network delay
  await new Promise((r) => setTimeout(r, 50));
  return MOCK_FLAVORS.filter((f) => f.tag === "Popular" || f.tag === "New").slice(0, 4);
}

const PARLOUR_PHOTOS: ParlourPhoto[] = [
  {
    id: "p1",
    title: "Artisan Gelato Display Counter",
    category: "counter",
    categoryLabel: "Gelato Counter",
    description: "Our signature marble counter featuring 8 handcrafted daily churning gelato pans.",
    image: "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=900&q=80",
    featured: true,
  },
  {
    id: "p2",
    title: "Scoop Parlour Storefront & Entrance",
    category: "exterior",
    categoryLabel: "Parlour Exterior",
    description: "Sunlit artisan ice cream parlour storefront with welcoming striped canopy.",
    image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=900&q=80",
    featured: true,
  },
  {
    id: "p3",
    title: "Pastel Velvet Ice Cream Lounge",
    category: "interior",
    categoryLabel: "Parlour Interior",
    description: "Air-conditioned plush velvet booths crafted for enjoying dessert tasting flights.",
    image: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=900&q=80",
    featured: true,
  },
  {
    id: "p4",
    title: "Garden Scoop Patio & Terrace",
    category: "exterior",
    categoryLabel: "Garden Terrace",
    description: "Open-air dessert patio surrounded by garden foliage and evening string lights.",
    image: "https://images.unsplash.com/photo-1559925393-8be0ec4767c8?w=900&q=80",
    featured: true,
  },
  {
    id: "p5",
    title: "Live Waffle & Gelato Prep Station",
    category: "counter",
    categoryLabel: "Artisan Counter",
    description: "Watch our master scoopers craft golden waffle cones and sundaes live.",
    image: "https://images.unsplash.com/photo-1570197788417-0e82375c9371?w=900&q=80",
  },
  {
    id: "p6",
    title: "Sunny Outdoor Ice Cream Tables",
    category: "exterior",
    categoryLabel: "Outdoor Seating",
    description: "Market umbrella tables on Sweet Street for sunny afternoon scoops.",
    image: "https://images.unsplash.com/photo-1525610553991-2bede1a236e2?w=900&q=80",
  },
  {
    id: "p7",
    title: "Artisan Small-Batch Kitchen",
    category: "counter",
    categoryLabel: "Artisan Kitchen",
    description: "Behind-the-scenes where organic cream, fruits, and vanilla beans blend to perfection.",
    image: "https://images.unsplash.com/photo-1557142046-c704a3adf364?w=900&q=80",
  },
  {
    id: "p8",
    title: "Artisan Dessert & Gelato Bar",
    category: "interior",
    categoryLabel: "Parlour Interior",
    description: "Warm and welcoming dessert bar with handcrafted espresso and dessert pairings.",
    image: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=900&q=80",
  },
];

export async function getParlourPhotos(): Promise<ParlourPhoto[]> {
  await new Promise((r) => setTimeout(r, 20));
  return PARLOUR_PHOTOS;
}

export async function getFlavorOfTheDay(): Promise<Flavor> {
  await new Promise((r) => setTimeout(r, 30));
  return MOCK_FLAVORS.find((f) => f.tag === "New") || MOCK_FLAVORS[0];
}

export async function getPrimaryLocation(): Promise<Location> {
  return {
    id: "downtown",
    name: "Downtown Scoop Parlour & Garden",
    address: "123 Sweet Street, Colombo 03",
    hours: "11:00 AM – 11:00 PM Daily",
    isOpen: true,
  };
}

export async function getAllFlavors(): Promise<Flavor[]> {
  await new Promise((r) => setTimeout(r, 50));
  return MOCK_FLAVORS;
}

export async function getFlavorBySlug(slug: string): Promise<Flavor | null> {
  await new Promise((r) => setTimeout(r, 30));
  return MOCK_FLAVORS.find((f) => f.slug === slug) || null;
}

export async function getRelatedFlavors(
  currentSlug: string
): Promise<(Flavor & { slug: string })[]> {
  await new Promise((r) => setTimeout(r, 30));
  return MOCK_FLAVORS.filter((f) => f.slug !== currentSlug)
    .slice(0, 4)
    .map((f) => ({ ...f, slug: f.slug! }));
}
