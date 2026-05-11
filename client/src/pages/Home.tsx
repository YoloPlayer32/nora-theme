import { Button } from "@/components/ui/button";
import { Star, Heart, Truck, Shield, Users } from "lucide-react";
import { Link } from "wouter";

/**
 * NØRA Homepage
 * Design Philosophy: Scandinavian Minimalism + Soft Luxury
 * - Generous whitespace and breathing room
 * - Soft pink accents with cream and white backgrounds
 * - Playfair Display for elegant headlines
 * - Emotional storytelling through lifestyle imagery
 */

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100">
        <div className="container flex items-center justify-between h-20">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-pink-300 to-pink-400 flex items-center justify-center">
              <span className="text-white font-bold text-lg">Ø</span>
            </div>
            <span className="text-2xl font-bold" style={{ fontFamily: "'Playfair Display', serif" }}>
              NØRA
            </span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#products" className="text-gray-700 hover:text-pink-500 transition">
              Produkte
            </a>
            <a href="#benefits" className="text-gray-700 hover:text-pink-500 transition">
              Vorteile
            </a>
            <a href="#reviews" className="text-gray-700 hover:text-pink-500 transition">
              Bewertungen
            </a>
          </div>
          <Button className="bg-gradient-to-r from-pink-400 to-pink-500 hover:from-pink-500 hover:to-pink-600 text-white">
            Warenkorb
          </Button>
        </div>
      </nav>

      {/* Announcement Bar */}
      <div className="bg-gradient-to-r from-pink-100 to-pink-50 py-3 text-center">
        <p className="text-sm text-gray-700">
          🎉 <strong>Muttertag-Aktion:</strong> Kaufe 2 Paar, erhalte 1 Paar KOSTENLOS
        </p>
      </div>

      {/* Hero Section */}
      <section className="nora-section-light overflow-hidden">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Hero Image */}
            <div className="order-2 lg:order-1">
              <img
                src="https://d2xsxph8kpxj0f.cloudfront.net/310519663650326170/JLDXzykL54wWqkXXA3f47r/nora-hero-woman-F3r2KhHuJtw6viDJZQr9Bv.webp"
                alt="Frau mit NØRA Kompressionssocken"
                className="w-full rounded-2xl shadow-2xl"
              />
            </div>

            {/* Hero Content */}
            <div className="order-1 lg:order-2 space-y-8">
              <div className="space-y-4">
                <h1 className="text-5xl md:text-6xl leading-tight" style={{ fontFamily: "'Playfair Display', serif" }}>
                  Leichte Beine.
                  <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-pink-600">
                    Mehr Energie.
                  </span>
                  <br />
                  Jeden Tag.
                </h1>
                <p className="text-xl text-gray-600 leading-relaxed">
                  Premium-Kompressionssocken für Komfort, Unterstützung und Wohlbefinden. Speziell für Frauen entwickelt.
                </p>
              </div>

              {/* Trust Elements */}
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <div className="flex gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <span className="text-sm text-gray-700">
                    <strong>4.8/5</strong> • 16.000+ Bewertungen
                  </span>
                </div>
                <p className="text-gray-600">
                  ✓ Über 240.000 Frauen vertrauen NØRA
                </p>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Button
                  size="lg"
                  className="nora-cta"
                  style={{ backgroundColor: "oklch(0.62 0.18 0)" }}
                >
                  Jetzt entdecken
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-2 border-gray-300 hover:border-pink-400 hover:bg-pink-50"
                >
                  Mehr erfahren
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section id="benefits" className="nora-section" style={{ backgroundColor: "oklch(0.98 0.001 60)" }}>
        <div className="container">
          <div className="text-center mb-16">
            <h2 style={{ fontFamily: "'Playfair Display', serif" }} className="text-4xl md:text-5xl mb-4">
              Warum NØRA?
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Entwickelt für Ihre Gesundheit und Ihren Komfort
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Heart,
                title: "Reduziert Schwellungen",
                description: "Ab Tag 1 spürbare Erleichterung bei geschwollenen Beinen",
              },
              {
                icon: Truck,
                title: "Verbessert Durchblutung",
                description: "Graduierte Kompression für optimale Blutflussstimulation",
              },
              {
                icon: Shield,
                title: "Ganztägiger Komfort",
                description: "Sanfte Kompression, die sich anfühlt wie eine Umarmung",
              },
              {
                icon: Users,
                title: "Unterstützt müde Beine",
                description: "Perfekt für lange Arbeitstage und Reisen",
              },
            ].map((benefit, idx) => (
              <div key={idx} className="bg-white p-8 rounded-xl shadow-sm hover:shadow-lg transition-shadow">
                <benefit.icon className="w-12 h-12 text-pink-500 mb-4" />
                <h3 style={{ fontFamily: "'Playfair Display', serif" }} className="text-xl font-semibold mb-2">
                  {benefit.title}
                </h3>
                <p className="text-gray-600">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Before/After Section */}
      <section className="nora-section bg-white">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <img
              src="https://d2xsxph8kpxj0f.cloudfront.net/310519663650326170/JLDXzykL54wWqkXXA3f47r/nora-before-after-relief-SE4d6UBpL3AR7DboPE2djc.webp"
              alt="Vorher-Nachher Vergleich"
              className="w-full rounded-2xl shadow-xl"
            />
            <div className="space-y-6">
              <h2 style={{ fontFamily: "'Playfair Display', serif" }} className="text-4xl md:text-5xl">
                Transformation in wenigen Tagen
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                Viele unserer Kundinnen berichten von sofortiger Erleichterung bei Schwellungen und müden Beinen. Nach nur einer Woche regelmäßiger Nutzung spüren Sie den vollen Effekt.
              </p>
              <ul className="space-y-3">
                {[
                  "Reduzierte Schwellungen ab Tag 1",
                  "Mehr Energie und Vitalität",
                  "Besserer Schlaf und Erholung",
                  "Langfristige Gesundheitsvorteile",
                ].map((item, idx) => (
                  <li key={idx} className="flex items-center gap-3">
                    <span className="w-2 h-2 rounded-full bg-pink-500"></span>
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Product Showcase */}
      <section id="products" className="nora-section" style={{ backgroundColor: "oklch(0.98 0.001 60)" }}>
        <div className="container">
          <div className="text-center mb-16">
            <h2 style={{ fontFamily: "'Playfair Display', serif" }} className="text-4xl md:text-5xl mb-4">
              Unsere Kollektionen
            </h2>
            <p className="text-xl text-gray-600">Für jeden Lebensstil und jede Aktivität</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                name: "Classic Collection",
                slug: "classic-collection",
                image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663650326170/JLDXzykL54wWqkXXA3f47r/nora-product-flat-lay-TksZTfhsbDtyHXMiVj6emz.webp",
                price: "€49,99",
                badge: "Bestseller",
              },
              {
                name: "Bamboo Collection",
                slug: "bamboo-collection",
                image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663650326170/JLDXzykL54wWqkXXA3f47r/nora-benefits-comfort-2Gu7nj4F6buQKCQDZemBJ4.webp",
                price: "€59,99",
                badge: "Premium",
              },
              {
                name: "Travel Collection",
                slug: "travel-collection",
                image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663650326170/JLDXzykL54wWqkXXA3f47r/nora-lifestyle-travel-AAjQwWY998JywNZRHCWKWe.webp",
                price: "€54,99",
                badge: "Neu",
              },
              {
                name: "Toeless Collection",
                slug: "toeless-collection",
                image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663650326170/JLDXzykL54wWqkXXA3f47r/nora-product-flat-lay-TksZTfhsbDtyHXMiVj6emz.webp",
                price: "€44,99",
                badge: "Leicht",
              },
            ].map((product, idx) => (
              <div
                key={idx}
                className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 group cursor-pointer"
              >
                <div className="relative overflow-hidden bg-gray-100 h-64">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-4 right-4 bg-pink-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                    {product.badge}
                  </div>
                </div>
                <div className="p-6">
                  <h3 style={{ fontFamily: "'Playfair Display', serif" }} className="text-lg font-semibold mb-2">
                    {product.name}
                  </h3>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-pink-600">{product.price}</span>
                    <Button size="sm" className="bg-pink-500 hover:bg-pink-600">
                      Wählen
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bundle Section */}
      <section className="nora-section bg-white">
        <div className="container">
          <div className="text-center mb-16">
            <h2 style={{ fontFamily: "'Playfair Display', serif" }} className="text-4xl md:text-5xl mb-4">
              Sparen Sie mit unseren Bundles
            </h2>
            <p className="text-xl text-gray-600">Mehr Paare = Größere Einsparungen</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Buy 2, Get 1 Free",
                savings: "€49,99 Ersparnisse",
                price: "€99,99",
                badge: "Beliebt",
              },
              {
                title: "Buy 3, Get 2 Free",
                savings: "€149,99 Ersparnisse",
                price: "€199,99",
                badge: "Bestseller",
                highlight: true,
              },
              {
                title: "Buy 5, Get 3 Free",
                savings: "€299,99 Ersparnisse",
                price: "€399,99",
                badge: "Beste Wahl",
              },
            ].map((bundle, idx) => (
              <div
                key={idx}
                className={`p-8 rounded-xl border-2 transition-all duration-300 ${
                  bundle.highlight
                    ? "border-pink-500 bg-gradient-to-br from-pink-50 to-white shadow-lg scale-105"
                    : "border-gray-200 bg-white hover:border-pink-300"
                }`}
              >
                <div className="flex items-center justify-between mb-4">
                  <h3 style={{ fontFamily: "'Playfair Display', serif" }} className="text-2xl font-semibold">
                    {bundle.title}
                  </h3>
                  <span className="bg-pink-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                    {bundle.badge}
                  </span>
                </div>
                <p className="text-gray-600 mb-4">{bundle.savings}</p>
                <p className="text-3xl font-bold text-pink-600 mb-6">{bundle.price}</p>
                <Button
                  className={`w-full ${
                    bundle.highlight
                      ? "bg-pink-600 hover:bg-pink-700 text-white"
                      : "bg-gray-200 hover:bg-gray-300 text-gray-800"
                  }`}
                >
                  Zum Warenkorb
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Social Proof Section */}
      <section id="reviews" className="nora-section" style={{ backgroundColor: "oklch(0.98 0.001 60)" }}>
        <div className="container">
          <div className="text-center mb-16">
            <h2 style={{ fontFamily: "'Playfair Display', serif" }} className="text-4xl md:text-5xl mb-4">
              Was unsere Kundinnen sagen
            </h2>
            <p className="text-xl text-gray-600">Über 240.000 zufriedene Frauen</p>
          </div>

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
              <div key={idx} className="bg-white p-8 rounded-xl shadow-sm hover:shadow-lg transition-shadow">
                <div className="flex gap-1 mb-4">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-700 mb-6 italic">"{review.text}"</p>
                <div>
                  <p className="font-semibold text-gray-900">{review.name}</p>
                  <p className="text-sm text-gray-500">{review.age}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Badges Section */}
      <section className="nora-section bg-white">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            {[
              {
                icon: "🛡️",
                title: "60-Tage Garantie",
                description: "Vollständige Rückerstattung, wenn nicht zufrieden",
              },
              {
                icon: "📞",
                title: "24/7 Support",
                description: "Unser Team antwortet innerhalb von 12 Stunden",
              },
              {
                icon: "⭐",
                title: "4.8/5 Sterne",
                description: "Basierend auf 16.000+ Bewertungen",
              },
              {
                icon: "🌍",
                title: "Versand weltweit",
                description: "Kostenlos ab €50 Bestellwert",
              },
            ].map((badge, idx) => (
              <div key={idx} className="space-y-3">
                <div className="text-4xl">{badge.icon}</div>
                <h3 style={{ fontFamily: "'Playfair Display', serif" }} className="font-semibold text-lg">
                  {badge.title}
                </h3>
                <p className="text-gray-600 text-sm">{badge.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-16">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 rounded-full bg-pink-500 flex items-center justify-center">
                  <span className="text-white font-bold">Ø</span>
                </div>
                <span className="text-xl font-bold">NØRA</span>
              </div>
              <p className="text-gray-400">Premium Kompressionssocken für Frauen</p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Produkte</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition">Classic Collection</a></li>
                <li><a href="#" className="hover:text-white transition">Bamboo Collection</a></li>
                <li><a href="#" className="hover:text-white transition">Travel Collection</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Hilfe</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition">Kontakt</a></li>
                <li><a href="#" className="hover:text-white transition">Versand</a></li>
                <li><a href="#" className="hover:text-white transition">Rückgabe</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Newsletter</h4>
              <p className="text-gray-400 mb-4">Erhalten Sie exklusive Angebote</p>
              <input
                type="email"
                placeholder="Ihre E-Mail"
                className="w-full px-4 py-2 rounded bg-gray-800 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-pink-500"
              />
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
            <p>&copy; 2026 NØRA. Alle Rechte vorbehalten.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
