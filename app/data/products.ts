// app/data/products.ts

export interface Product {
  id: string;
  name: string;
  tagline: string;
  price: number;
  category: "Sneakers" | "Audio" | "Wearables" | "Gadgets";
  emoji: string;
  accent: string;
  description: string;
  specs: string[];
}

export const products: Product[] = [
  {
    id: "wave-runner",
    name: "Wave Runner",
    tagline: "Everyday running sneakers built for long miles.",
    price: 129,
    category: "Sneakers",
    emoji: "👟",
    accent: "#6c8cff",
    description:
      "A lightweight daily trainer with a springy foam midsole and a breathable knit upper.",
    specs: ["Knit upper", "Foam midsole", "320g per shoe", "Unisex sizing"],
  },
  {
    id: "trail-blazer",
    name: "Trail Blazer",
    tagline: "Grippy off-road shoes for rough terrain.",
    price: 149,
    category: "Sneakers",
    emoji: "🥾",
    accent: "#4f8a6b",
    description:
      "Rugged outdoor running shoes engineered with deep lugs for traction on dirt, gravel, and wet rock.",
    specs: ["Deep lug outsole", "Reinforced toe cap", "Water-resistant upper", "Rock plate"],
  },
  {
    id: "pulse-buds",
    name: "Pulse Buds",
    tagline: "Wireless earbuds with deep, clean bass.",
    price: 89,
    category: "Audio",
    emoji: "🎧",
    accent: "#a06cff",
    description:
      "Compact earbuds with active noise cancellation and an eight-hour battery.",
    specs: ["Active noise cancel", "8h battery", "USB-C case", "IPX4 sweatproof"],
  },
  {
    id: "echo-speaker",
    name: "Echo Speaker",
    tagline: "A pocket speaker that fills a room.",
    price: 59,
    category: "Audio",
    emoji: "🔊",
    accent: "#5b7cfa",
    description:
      "Portable wireless speaker delivering clear 360-degree sound in a compact chassis.",
    specs: ["360° sound", "12h playtime", "Bluetooth 5.3", "USB-C charging"],
  },
  {
    id: "time-keeper",
    name: "Time Keeper",
    tagline: "A smartwatch that tracks everything.",
    price: 199,
    category: "Wearables",
    emoji: "⌚",
    accent: "#e06c75",
    description:
      "Everyday smartwatch with multi-sport tracking, heart-rate monitoring, and crisp notifications.",
    specs: ["AMOLED display", "Heart & sleep tracking", "5 ATM water rating", "5-day battery"],
  },
  {
    id: "focus-band",
    name: "Focus Band",
    tagline: "A minimalist fitness tracker.",
    price: 69,
    category: "Wearables",
    emoji: "📿",
    accent: "#d19a66",
    description:
      "Lightweight wrist band focused on step counts, workouts, and distraction-free daily habits.",
    specs: ["Ultra-light strap", "7-day battery", "Step & workout sync", "Swim-friendly"],
  },
  {
    id: "power-brick",
    name: "Power Brick",
    tagline: "A fast charger for every device.",
    price: 49,
    category: "Gadgets",
    emoji: "🔋",
    accent: "#3b82f6",
    description:
      "High-efficiency GaN wall charger with dual USB-C ports for laptops, phones, and earbuds.",
    specs: ["65W GaN output", "Dual USB-C ports", "Foldable prongs", "Over-voltage protection"],
  },
  {
    id: "clip-cam",
    name: "Clip Cam",
    tagline: "A tiny action camera for any adventure.",
    price: 119,
    category: "Gadgets",
    emoji: "📷",
    accent: "#10b981",
    description:
      "Pocket-sized clip-on camera for capturing hands-free point-of-view clips on the move.",
    specs: ["1080p/60fps video", "Magnetic clip mount", "Electronic stabilization", "USB-C transfer"],
  },
];

export function getProduct(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}