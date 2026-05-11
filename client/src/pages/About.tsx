import { ChevronDown, ChevronUp, Heart, Truck, Shield, Users, Star } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

/**
 * NØRA About/Info Page
 * Design: Premium Scandinavian Minimalism
 * Features: Benefits, FAQ, Reviews, Trust Badges
 */

export default function About() {
  const [expandedFaq, setExpandedFaq] = useState<number | null>(0);

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100">
        <div className="container flex items-center justify-between h-20">
          <Link href="/">
            <a className="flex items-center gap-2 cursor-pointer">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-pink-300 to-pink-400 flex items-center justify-center">
                <span className="text-white font-bold text-lg">Ø</span>
              </div>
              <span className="text-2xl font-bold" style={{ fontFamily: "'Playfair Display', serif" }}>
                NØRA
              </span>
            </a>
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
          <Link href="/product/classic-collection">
            <Button className="bg-gradient-to-r from-pink-400 to-pink-500 hover:from-pink-500 hover:to-pink-600 text-white cursor-pointer">
              Zum Produkt
            </Button>
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-b from-pink-50 to-white">
        <div className="container">
          <div className="max-w-2xl">
            <h1 className="text-5xl md:text-6xl font-bold mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>
              Warum NØRA?
            </h1>
            <p className="text-xl text-gray-600 mb-8">
              Entdecken Sie, wie Premium-Kompressionssocken das Leben von über 240.000 Frauen verändert haben.
            </p>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section id="benefits" className="py-20 border-b">
        <div className="container">
          <h2 className="text-4xl font-bold mb-12 text-center" style={{ fontFamily: "'Playfair Display', serif" }}>
            Die Vorteile von NØRA
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {[
              {
                icon: Heart,
                title: "Reduziert Schwellungen",
                description: "Graduierte Kompression reduziert Schwellungen ab Tag 1. Viele Kundinnen berichten von sofortiger Erleichterung.",
              },
              {
                icon: Truck,
                title: "Verbessert Durchblutung",
                description: "Die spezielle Kompression stimuliert den Blutfluss und verbessert die Zirkulation den ganzen Tag.",
              },
              {
                icon: Shield,
                title: "Ganztägiger Komfort",
                description: "Sanfte, atmungsaktive Kompression, die sich anfühlt wie eine Umarmung. Perfekt für lange Arbeitstage.",
              },
              {
                icon: Users,
                title: "Unterstützt müde Beine",
                description: "Ideal für Menschen, die lange stehen oder sitzen. Reduziert Müdigkeit und Schwere in den Beinen.",
              },
            ].map((benefit, idx) => {
              const Icon = benefit.icon;
              return (
                <div key={idx} className="flex gap-6">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-pink-100">
                      <Icon className="w-6 h-6 text-pink-600" />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">{benefit.title}</h3>
                    <p className="text-gray-600">{benefit.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 border-b">
        <div className="container max-w-3xl">
          <h2 className="text-4xl font-bold mb-12 text-center" style={{ fontFamily: "'Playfair Display', serif" }}>
            Häufig gestellte Fragen
          </h2>

          <div className="space-y-4">
            {[
              {
                question: "Welche Größe sollte ich wählen?",
                answer:
                  "Bitte wähle deine Schuhgröße aus unserer Größentabelle. Unsere Socken sind für verschiedene Schuhgrößen optimiert und bieten perfekten Sitz und Komfort.",
              },
              {
                question: "Wie oft sollte ich die Socken tragen?",
                answer:
                  "Für beste Ergebnisse empfehlen wir, die Socken täglich zu tragen, besonders wenn du lange stehst oder sitzt. Du kannst sie auch nachts tragen für zusätzliche Erholung.",
              },
              {
                question: "Sind die Socken maschinenwaschbar?",
                answer:
                  "Ja! Waschen bei 30°C in kaltem Wasser. Nicht bleichen. An der Luft trocknen. Dies verlängert die Lebensdauer deiner Socken erheblich.",
              },
              {
                question: "Wie lange halten die Socken?",
                answer:
                  "Mit richtiger Pflege halten unsere Socken 6-12 Monate. Wir bieten eine 60-Tage Geld-zurück-Garantie, wenn du nicht zufrieden bist.",
              },
              {
                question: "Gibt es Nebenwirkungen?",
                answer:
                  "Nein, unsere Socken sind vollständig sicher. Sie verwenden medizinisch getestete Kompressionstechnologie. Bei Fragen konsultiere deinen Arzt.",
              },
            ].map((faq, idx) => (
              <div
                key={idx}
                className="border border-gray-200 rounded-lg overflow-hidden hover:border-pink-300 transition"
              >
                <button
                  onClick={() => setExpandedFaq(expandedFaq === idx ? null : idx)}
                  className="w-full px-6 py-4 flex items-center justify-between bg-white hover:bg-pink-50 transition"
                >
                  <h3 className="font-semibold text-left">{faq.question}</h3>
                  {expandedFaq === idx ? (
                    <ChevronUp className="w-5 h-5 text-pink-600 flex-shrink-0" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-gray-400 flex-shrink-0" />
                  )}
                </button>
                {expandedFaq === idx && (
                  <div className="px-6 py-4 bg-pink-50 border-t border-gray-200">
                    <p className="text-gray-700">{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section id="reviews" className="py-20 border-b">
        <div className="container">
          <h2 className="text-4xl font-bold mb-12 text-center" style={{ fontFamily: "'Playfair Display', serif" }}>
            Was unsere Kundinnen sagen
          </h2>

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
              <div key={idx} className="bg-pink-50 p-8 rounded-lg">
                <div className="flex gap-1 mb-4">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-700 mb-4 italic">"{review.text}"</p>
                <p className="font-semibold text-gray-900">{review.name}</p>
                <p className="text-sm text-gray-600">{review.age}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Badges Section */}
      <section className="py-20 bg-gray-50">
        <div className="container">
          <h2 className="text-4xl font-bold mb-12 text-center" style={{ fontFamily: "'Playfair Display', serif" }}>
            Warum uns vertrauen?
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

      {/* CTA Section */}
      <section className="py-20">
        <div className="container text-center">
          <h2 className="text-4xl font-bold mb-8" style={{ fontFamily: "'Playfair Display', serif" }}>
            Bereit, Ihre Beine zu transformieren?
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Schließen Sie sich über 240.000 zufriedenen Frauen an und entdecken Sie die Kraft von Premium-Kompressionssocken.
          </p>
          <Link href="/product/classic-collection">
            <Button
              size="lg"
              className="bg-gradient-to-r from-pink-400 to-pink-500 hover:from-pink-500 hover:to-pink-600 text-white cursor-pointer"
            >
              Jetzt Produkt entdecken
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h4 className="font-semibold mb-4">Über uns</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>
                  <a href="#" className="hover:text-white transition">
                    Über NØRA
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
              <h4 className="font-semibold mb-4">Produkte</h4>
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
              <h4 className="font-semibold mb-4">Hilfe</h4>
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
              <h4 className="font-semibold mb-4">Newsletter</h4>
              <form className="flex gap-2">
                <input
                  type="email"
                  placeholder="Ihre E-Mail"
                  className="flex-1 px-4 py-2 rounded bg-gray-800 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-pink-500"
                />
                <button className="px-4 py-2 bg-pink-500 hover:bg-pink-600 rounded transition">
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
