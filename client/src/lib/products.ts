// NØRA Product Data Structure
// Design Philosophy: Premium Scandinavian Minimalism
// All prices in EUR, all images use CDN URLs

export interface ProductVariant {
  id: string;
  name: string;
  color: string;
  price: number;
  image: string;
  inStock: boolean;
  type?: string; // "classic" | "bamboo" | "travel" | "toeless"
}

export interface BundleOption {
  id: string;
  name: string;
  quantity: number;
  freeQuantity: number;
  price: number;
  savings: number;
  badge: string;
  popular: boolean;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  longDescription: string;
  price: number;
  rating: number;
  reviewCount: number;
  heroImage: string;
  images: string[];
  imageLabels: string[];
  beforeAfterImage: string;
  variants: ProductVariant[];
  bundles: BundleOption[];
  benefits: string[];
  features: string[];
  sizes: string[];
  material: string;
  compression: string;
  warranty: string;
}

export const products: Product[] = [
  {
    id: "classic-collection",
    name: "NØRA Premium Collection",
    slug: "classic-collection",
    description: "Premium-Kompressionssocken für Komfort, Unterstützung und Wohlbefinden",
    longDescription: "Unsere Premium Collection bietet die perfekte Balance zwischen Kompression und Komfort. Mit 15-20mmHg graduierter Kompression reduzieren diese Socken Schwellungen ab Tag 1 und unterstützen müde Beine den ganzen Tag über. Wählen Sie zwischen klassischen Vollsocken, nachhaltiger Bambusfaser, leichten Reisevarianten oder zehenfreien Designs für offene Schuhe.",
    price: 49.99,
    rating: 4.8,
    reviewCount: 34800,
    heroImage: "https://d2xsxph8kpxj0f.cloudfront.net/310519663650326170/JLDXzykL54wWqkXXA3f47r/nora-classic-hero-aTZGbnHkqPEmtqUaazY7oV.webp",
    images: [
      "https://d2xsxph8kpxj0f.cloudfront.net/310519663650326170/JLDXzykL54wWqkXXA3f47r/nora-classic-hero-aTZGbnHkqPEmtqUaazY7oV.webp",
      "https://d2xsxph8kpxj0f.cloudfront.net/310519663650326170/JLDXzykL54wWqkXXA3f47r/nora-product-flat-lay-all-Xd8atYvqCxqcidwWY8GSgR.webp",
      "https://d2xsxph8kpxj0f.cloudfront.net/310519663650326170/JLDXzykL54wWqkXXA3f47r/nora-product-detail-close-3yNwWXyLaLjHcSktDncET7.webp",
      "https://d2xsxph8kpxj0f.cloudfront.net/310519663650326170/JLDXzykL54wWqkXXA3f47r/nora-product-lifestyle-office-2FTVGqveuvpSkvqhqiBdLj.webp",
      "https://d2xsxph8kpxj0f.cloudfront.net/310519663650326170/JLDXzykL54wWqkXXA3f47r/nora-product-travel-suitcase-cyZUkcjePy6yteAY5D9Pz6.webp",
      "https://d2xsxph8kpxj0f.cloudfront.net/310519663650326170/JLDXzykL54wWqkXXA3f47r/nora-product-size-comparison-8b4FXrjxS2SsjXk39xAuwk.webp",
      "https://d2xsxph8kpxj0f.cloudfront.net/310519663650326170/JLDXzykL54wWqkXXA3f47r/nora-product-materials-nnt6Fc6gCejUtun4qfV5cq.webp",
    ],
    imageLabels: ["Lifestyle", "Produktübersicht", "Detailaufnahme", "Büro", "Reisen", "Größenvergleich", "Materialien"],
    beforeAfterImage: "https://d2xsxph8kpxj0f.cloudfront.net/310519663650326170/JLDXzykL54wWqkXXA3f47r/nora-before-after-legs-5n5pEUi9EnyFYHPaqb9ZkF.webp",
    variants: [
      // Classic Collection - Standard Full Socks
      { id: "classic-pink", name: "Classic - Soft Pink", color: "#E6A0B4", price: 49.99, image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663650326170/JLDXzykL54wWqkXXA3f47r/nora-product-flat-lay-all-Xd8atYvqCxqcidwWY8GSgR.webp", inStock: true, type: "classic" },
      { id: "classic-nude", name: "Classic - Nude", color: "#D4C5B9", price: 49.99, image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663650326170/JLDXzykL54wWqkXXA3f47r/nora-product-flat-lay-all-Xd8atYvqCxqcidwWY8GSgR.webp", inStock: true, type: "classic" },
      { id: "classic-black", name: "Classic - Black", color: "#1A1A1A", price: 49.99, image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663650326170/JLDXzykL54wWqkXXA3f47r/nora-product-flat-lay-all-Xd8atYvqCxqcidwWY8GSgR.webp", inStock: true, type: "classic" },
      { id: "classic-burgundy", name: "Classic - Burgundy", color: "#6B3E3E", price: 49.99, image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663650326170/JLDXzykL54wWqkXXA3f47r/nora-product-flat-lay-all-Xd8atYvqCxqcidwWY8GSgR.webp", inStock: true, type: "classic" },
      
      // Bamboo Collection - Sustainable Eco-Friendly
      { id: "bamboo-pink", name: "Bamboo Eco - Soft Pink", color: "#E6A0B4", price: 59.99, image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663650326170/JLDXzykL54wWqkXXA3f47r/nora-bamboo-travel-khWw7x6AxVAKPMfkueZCHD.webp", inStock: true, type: "bamboo" },
      { id: "bamboo-nude", name: "Bamboo Eco - Nude", color: "#D4C5B9", price: 59.99, image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663650326170/JLDXzykL54wWqkXXA3f47r/nora-bamboo-travel-khWw7x6AxVAKPMfkueZCHD.webp", inStock: true, type: "bamboo" },
      
      // Travel Collection - Lightweight for Journeys
      { id: "travel-pink", name: "Travel Light - Soft Pink", color: "#E6A0B4", price: 54.99, image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663650326170/JLDXzykL54wWqkXXA3f47r/nora-toeless-office-AxxgGNfrimBdrg5h5cY6Rj.webp", inStock: true, type: "travel" },
      { id: "travel-black", name: "Travel Light - Black", color: "#1A1A1A", price: 54.99, image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663650326170/JLDXzykL54wWqkXXA3f47r/nora-toeless-office-AxxgGNfrimBdrg5h5cY6Rj.webp", inStock: true, type: "travel" },
      
      // Toeless Collection - Open Shoe Design
      { id: "toeless-pink", name: "Toeless - Soft Pink", color: "#E6A0B4", price: 44.99, image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663650326170/JLDXzykL54wWqkXXA3f47r/nora-toeless-office-AxxgGNfrimBdrg5h5cY6Rj.webp", inStock: true, type: "toeless" },
      { id: "toeless-nude", name: "Toeless - Nude", color: "#D4C5B9", price: 44.99, image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663650326170/JLDXzykL54wWqkXXA3f47r/nora-toeless-office-AxxgGNfrimBdrg5h5cY6Rj.webp", inStock: true, type: "toeless" },
    ],
    bundles: [
      { id: "bundle-2-1", name: "Buy 2, Get 1 Free", quantity: 3, freeQuantity: 1, price: 99.99, savings: 49.99, badge: "Beliebt", popular: false },
      { id: "bundle-3-2", name: "Buy 3, Get 2 Free", quantity: 5, freeQuantity: 2, price: 149.99, savings: 99.99, badge: "Bestseller", popular: true },
      { id: "bundle-5-3", name: "Buy 5, Get 3 Free", quantity: 8, freeQuantity: 3, price: 249.99, savings: 149.99, badge: "Beste Wahl", popular: false },
    ],
    benefits: [
      "Reduziert Schwellungen ab Tag 1",
      "Verbessert Durchblutung",
      "Ganztägiger Komfort",
      "Unterstützt müde Beine",
      "Natürlich antibakteriell (Bamboo)",
      "Perfekt für Reisen (Travel)",
      "Ideal für offene Schuhe (Toeless)",
    ],
    features: [
      "15-20mmHg graduierte Kompression",
      "Feuchtigkeitsableitend",
      "Langlebig und strapazierfähig",
      "Einfach anzuziehen",
      "Maschinenwaschbar",
      "Bambusfaser-Option für Nachhaltigkeit",
      "Leichte Reisevariante verfügbar",
      "Zehenfreies Design für Sandalen",
    ],
    sizes: ["XS (Schuhgröße 35-37)", "S (Schuhgröße 38-40)", "M (Schuhgröße 41-43)", "L (Schuhgröße 44-46)", "XL (Schuhgröße 47-49)"],
    material: "75% Nylon, 25% Spandex | 60% Bambusfaser, 25% Nylon, 15% Spandex (Bamboo) | 80% Nylon, 20% Spandex (Travel)",
    compression: "15-20 mmHg (Classic & Toeless) | 12-15 mmHg (Travel)",
    warranty: "60-Tage Geld-zurück-Garantie",
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getAllProducts(): Product[] {
  return products;
}
