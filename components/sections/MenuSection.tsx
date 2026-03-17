"use client";

import { useState } from "react";
import { SITE_CONFIG } from "@/config/site";
import SectionHeader from "@/components/ui/SectionHeader";
import Button from "@/components/ui/Button";

const badgeColors: Record<string, string> = {
  Beliebt: "bg-brand-100 text-brand-700",
  Hausgemacht: "bg-amber-100 text-amber-700",
  Veggie: "bg-green-100 text-green-700",
  Signature: "bg-purple-100 text-purple-700",
  "Chef's Pick": "bg-red-100 text-red-700",
};

export default function MenuSection() {
  const [activeCategory, setActiveCategory] = useState<string>(
    SITE_CONFIG.menuCategories[0].id
  );

  const current = SITE_CONFIG.menuCategories.find(
    (c) => c.id === activeCategory
  )!;

  return (
    <section id="speisekarte" className="section-padding bg-white">
      <div className="container-xl">
        <SectionHeader
          eyebrow="Unsere Küche"
          title="Speisekarte"
          subtitle="Frische Zutaten, authentische Rezepte, unvergesslicher Geschmack – hausgemacht mit Leidenschaft."
          serif
        />

        {/* Specials strip */}
        <div className="grid md:grid-cols-3 gap-4 mb-12">
          {SITE_CONFIG.specials.map((special) => (
            <div
              key={special.name}
              className="flex items-center gap-4 p-4 rounded-2xl bg-amber-50 border border-amber-200"
            >
              <div className="text-3xl">{special.emoji}</div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <p className="font-bold text-stone-900 text-sm">{special.name}</p>
                  <span className="text-xs bg-amber-500 text-white px-2 py-0.5 rounded-full font-medium">
                    {special.badge}
                  </span>
                </div>
                <p className="text-xs text-stone-500 mt-0.5 line-clamp-1">
                  {special.description}
                </p>
                <p className="text-sm font-bold text-brand-700 mt-1">{special.price}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Category tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {SITE_CONFIG.menuCategories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-all ${
                activeCategory === cat.id
                  ? "bg-brand-700 text-white shadow-md"
                  : "bg-stone-100 text-stone-600 hover:bg-stone-200"
              }`}
            >
              <span>{cat.emoji}</span>
              {cat.name}
            </button>
          ))}
        </div>

        {/* Menu items */}
        <div className="grid md:grid-cols-2 gap-4">
          {current.items.map((item) => (
            <div
              key={item.name}
              className="flex items-start justify-between gap-4 p-5 rounded-2xl border border-stone-200 hover:border-brand-200 hover:bg-brand-50/30 transition-all group"
            >
              <div className="flex-1">
                <div className="flex items-start gap-2 flex-wrap">
                  <h3 className="font-bold text-stone-900 group-hover:text-brand-800 transition-colors">
                    {item.name}
                  </h3>
                  {item.badge && (
                    <span
                      className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                        badgeColors[item.badge] ?? "bg-stone-100 text-stone-600"
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </div>
                <p className="text-stone-500 text-sm mt-1 leading-relaxed">
                  {item.description}
                </p>
              </div>
              <div className="text-brand-700 font-bold text-lg whitespace-nowrap">
                {item.price}
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <p className="text-stone-500 text-sm mb-4">
            Vollständige Speisekarte und Allergene auf Anfrage
          </p>
          <Button href="#reservierung" variant="outline">
            Tisch für heute reservieren
          </Button>
        </div>
      </div>
    </section>
  );
}
