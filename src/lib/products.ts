import pu from "@/assets/p-pu.jpg";
import hd from "@/assets/p-hd.jpg";
import memory from "@/assets/p-memory.jpg";
import acoustic from "@/assets/p-acoustic.jpg";
import hero from "@/assets/hero-foam.jpg";

export type Product = {
  id: string;
  name: string;
  tag: string;
  description: string;
  startingPrice: number;
  image: string;
};

export const PRODUCTS: Product[] = [
  { id: "pu", name: "PU Foam Sheet", tag: "Versatile", description: "All-purpose polyurethane sheets engineered for cushioning, padding, and insulation.", startingPrice: 950, image: pu },
  { id: "hd", name: "High Density Foam", tag: "Structural", description: "Premium-grade density for long-lasting shape retention and load-bearing applications.", startingPrice: 1900, image: hd },
  { id: "memory", name: "Memory Foam", tag: "Adaptive", description: "Pressure-relieving viscoelastic foam that contours to every curve.", startingPrice: 850, image: memory },
  { id: "mattress", name: "Mattress Foam", tag: "Sleep", description: "Luxury-grade comfort layers tuned for hospitality and home bedding.", startingPrice: 1100, image: pu },
  { id: "acoustic", name: "Acoustic Foam", tag: "Studio", description: "Pyramid and wedge profiles for precision sound absorption in any space.", startingPrice: 500, image: acoustic },
  { id: "packaging", name: "Packaging Foam", tag: "Protective", description: "Custom-cut anti-static protection for fragile, electronic, and luxury goods.", startingPrice: 900, image: hd },
  { id: "rebonded", name: "Rebonded Foam", tag: "Eco", description: "Recycled high-resilience foam — sustainable, durable, and highly supportive.", startingPrice: 1200, image: hero },
  { id: "automotive", name: "Automotive Foam", tag: "Mobility", description: "OEM-certified seat and trim foams built for thermal and impact stability.", startingPrice: 970, image: hd },
  { id: "soft", name: "Soft Comfort Foam", tag: "Plush", description: "Ultra-soft cellular structure for cushions, sofas, and intimate seating.", startingPrice: 700, image: pu },
  { id: "custom", name: "Custom Industrial Foam", tag: "Bespoke", description: "Made-to-spec formulations for unique performance and dimensional needs.", startingPrice: 200, image: acoustic },
];

export const COLORS = [
  { name: "White", hex: "#f5f5f5" },
  { name: "Black", hex: "#0a0a0a" },
  { name: "Grey", hex: "#8a8a8a" },
  { name: "Blue", hex: "#1e40af" },
  { name: "Red", hex: "#b91c1c" },
  { name: "Green", hex: "#15803d" },
  { name: "Yellow", hex: "#eab308" },
  { name: "Beige", hex: "#d8c8a8" },
  { name: "Brown", hex: "#6b4423" },
  { name: "Custom", hex: "linear-gradient(135deg,#ff6b6b,#4ecdc4,#a78bfa)" },
];
