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
    name: "Classic Collection",
    slug: "classic-collection",
    description: "Premium-Kompressionssocken für Komfort und Unterstützung",
    longDescription: "Unsere Classic Collection bietet die perfekte Balance zwischen Kompression und Komfort. Mit 15-20mmHg graduierter Kompression reduzieren diese Socken Schwellungen ab Tag 1 und unterstützen müde Beine den ganzen Tag über.",
    price: 49.99,
    rating: 4.8,
    reviewCount: 16000,
    heroImage: "https://d2xsxph8kpxj0f.cloudfront.net/310519663650326170/JLDXzykL54wWqkXXA3f47r/nora-classic-hero-aTZGbnHkqPEmtqUaazY7oV.webp",
    images: [
      "https://d2xsxph8kpxj0f.cloudfront.net/310519663650326170/JLDXzykL54wWqkXXA3f47r/nora-classic-hero-aTZGbnHkqPEmtqUaazY7oV.webp",
      "https://d2xsxph8kpxj0f.cloudfront.net/310519663650326170/JLDXzykL54wWqkXXA3f47r/nora-product-flat-lay-all-Xd8atYvqCxqcidwWY8GSgR.webp",
      "https://d2xsxph8kpxj0f.cloudfront.net/310519663650326170/JLDXzykL54wWqkXXA3f47r/nora-before-after-legs-5n5pEUi9EnyFYHPaqb9ZkF.webp",
    ],
    variants: [
      { id: "classic-pink", name: "Soft Pink", color: "#E6A0B4", price: 49.99, image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663650326170/JLDXzykL54wWqkXXA3f47r/nora-product-flat-lay-all-Xd8atYvqCxqcidwWY8GSgR.webp", inStock: true },
      { id: "classic-nude", name: "Nude", color: "#D4C5B9", price: 49.99, image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663650326170/JLDXzykL54wWqkXXA3f47r/nora-product-flat-lay-all-Xd8atYvqCxqcidwWY8GSgR.webp", inStock: true },
      { id: "classic-black", name: "Black", color: "#1A1A1A", price: 49.99, image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663650326170/JLDXzykL54wWqkXXA3f47r/nora-product-flat-lay-all-Xd8atYvqCxqcidwWY8GSgR.webp", inStock: true },
      { id: "classic-burgundy", name: "Burgundy", color: "#6B3E3E", price: 49.99, image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663650326170/JLDXzykL54wWqkXXA3f47r/nora-product-flat-lay-all-Xd8atYvqCxqcidwWY8GSgR.webp", inStock: true },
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
    ],
    features: [
      "15-20mmHg graduierte Kompression",
      "Feuchtigkeitsableitend",
      "Langlebig und strapazierfähig",
      "Einfach anzuziehen",
      "Maschinenwaschbar",
    ],
    sizes: ["XS (Schuhgröße 35-37)", "S (Schuhgröße 38-40)", "M (Schuhgröße 41-43)", "L (Schuhgröße 44-46)", "XL (Schuhgröße 47-49)"],
    material: "75% Nylon, 25% Spandex",
    compression: "15-20 mmHg",
    warranty: "60-Tage Geld-zurück-Garantie",
  },
  {
    id: "bamboo-collection",
    name: "Bamboo Collection",
    slug: "bamboo-collection",
    description: "Nachhaltige Kompressionssocken aus Bambusfaser",
    longDescription: "Unsere Bamboo Collection verbindet Premium-Kompression mit Nachhaltigkeit. Bambusfiber ist natürlich antibakteriell, hypoallergen und bietet außergewöhnliche Weichheit.",
    price: 59.99,
    rating: 4.9,
    reviewCount: 8500,
    heroImage: "https://d2xsxph8kpxj0f.cloudfront.net/310519663650326170/JLDXzykL54wWqkXXA3f47r/nora-bamboo-travel-khWw7x6AxVAKPMfkueZCHD.webp",
    images: [
      "https://d2xsxph8kpxj0f.cloudfront.net/310519663650326170/JLDXzykL54wWqkXXA3f47r/nora-bamboo-travel-khWw7x6AxVAKPMfkueZCHD.webp",
      "https://d2xsxph8kpxj0f.cloudfront.net/310519663650326170/JLDXzykL54wWqkXXA3f47r/nora-product-flat-lay-all-Xd8atYvqCxqcidwWY8GSgR.webp",
    ],
    variants: [
      { id: "bamboo-pink", name: "Soft Pink", color: "#E6A0B4", price: 59.99, image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663650326170/JLDXzykL54wWqkXXA3f47r/nora-product-flat-lay-all-Xd8atYvqCxqcidwWY8GSgR.webp", inStock: true },
      { id: "bamboo-nude", name: "Nude", color: "#D4C5B9", price: 59.99, image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663650326170/JLDXzykL54wWqkXXA3f47r/nora-product-flat-lay-all-Xd8atYvqCxqcidwWY8GSgR.webp", inStock: true },
    ],
    bundles: [
      { id: "bundle-2-1-bamboo", name: "Buy 2, Get 1 Free", quantity: 3, freeQuantity: 1, price: 119.99, savings: 59.99, badge: "Beliebt", popular: false },
      { id: "bundle-3-2-bamboo", name: "Buy 3, Get 2 Free", quantity: 5, freeQuantity: 2, price: 179.99, savings: 119.99, badge: "Bestseller", popular: true },
      { id: "bundle-5-3-bamboo", name: "Buy 5, Get 3 Free", quantity: 8, freeQuantity: 3, price: 299.99, savings: 179.99, badge: "Beste Wahl", popular: false },
    ],
    benefits: [
      "Natürlich antibakteriell",
      "Hypoallergen",
      "Außergewöhnlich weich",
      "Umweltfreundlich",
    ],
    features: [
      "Bambusfaser-Mischung",
      "15-20mmHg Kompression",
      "Thermoregulierend",
      "Atmungsaktiv",
      "Nachhaltig produziert",
    ],
    sizes: ["XS (Schuhgröße 35-37)", "S (Schuhgröße 38-40)", "M (Schuhgröße 41-43)", "L (Schuhgröße 44-46)"],
    material: "60% Bambusfaser, 25% Nylon, 15% Spandex",
    compression: "15-20 mmHg",
    warranty: "60-Tage Geld-zurück-Garantie",
  },
  {
    id: "travel-collection",
    name: "Travel Collection",
    slug: "travel-collection",
    description: "Leichte Kompressionssocken für unterwegs",
    longDescription: "Die Travel Collection ist speziell für Reisende entwickelt. Mit leichter Kompression und ultraweichem Material sind diese Socken perfekt für lange Flüge und Reisen.",
    price: 54.99,
    rating: 4.7,
    reviewCount: 6200,
    heroImage: "https://d2xsxph8kpxj0f.cloudfront.net/310519663650326170/JLDXzykL54wWqkXXA3f47r/nora-toeless-office-AxxgGNfrimBdrg5h5cY6Rj.webp",
    images: [
      "https://d2xsxph8kpxj0f.cloudfront.net/310519663650326170/JLDXzykL54wWqkXXA3f47r/nora-toeless-office-AxxgGNfrimBdrg5h5cY6Rj.webp",
      "https://d2xsxph8kpxj0f.cloudfront.net/310519663650326170/JLDXzykL54wWqkXXA3f47r/nora-product-flat-lay-all-Xd8atYvqCxqcidwWY8GSgR.webp",
    ],
    variants: [
      { id: "travel-pink", name: "Soft Pink", color: "#E6A0B4", price: 54.99, image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663650326170/JLDXzykL54wWqkXXA3f47r/nora-product-flat-lay-all-Xd8atYvqCxqcidwWY8GSgR.webp", inStock: true },
      { id: "travel-black", name: "Black", color: "#1A1A1A", price: 54.99, image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663650326170/JLDXzykL54wWqkXXA3f47r/nora-product-flat-lay-all-Xd8atYvqCxqcidwWY8GSgR.webp", inStock: true },
    ],
    bundles: [
      { id: "bundle-2-1-travel", name: "Buy 2, Get 1 Free", quantity: 3, freeQuantity: 1, price: 109.99, savings: 54.99, badge: "Beliebt", popular: false },
      { id: "bundle-3-2-travel", name: "Buy 3, Get 2 Free", quantity: 5, freeQuantity: 2, price: 164.99, savings: 109.99, badge: "Bestseller", popular: true },
    ],
    benefits: [
      "Leichte Kompression",
      "Perfekt für Reisen",
      "Ultraweich",
      "Ideal für lange Flüge",
    ],
    features: [
      "12-15mmHg Kompression",
      "Leichtgewicht",
      "Kompakt verpackbar",
      "Schnelltrocknend",
    ],
    sizes: ["S (Schuhgröße 38-40)", "M (Schuhgröße 41-43)", "L (Schuhgröße 44-46)"],
    material: "80% Nylon, 20% Spandex",
    compression: "12-15 mmHg",
    warranty: "60-Tage Geld-zurück-Garantie",
  },
  {
    id: "toeless-collection",
    name: "Toeless Collection",
    slug: "toeless-collection",
    description: "Kompressionssocken ohne Zehenteil",
    longDescription: "Die Toeless Collection bietet volle Kompression ohne Zehenteil — perfekt für offene Schuhe und wärmere Tage. Mit allen Premium-Features der Classic Collection.",
    price: 44.99,
    rating: 4.6,
    reviewCount: 4100,
    heroImage: "https://d2xsxph8kpxj0f.cloudfront.net/310519663650326170/JLDXzykL54wWqkXXA3f47r/nora-toeless-office-AxxgGNfrimBdrg5h5cY6Rj.webp",
    images: [
      "https://d2xsxph8kpxj0f.cloudfront.net/310519663650326170/JLDXzykL54wWqkXXA3f47r/nora-toeless-office-AxxgGNfrimBdrg5h5cY6Rj.webp",
      "https://d2xsxph8kpxj0f.cloudfront.net/310519663650326170/JLDXzykL54wWqkXXA3f47r/nora-product-flat-lay-all-Xd8atYvqCxqcidwWY8GSgR.webp",
    ],
    variants: [
      { id: "toeless-pink", name: "Soft Pink", color: "#E6A0B4", price: 44.99, image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663650326170/JLDXzykL54wWqkXXA3f47r/nora-product-flat-lay-all-Xd8atYvqCxqcidwWY8GSgR.webp", inStock: true },
      { id: "toeless-nude", name: "Nude", color: "#D4C5B9", price: 44.99, image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663650326170/JLDXzykL54wWqkXXA3f47r/nora-product-flat-lay-all-Xd8atYvqCxqcidwWY8GSgR.webp", inStock: true },
    ],
    bundles: [
      { id: "bundle-2-1-toeless", name: "Buy 2, Get 1 Free", quantity: 3, freeQuantity: 1, price: 89.99, savings: 44.99, badge: "Beliebt", popular: false },
      { id: "bundle-3-2-toeless", name: "Buy 3, Get 2 Free", quantity: 5, freeQuantity: 2, price: 134.99, savings: 89.99, badge: "Bestseller", popular: true },
    ],
    benefits: [
      "Perfekt für offene Schuhe",
      "Ideal für Sommer",
      "Volle Kompression",
      "Minimalistisches Design",
    ],
    features: [
      "15-20mmHg Kompression",
      "Kein Zehenteil",
      "Leicht und atmungsaktiv",
      "Elegant unter Sandalen",
    ],
    sizes: ["S (Schuhgröße 38-40)", "M (Schuhgröße 41-43)", "L (Schuhgröße 44-46)", "XL (Schuhgröße 47-49)"],
    material: "75% Nylon, 25% Spandex",
    compression: "15-20 mmHg",
    warranty: "60-Tage Geld-zurück-Garantie",
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getAllProducts(): Product[] {
  return products;
}
