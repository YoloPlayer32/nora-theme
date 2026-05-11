import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Star, Heart, Truck, Shield, Users } from "lucide-react";
import { Link } from "wouter";

/**
 * NØRA Homepage
 * Design: Premium Scandinavian Minimalism
 * Focus: Conversion-optimized with emotional storytelling
 */

export default function Home() {
  const [expandedReview, setExpandedReview] = useState<number | null>(null);

  const reviews = [
    {
      name: "Maria S.",
      age: "52 Jahre",
      location: "München",
      text: "Nach nur 3 Tagen spürte ich eine deutliche Verbesserung. Meine Beine fühlen sich leichter an! Ich trage sie jetzt täglich und kann nicht mehr ohne sie leben.",
      rating: 5,
      verified: true,
      date: "März 2026",
      category: "Komfort",
    },
    {
      name: "Petra K.",
      age: "48 Jahre",
      location: "Berlin",
      text: "Die beste Investition für meine Gesundheit. Ich trage sie jeden Tag und kann nicht mehr ohne sie leben. Absolut empfehlenswert für alle, die lange stehen!",
      rating: 5,
      verified: true,
      date: "Februar 2026",
      category: "Effektivität",
    },
    {
      name: "Silke M.",
      age: "61 Jahre",
      location: "Hamburg",
      text: "Endlich ein Produkt, das wirklich hilft. Die Qualität ist hervorragend und der Tragekomfort unschlagbar. Sehr zufrieden mit meinem Kauf!",
      rating: 5,
      verified: true,
      date: "Januar 2026",
      category: "Qualität",
    },
    {
      name: "Anna L.",
      age: "45 Jahre",
      location: "Köln",
      text: "Perfekt für lange Arbeitstage. Meine Beine sind nicht mehr so müde und geschwollen. Definitiv eine Wiederholung! Kann ich nur empfehlen.",
      rating: 5,
      verified: true,
      date: "Dezember 2025",
      category: "Komfort",
    },
    {
      name: "Claudia R.",
      age: "55 Jahre",
      location: "Frankfurt",
      text: "Großartig! Ich habe sie auf einer langen Reise getragen und meine Beine waren nicht mehr angeschwollen. Sehr beeindruckt von der Qualität!",
      rating: 5,
      verified: true,
      date: "November 2025",
      category: "Effektivität",
    },
    {
      name: "Daniela W.",
      age: "50 Jahre",
      location: "Stuttgart",
      text: "Ich bin begeistert von der Qualität und dem Komfort. Die Kompression ist perfekt und die Farben sind wunderschön! Sehr empfehlenswert.",
      rating: 5,
      verified: true,
      date: "Oktober 2025",
      category: "Qualität",
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100">
        <div className="container flex items-center justify-between h-20">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-pink-300 to-pink-400 flex items-center justify-center">
              <span className="text-white font-bold text-lg">Ø</span>
            </div>
            <span className="text-2xl font-bold" style={{ fontFamily: "'Playfair Display', serif" }}>
              NØRA
            </span>
          </Link>
          <div className="hidden md:flex items-center gap-8">
            <a href="/#products" className="text-gray-700 hover:text-pink-500 transition">
              Produkte
            </a>
            <a href="/#benefits" className="text-gray-700 hover:text-pink-500 transition">
              Vorteile
            </a>
            <a href="/#reviews" className="text-gray-700 hover:text-pink-500 transition">
              Bewertungen
            </a>
          </div>
          <Button className="bg-gradient-to-r from-pink-400 to-pink-500 hover:from-pink-500 hover:to-pink-600 text-white">
            Warenkorb
          </Button>
        </div>
      </nav>

      {/* Announcement Bar */}
      <div className="bg-gradient-to-r from-pink-100 to-pink-50 text-center py-3 border-b border-pink-200">
        <p className="text-pink-900 font-semibold">🎉 Muttertag-Aktion: Kaufe 2 Paar, erhalte 1 Paar KOSTENLOS</p>
      </div>

      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-b from-pink-50 to-white">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1
                style={{ fontFamily: "'Playfair Display', serif" }}
                className="text-5xl md:text-6xl font-bold mb-6 leading-tight"
              >
                Leichte Beine.{" "}
                <span className="text-pink-500">Mehr Energie.</span>
                <br />
                Jeden Tag.
              </h1>
              <p className="text-lg text-gray-700 mb-8">
                Premium-Kompressionssocken für Komfort, Unterstützung und Wohlbefinden. Speziell für Frauen entwickelt.
              </p>

              <div className="flex items-center gap-4 mb-8">
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <span className="text-gray-700">
                  <strong>4.8/5</strong> • 34.800+ Bewertungen
                </span>
              </div>

              <p className="text-gray-600 mb-8 flex items-center gap-2">
                <Users className="w-5 h-5 text-pink-500" />
                Über 240.000 Frauen vertrauen NØRA
              </p>

              <div className="flex gap-4">
                <Link href="/product/classic-collection">
                  <Button size="lg" className="bg-gradient-to-r from-pink-400 to-pink-500 hover:from-pink-500 hover:to-pink-600 text-white">
                    Jetzt entdecken
                  </Button>
                </Link>
                <Link href="/about">
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-2 border-gray-300 hover:border-pink-400 hover:bg-pink-50"
                  >
                    Mehr erfahren
                  </Button>
                </Link>
              </div>
            </div>

            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=600&h=700&fit=crop"
                alt="NØRA Premium Compression Socks"
                className="rounded-2xl shadow-2xl"
              />
              <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-xl shadow-lg max-w-xs">
                <p className="text-sm font-semibold text-gray-900 mb-2">✓ Klinisch getestet</p>
                <p className="text-xs text-gray-600">Reduziert Schwellungen ab Tag 1</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section id="benefits" className="py-20 bg-white">
        <div className="container">
          <h2 style={{ fontFamily: "'Playfair Display', serif" }} className="text-4xl font-bold text-center mb-16">
            Warum NØRA?
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: <Heart className="w-8 h-8 text-pink-500" />,
                title: "Reduziert Schwellungen",
                desc: "Ab Tag 1 spürbare Erleichterung bei geschwollenen Beinen",
              },
              {
                icon: <Truck className="w-8 h-8 text-pink-500" />,
                title: "Verbessert Durchblutung",
                desc: "Graduierte Kompression für optimale Blutflussstimulation",
              },
              {
                icon: <Shield className="w-8 h-8 text-pink-500" />,
                title: "Ganztägiger Komfort",
                desc: "Sanfte Kompression, die sich anfühlt wie eine Umarmung",
              },
              {
                icon: <Users className="w-8 h-8 text-pink-500" />,
                title: "Unterstützt müde Beine",
                desc: "Perfekt für lange Arbeitstage und Reisen",
              },
            ].map((benefit, idx) => (
              <div key={idx} className="text-center">
                <div className="mb-4 flex justify-center">{benefit.icon}</div>
                <h3 className="font-semibold text-lg mb-2">{benefit.title}</h3>
                <p className="text-gray-600 text-sm">{benefit.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Before/After Section */}
      <section className="py-20 bg-gradient-to-b from-pink-50 to-white">
        <div className="container">
          <h2 style={{ fontFamily: "'Playfair Display', serif" }} className="text-4xl font-bold text-center mb-16">
            Transformation in wenigen Tagen
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <img
                src="https://images.unsplash.com/photo-1506157786151-b8491531f063?w=500&h=600&fit=crop"
                alt="Before"
                className="rounded-xl shadow-lg"
              />
              <p className="text-center text-gray-600 mt-4 font-semibold">Vorher: Schwellungen und Müdigkeit</p>
            </div>

            <div>
              <img
                src="https://images.unsplash.com/photo-1517836357463-d25ddfcbf042?w=500&h=600&fit=crop"
                alt="After"
                className="rounded-xl shadow-lg"
              />
              <p className="text-center text-gray-600 mt-4 font-semibold">Nachher: Leichte, energische Beine</p>
            </div>
          </div>

          <div className="mt-12 bg-white p-8 rounded-xl shadow-sm border border-gray-100">
            <h3 className="font-semibold text-lg mb-4">Viele unserer Kundinnen berichten von sofortiger Erleichterung:</h3>
            <ul className="space-y-3 text-gray-700">
              <li className="flex items-start gap-3">
                <span className="text-pink-500 font-bold">✓</span>
                <span>Reduzierte Schwellungen ab Tag 1</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-pink-500 font-bold">✓</span>
                <span>Mehr Energie und Vitalität</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-pink-500 font-bold">✓</span>
                <span>Besserer Schlaf und Erholung</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-pink-500 font-bold">✓</span>
                <span>Langfristige Gesundheitsvorteile</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Product Section */}
      <section id="products" className="py-20 bg-white">
        <div className="container">
          <h2 style={{ fontFamily: "'Playfair Display', serif" }} className="text-4xl font-bold text-center mb-16">
            NØRA Premium Collection
          </h2>

          <div className="max-w-2xl mx-auto">
            <Link href="/product/classic-collection">
              <div className="bg-gradient-to-br from-pink-50 to-white p-8 rounded-xl border-2 border-pink-200 hover:border-pink-400 transition cursor-pointer">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 style={{ fontFamily: "'Playfair Display', serif" }} className="text-2xl font-bold mb-2">
                      Bestseller NØRA Premium Collection
                    </h3>
                    <p className="text-gray-600">
                      Wähle zwischen Classic Full Socks, nachhaltiger Bamboo Eco, leichtem Travel Design oder Toeless für offene Schuhe.
                    </p>
                  </div>
                  <span className="bg-pink-500 text-white px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap">
                    Neu
                  </span>
                </div>
                <Button className="w-full bg-pink-500 hover:bg-pink-600 text-white">Jetzt entdecken</Button>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Bundle Section */}
      <section className="py-20 bg-gradient-to-b from-pink-50 to-white">
        <div className="container">
          <h2 style={{ fontFamily: "'Playfair Display', serif" }} className="text-4xl font-bold text-center mb-4">
            Sparen Sie mit unseren Bundles
          </h2>
          <p className="text-center text-gray-600 mb-16">Mehr Paare = Größere Einsparungen</p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: "Buy 2, Get 1 Free",
                quantity: "3 Paare • 1 kostenlos",
                price: "€99,99",
                savings: "€49,99",
                badge: "Beliebt",
                popular: false,
              },
              {
                name: "Buy 3, Get 2 Free",
                quantity: "5 Paare • 2 kostenlos",
                price: "€149,99",
                savings: "€99,99",
                badge: "Bestseller",
                popular: true,
              },
              {
                name: "Buy 5, Get 3 Free",
                quantity: "8 Paare • 3 kostenlos",
                price: "€249,99",
                savings: "€149,99",
                badge: "Beste Wahl",
                popular: false,
              },
            ].map((bundle, idx) => (
              <div
                key={idx}
                className={`p-8 rounded-xl border-2 transition-all ${
                  bundle.popular ? "border-pink-500 bg-pink-50" : "border-gray-200 bg-white"
                }`}
              >
                <div className="flex items-center justify-between mb-4">
                  <h3 style={{ fontFamily: "'Playfair Display', serif" }} className="text-xl font-semibold">
                    {bundle.name}
                  </h3>
                  <span
                    className={`px-3 py-1 rounded-full text-sm font-semibold ${
                      bundle.popular ? "bg-pink-500 text-white" : "bg-gray-200 text-gray-700"
                    }`}
                  >
                    {bundle.badge}
                  </span>
                </div>
                <p className="text-gray-600 mb-4">{bundle.quantity}</p>
                <div className="space-y-2 mb-6">
                  <p className="text-3xl font-bold text-pink-600">{bundle.price}</p>
                  <p className="text-sm text-green-600">Sparen: {bundle.savings}</p>
                </div>
                <Button className="w-full bg-pink-500 hover:bg-pink-600">Zum Warenkorb</Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Enhanced Reviews Section */}
      <section id="reviews" className="py-20" style={{ backgroundColor: "oklch(0.98 0.001 60)" }}>
        <div className="container">
          <div className="text-center mb-16">
            <h2 style={{ fontFamily: "'Playfair Display', serif" }} className="text-4xl md:text-5xl mb-4">
              Was unsere Kundinnen sagen
            </h2>
            <p className="text-xl text-gray-600 mb-6">Über 240.000 zufriedene Frauen • 4.8/5 Sterne</p>
            <div className="flex justify-center gap-2">
              <div className="flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <span className="text-gray-700 font-semibold">34.800+ Bewertungen</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {reviews.map((review, idx) => (
              <div
                key={idx}
                className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition cursor-pointer"
                onClick={() => setExpandedReview(expandedReview === idx ? null : idx)}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex gap-1">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  {review.verified && (
                    <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full font-semibold">
                      ✓ Verifiziert
                    </span>
                  )}
                </div>

                <p className="text-gray-600 mb-4 italic text-sm line-clamp-3">"{review.text}"</p>

                <div className="border-t border-gray-100 pt-4">
                  <p className="font-semibold text-gray-900">{review.name}</p>
                  <p className="text-xs text-gray-500">
                    {review.age} • {review.location}
                  </p>
                  <div className="flex items-center justify-between mt-2">
                    <p className="text-xs text-gray-400">{review.date}</p>
                    <span className="text-xs bg-pink-100 text-pink-700 px-2 py-1 rounded-full">
                      {review.category}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Show More Button */}
          <div className="text-center mt-12">
            <Button variant="outline" className="border-2 border-pink-500 text-pink-600 hover:bg-pink-50">
              Alle 34.800+ Bewertungen anzeigen
            </Button>
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="py-20 bg-white">
        <div className="container">
          <h2 style={{ fontFamily: "'Playfair Display', serif" }} className="text-4xl font-bold text-center mb-16">
            Warum NØRA vertrauen?
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { icon: "🛡️", title: "60-Tage Garantie", desc: "Vollständige Rückerstattung, wenn nicht zufrieden" },
              { icon: "📞", title: "24/7 Support", desc: "Unser Team antwortet innerhalb von 12 Stunden" },
              { icon: "⭐", title: "4.8/5 Sterne", desc: "Basierend auf 34.800+ Bewertungen" },
              { icon: "🌍", title: "Versand weltweit", desc: "Kostenlos ab €50 Bestellwert" },
            ].map((badge, idx) => (
              <div key={idx} className="text-center">
                <div className="text-4xl mb-4">{badge.icon}</div>
                <h3 className="font-semibold mb-2">{badge.title}</h3>
                <p className="text-sm text-gray-600">{badge.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-16">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="font-semibold mb-4">Über NØRA</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>
                  <a href="#" className="hover:text-white transition">
                    Über uns
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition">
                    Karriere
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition">
                    Blog
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Produkte</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>
                  <a href="#" className="hover:text-white transition">
                    Classic Collection
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition">
                    Bamboo Eco
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition">
                    Travel Light
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Kundenservice</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>
                  <a href="#" className="hover:text-white transition">
                    Kontakt
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition">
                    Versand
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition">
                    Rückgabe
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Newsletter</h3>
              <form className="flex gap-2">
                <input
                  type="email"
                  placeholder="Ihre E-Mail"
                  className="flex-1 px-4 py-2 rounded-lg bg-gray-800 text-white placeholder-gray-500 focus:outline-none"
                />
                <button className="bg-pink-500 hover:bg-pink-600 px-4 py-2 rounded-lg font-semibold transition">
                  →
                </button>
              </form>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 text-center text-sm text-gray-400">
            <p>&copy; 2026 NØRA. Alle Rechte vorbehalten.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
