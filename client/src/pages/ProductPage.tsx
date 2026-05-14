import { useState } from "react";
import { useParams } from "wouter";
import { Button } from "@/components/ui/button";
import { Heart, ShoppingCart, Check, X, ChevronLeft, ChevronRight } from "lucide-react";
import { getProductBySlug } from "@/lib/products";
import NotFound from "./NotFound";
import { useCart } from "@/hooks/useCart";
import { toast } from "sonner";
import { CartDrawer } from "@/components/CartDrawer";

/**
 * NØRA Product Page
 * Design: Premium Scandinavian Minimalism
 * Features: Bundle System, Variant Selection, Sticky CTA, Social Proof, Image Gallery, Before/After Section
 */

export default function ProductPage() {
  const { slug } = useParams<{ slug: string }>();
  const product = getProductBySlug(slug || "");

  const [selectedVariant, setSelectedVariant] = useState(product?.variants[0]);
  const [selectedBundle, setSelectedBundle] = useState(product?.bundles[1]); // Default to most popular
  const [selectedSize, setSelectedSize] = useState(product?.sizes[0]);
  const [quantity, setQuantity] = useState(1);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [lightboxImageIndex, setLightboxImageIndex] = useState(0);
  const { addToCart } = useCart();

  if (!product) {
    return <NotFound />;
  }

  const currentPrice = selectedVariant?.price || product.price;
  const bundlePrice = selectedBundle?.price || currentPrice;
  const totalPrice = bundlePrice * quantity;

  const handlePrevImage = () => {
    setSelectedImageIndex((prev) => (prev - 1 + product.images.length) % product.images.length);
  };

  const handleNextImage = () => {
    setSelectedImageIndex((prev) => (prev + 1) % product.images.length);
  };

  const handleLightboxPrev = () => {
    setLightboxImageIndex((prev) => (prev - 1 + product.images.length) % product.images.length);
  };

  const handleLightboxNext = () => {
    setLightboxImageIndex((prev) => (prev + 1) % product.images.length);
  };

  const openLightbox = (index: number) => {
    setLightboxImageIndex(index);
    setIsLightboxOpen(true);
  };

  const closeLightbox = () => {
    setIsLightboxOpen(false);
  };

  const handleAddToCart = () => {
    if (!selectedVariant || !selectedSize) {
      toast.error("Bitte wählen Sie eine Farbe und Größe aus.");
      return;
    }

    // Calculate total pairs (bundle quantity * quantity)
    const totalPairs = (selectedBundle?.quantity || 1) * quantity;

    addToCart(
      {
        id: product.id,
        name: `${product.name} - ${selectedBundle?.quantity || 1} Paar${(selectedBundle?.quantity || 1) > 1 ? 'e' : ''}`,
        price: bundlePrice,
        variant: `${selectedBundle?.quantity || 1} Paare`,
        color: selectedVariant.name,
        image: product.images[0],
      },
      quantity
    );

    toast.success(`${totalPairs} Paar ${selectedVariant.name} wurde hinzugefügt!`);

    // Reset quantity
    setQuantity(1);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="sticky top-0 z-40 bg-white border-b border-border">
        <div className="container flex items-center justify-between h-16">
          <a href="/" className="text-xl font-bold text-primary">
            Ø NØRA
          </a>
          <div className="flex items-center gap-4">
            <button className="p-2 hover:bg-secondary rounded-lg transition">
              <Heart className="w-5 h-5" />
            </button>
            <CartDrawer />
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="container py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
          {/* Product Gallery */}
          <div className="space-y-4">
            {/* Main Image with Navigation */}
            <div className="relative aspect-square bg-secondary rounded-lg overflow-hidden group cursor-pointer" onClick={() => openLightbox(selectedImageIndex)}>
              <img
                src={product.images[selectedImageIndex] || product.heroImage}
                alt={product.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />

              
              {/* Navigation Arrows */}
              {product.images.length > 1 && (
                <>
                  <button
                    onClick={handlePrevImage}
                    className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-3 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-10"
                    aria-label="Vorheriges Bild"
                  >
                    <ChevronLeft className="w-6 h-6" />
                  </button>
                  <button
                    onClick={handleNextImage}
                    className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-3 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-10"
                    aria-label="Nächstes Bild"
                  >
                    <ChevronRight className="w-6 h-6" />
                  </button>
                </>
              )}
              
              {/* Image Counter */}
              {product.images.length > 1 && (
                <div className="absolute bottom-4 right-4 bg-black/50 text-white px-3 py-1 rounded-full text-sm font-medium">
                  {selectedImageIndex + 1} / {product.images.length}
                </div>
              )}
            </div>

            {/* Image Label */}
            {product.imageLabels && product.imageLabels[selectedImageIndex] && (
              <p className="text-center text-sm font-semibold text-primary">
                {product.imageLabels[selectedImageIndex]}
              </p>
            )}

            {/* Thumbnail Gallery */}
            {product.images.length > 1 && (
              <div className="grid grid-cols-4 gap-2">
                {product.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImageIndex(idx)}
                    className={`aspect-square bg-secondary rounded-lg overflow-hidden transition-all ${
                      selectedImageIndex === idx
                        ? "ring-2 ring-primary scale-95"
                        : "hover:ring-2 ring-primary/50 opacity-70 hover:opacity-100"
                    }`}
                    aria-label={`Bild ${idx + 1} anzeigen`}
                  >
                    <img src={img} alt={`${product.name} ${idx + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Info & Purchase */}
          <div className="space-y-8">
            {/* Header */}
            <div>
              <h1 className="text-4xl font-bold text-foreground mb-2">{product.name}</h1>
              <div className="flex items-center gap-2 mb-4">
                <div className="flex text-yellow-400">
                  {[...Array(5)].map((_, i) => (
                    <span key={i}>★</span>
                  ))}
                </div>
                <span className="text-sm font-medium">
                  {product.rating}/5 • {product.reviewCount.toLocaleString()} Bewertungen
                </span>
              </div>
              <p className="text-muted-foreground">{product.description}</p>
            </div>

            {/* Variant Selection */}
            <div>
              <label className="block text-sm font-semibold mb-3">Farbe</label>
              <div className="grid grid-cols-2 gap-2">
                {product.variants.map((variant) => (
                  <button
                    key={variant.id}
                    onClick={() => setSelectedVariant(variant)}
                    className={`p-3 rounded-lg border-2 transition ${
                      selectedVariant?.id === variant.id
                        ? "border-primary bg-primary/5"
                        : "border-border hover:border-primary"
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <div
                        className="w-4 h-4 rounded-full border border-border"
                        style={{ backgroundColor: variant.color }}
                      />
                      <span className="text-sm font-medium">{variant.name}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Size Selection */}
            <div>
              <label className="block text-sm font-semibold mb-3">Größe</label>
              <select
                value={selectedSize || ""}
                onChange={(e) => setSelectedSize(e.target.value)}
                className="w-full p-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              >
                {product.sizes.map((size) => (
                  <option key={size} value={size}>
                    {size}
                  </option>
                ))}
              </select>
            </div>

            {/* Bundle Selection */}
            <div>
              <label className="block text-sm font-semibold mb-3">Wähle dein Bundle</label>
              <div className="space-y-3">
                {product.bundles.map((bundle) => (
                  <button
                    key={bundle.id}
                    onClick={() => setSelectedBundle(bundle)}
                    className={`w-full p-4 rounded-lg border-2 transition text-left ${
                      selectedBundle?.id === bundle.id
                        ? "border-primary bg-primary/5"
                        : "border-border hover:border-primary"
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-semibold">{bundle.name}</span>
                          {bundle.popular && (
                            <span className="px-2 py-1 bg-primary text-white text-xs font-bold rounded">
                              {bundle.badge}
                            </span>
                          )}
                        </div>
                        <p className="text-sm text-muted-foreground">
                          {bundle.quantity} Paare • {bundle.freeQuantity} kostenlos
                        </p>
                      </div>
                      <div className="text-right">
                        <div className="text-lg font-bold text-primary">€{bundle.price.toFixed(2)}</div>
                        <div className="text-xs text-green-600 font-semibold">
                          Sparen: €{bundle.savings.toFixed(2)}
                        </div>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Price & CTA */}
            <div className="border-t pt-6 space-y-4">
              <div className="flex items-baseline justify-between">
                <span className="text-muted-foreground">Preis pro Bundle:</span>
                <div className="text-right">
                  <div className="text-3xl font-bold text-primary">€{bundlePrice.toFixed(2)}</div>
                  <div className="text-sm text-muted-foreground line-through">
                    €{(currentPrice * (selectedBundle?.quantity || 1)).toFixed(2)}
                  </div>
                </div>
              </div>

              <div className="flex gap-3">
                <Button
                  onClick={() => setIsWishlisted(!isWishlisted)}
                  variant="outline"
                  className="w-12 h-12 p-0"
                >
                  <Heart className={`w-5 h-5 ${isWishlisted ? "fill-current text-primary" : ""}`} />
                </Button>
                <Button
                  onClick={handleAddToCart}
                  className="flex-1 h-12 bg-primary hover:bg-primary/90 text-white font-semibold"
                >
                  <ShoppingCart className="w-5 h-5 mr-2" />
                  Zum Warenkorb
                </Button>
              </div>

              {/* Trust Badges */}
              <div className="grid grid-cols-3 gap-3 pt-4 border-t">
                <div className="text-center text-sm">
                  <div className="text-2xl mb-1">🛡️</div>
                  <div className="font-semibold text-xs">60-Tage Garantie</div>
                </div>
                <div className="text-center text-sm">
                  <div className="text-2xl mb-1">📞</div>
                  <div className="font-semibold text-xs">24/7 Support</div>
                </div>
                <div className="text-center text-sm">
                  <div className="text-2xl mb-1">🚚</div>
                  <div className="font-semibold text-xs">Kostenlos ab €50</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Benefits Section */}
        <section className="py-16 border-t">
          <h2 className="text-3xl font-bold mb-8">Warum {product.name}?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {product.benefits.map((benefit, idx) => (
              <div key={idx} className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-10 w-10 rounded-lg bg-primary/10">
                    <Check className="w-6 h-6 text-primary" />
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold mb-1">{benefit}</h3>
                  <p className="text-sm text-muted-foreground">
                    Speziell entwickelt für maximale Effektivität und Tragekomfort.
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Before/After Transformation Section */}
        {product.beforeAfterImage && (
          <section className="py-16 border-t">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              <div>
                <h2 className="text-3xl font-bold mb-4">Sichtbare Ergebnisse ab Tag 1</h2>
                <p className="text-lg text-muted-foreground mb-6">
                  Tausende von Frauen berichten von sofortigen Verbesserungen nach dem ersten Tragen.
                </p>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <Check className="w-6 h-6 text-primary flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold">Reduzierte Schwellungen</p>
                      <p className="text-sm text-muted-foreground">Innerhalb der ersten 24 Stunden spürbar</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="w-6 h-6 text-primary flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold">Leichtere Beine</p>
                      <p className="text-sm text-muted-foreground">Weniger Müdigkeit und Schwere</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="w-6 h-6 text-primary flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold">Bessere Durchblutung</p>
                      <p className="text-sm text-muted-foreground">Verbesserte Zirkulation den ganzen Tag</p>
                    </div>
                  </li>
                </ul>
              </div>
              <div className="rounded-lg overflow-hidden shadow-lg">
                <img
                  src={product.beforeAfterImage}
                  alt="Before/After Transformation"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </section>
        )}

        {/* Comparison Table */}
        <section className="py-16 border-t">
          <h2 className="text-3xl font-bold mb-8">Vergleich: NØRA vs. Normale Socken</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3 px-4 font-semibold">Feature</th>
                  <th className="text-center py-3 px-4 font-semibold">NØRA</th>
                  <th className="text-center py-3 px-4 font-semibold">Normale Socken</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { feature: "Graduierte Kompression", nora: true, normal: false },
                  { feature: "Reduziert Schwellungen", nora: true, normal: false },
                  { feature: "Verbessert Durchblutung", nora: true, normal: false },
                  { feature: "Ganztägiger Komfort", nora: true, normal: false },
                  { feature: "Feuchtigkeitsableitend", nora: true, normal: true },
                  { feature: "Langlebig", nora: true, normal: false },
                ].map((row, idx) => (
                  <tr key={idx} className="border-b hover:bg-secondary/50 transition">
                    <td className="py-3 px-4">{row.feature}</td>
                    <td className="py-3 px-4 text-center">
                      {row.nora ? <Check className="w-5 h-5 text-green-600 mx-auto" /> : <X className="w-5 h-5 text-red-600 mx-auto" />}
                    </td>
                    <td className="py-3 px-4 text-center">
                      {row.normal ? <Check className="w-5 h-5 text-green-600 mx-auto" /> : <X className="w-5 h-5 text-red-600 mx-auto" />}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-16 border-t">
          <h2 className="text-3xl font-bold mb-8">Häufig gestellte Fragen</h2>
          <div className="space-y-4">
            {[
              {
                question: "Welche Größe sollte ich wählen?",
                answer: "Bitte wählen Sie Ihre Schuhgröße aus der Liste. Unsere Socken sind für verschiedene Schuhgrößen optimiert.",
              },
              {
                question: "Wie oft sollte ich die Socken tragen?",
                answer: "Für beste Ergebnisse empfehlen wir, die Socken täglich zu tragen, besonders wenn Sie lange stehen oder sitzen.",
              },
              {
                question: "Sind die Socken maschinenwaschbar?",
                answer: "Ja! Waschen bei 30°C in kaltem Wasser. Nicht bleichen. An der Luft trocknen.",
              },
              {
                question: "Wie lange halten die Socken?",
                answer: "Mit richtiger Pflege halten unsere Socken 6-12 Monate. Wir bieten eine 60-Tage Geld-zurück-Garantie.",
              },
            ].map((faq, idx) => (
              <details key={idx} className="group border border-border rounded-lg p-4 cursor-pointer hover:bg-secondary/50 transition">
                <summary className="font-semibold flex items-center justify-between">
                  {faq.question}
                  <span className="text-primary group-open:rotate-180 transition-transform">▼</span>
                </summary>
                <p className="text-muted-foreground mt-3">{faq.answer}</p>
              </details>
            ))}
          </div>
        </section>

        {/* Reviews Section */}
        <section className="py-16 border-t">
          <h2 className="text-3xl font-bold mb-8">Was unsere Kundinnen sagen</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: "Maria S.",
                age: "52 Jahre",
                text: "Nach nur 3 Tagen spürte ich eine deutliche Verbesserung. Meine Beine fühlen sich leichter an!",
                rating: 5,
              },
              {
                name: "Petra K.",
                age: "48 Jahre",
                text: "Die beste Investition für meine Gesundheit. Ich trage sie jeden Tag und kann nicht mehr ohne sie leben.",
                rating: 5,
              },
              {
                name: "Silke M.",
                age: "61 Jahre",
                text: "Endlich ein Produkt, das wirklich hilft. Die Qualität ist hervorragend und der Tragekomfort unschlagbar.",
                rating: 5,
              },
            ].map((review, idx) => (
              <div key={idx} className="bg-secondary/50 p-6 rounded-lg">
                <div className="flex gap-1 mb-4">
                  {[...Array(review.rating)].map((_, i) => (
                    <span key={i} className="text-yellow-400">★</span>
                  ))}
                </div>
                <p className="text-foreground mb-4 italic">"{review.text}"</p>
                <p className="font-semibold text-foreground">{review.name}</p>
                <p className="text-sm text-muted-foreground">{review.age}</p>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Lightbox Modal */}
      {isLightboxOpen && (
        <div className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center" onClick={closeLightbox}>
          <div className="relative w-full h-full flex items-center justify-center" onClick={(e) => e.stopPropagation()}>
            {/* Close Button */}
            <button
              onClick={closeLightbox}
              className="absolute top-4 right-4 z-10 bg-white/20 hover:bg-white/30 text-white p-3 rounded-full transition"
              aria-label="Schließen"
            >
              <X className="w-8 h-8" />
            </button>

            {/* Main Image */}
            <div className="relative w-full h-full max-w-4xl max-h-screen flex items-center justify-center p-4">
              <img
                src={product.images[lightboxImageIndex]}
                alt={`${product.name} ${lightboxImageIndex + 1}`}
                className="max-w-full max-h-full object-contain"
              />

              {/* Navigation Arrows */}
              {product.images.length > 1 && (
                <>
                  <button
                    onClick={handleLightboxPrev}
                    className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/30 text-white p-4 rounded-full transition z-10"
                    aria-label="Vorheriges Bild"
                  >
                    <ChevronLeft className="w-8 h-8" />
                  </button>
                  <button
                    onClick={handleLightboxNext}
                    className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/30 text-white p-4 rounded-full transition z-10"
                    aria-label="Nächstes Bild"
                  >
                    <ChevronRight className="w-8 h-8" />
                  </button>
                </>
              )}

              {/* Image Counter */}
              {product.images.length > 1 && (
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-white/20 text-white px-4 py-2 rounded-full text-sm font-medium">
                  {lightboxImageIndex + 1} / {product.images.length}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
