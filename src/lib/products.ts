export type Product = {
  id: string;
  name: string;
  category: string;
  price: number;
  color: string;
  art: "lamp" | "headphones" | "speaker" | "keyboard" | "vase" | "clock";
  image: string;
  description: string;
};

export const products: Product[] = [
  { id: "arc-lamp", name: "Arc table lamp", category: "Lighting", price: 89, color: "sand", art: "lamp", image: "/images/arc-lamp.jpg", description: "A warm, directional glow with a sculptural silhouette. Designed for focused work and softer evenings." },
  { id: "studio-headphones", name: "Studio headphones", category: "Audio", price: 149, color: "lavender", art: "headphones", image: "/images/studio-headphones.jpg", description: "Balanced, detailed sound in a lightweight form made for long listening sessions." },
  { id: "mono-speaker", name: "Mono wireless speaker", category: "Audio", price: 119, color: "clay", art: "speaker", image: "/images/mono-speaker.jpg", description: "Room-filling sound in a compact, tactile speaker with an easy one-knob control." },
  { id: "type-keyboard", name: "Type mechanical keyboard", category: "Desk", price: 129, color: "mint", art: "keyboard", image: "/images/type-keyboard.jpg", description: "A considered typing experience with a clean layout, soft tactile switches, and a quiet finish." },
  { id: "form-vase", name: "Form ceramic vase", category: "Objects", price: 54, color: "blue", art: "vase", image: "/images/form-vase.jpg", description: "A hand-finished stoneware piece with a calm profile, made to hold a stem or stand on its own." },
  { id: "orbit-clock", name: "Orbit desk clock", category: "Desk", price: 68, color: "rose", art: "clock", image: "/images/orbit-clock.jpg", description: "A simple analog clock with a brushed face and a small footprint for your desk or bedside." },
];

export const formatPrice = (amount: number) => new Intl.NumberFormat("en-US", { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(amount);
