import { Phone, Star, Calendar, ArrowRight, Clock } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import Button from "@/components/ui/Button";

export default function HeroSection() {
  return (
    <section className="relative bg-stone-900 text-white overflow-hidden min-h-[90vh] flex items-center">
      {/* Background food photo placeholder */}
      <div className="absolute inset-0 bg-gradient-to-br from-stone-900 via-stone-800 to-brand-900 opacity-90" />

      {/* Subtle pattern overlay */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
          backgroundSize: "32px 32px",
        }}
      />

      {/* Warm light effect */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-brand-700/20 rounded-full blur-3xl" />

      <div className="relative container-xl py-20 md:py-28 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: copy */}
          <div>
            {/* Rating badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-500/20 border border-amber-400/30 text-amber-300 text-sm font-medium mb-6">
              <Star size={14} fill="currentColor" />
              {SITE_CONFIG.googleRating}★ · {SITE_CONFIG.googleReviewCount}+ Bewertungen · Berlin-Mitte
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-4 font-serif-display">
              {SITE_CONFIG.tagline}
            </h1>

            <p className="text-xl text-amber-200 font-light mb-4 font-serif-display italic">
              {SITE_CONFIG.restaurantName} — {SITE_CONFIG.restaurantType}
            </p>

            <p className="text-lg text-stone-300 mb-8 leading-relaxed max-w-lg">
              {SITE_CONFIG.subTagline}
            </p>

            {/* Today's special */}
            <div className="flex items-center gap-2 mb-8 px-4 py-3 bg-white/5 border border-white/10 rounded-xl w-fit">
              <span className="text-2xl">☀️</span>
              <div>
                <p className="text-xs text-stone-400 font-medium uppercase tracking-wide">
                  Tagesspecial
                </p>
                <p className="text-sm text-white font-medium">
                  {SITE_CONFIG.specials[0].name} — {SITE_CONFIG.specials[0].price}
                </p>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4">
              <Button href="#reservierung" size="lg">
                <Calendar size={18} />
                Tisch reservieren
              </Button>
              <Button href="#speisekarte" variant="ghost" size="lg">
                Speisekarte ansehen
                <ArrowRight size={18} />
              </Button>
            </div>
          </div>

          {/* Right: info card */}
          <div className="hidden lg:flex flex-col gap-4">
            {/* Hours card */}
            <div className="bg-white/10 backdrop-blur-sm border border-white/10 rounded-2xl p-6">
              <h3 className="font-semibold text-white flex items-center gap-2 mb-4">
                <Clock size={18} className="text-brand-400" />
                Heute geöffnet
              </h3>
              <ul className="space-y-2">
                {SITE_CONFIG.openingHours.slice(0, 3).map((h, i) => (
                  <li key={i} className="flex justify-between text-sm">
                    <span className="text-stone-400">{h.days}</span>
                    <span className="text-white font-medium">{h.hours}</span>
                  </li>
                ))}
              </ul>
              <a
                href={SITE_CONFIG.phoneHref}
                className="mt-4 flex items-center justify-center gap-2 py-3 px-4 bg-brand-700 hover:bg-brand-800 rounded-xl text-white font-semibold text-sm transition-colors"
              >
                <Phone size={16} />
                {SITE_CONFIG.phone}
              </a>
            </div>

            {/* Specials mini cards */}
            <div className="grid grid-cols-2 gap-3">
              {SITE_CONFIG.specials.slice(1).map((special) => (
                <div
                  key={special.name}
                  className="bg-white/5 border border-white/10 rounded-xl p-4"
                >
                  <div className="text-2xl mb-2">{special.emoji}</div>
                  <p className="text-sm font-semibold text-white">{special.name}</p>
                  <p className="text-xs text-stone-400 mt-1">{special.badge}</p>
                  <p className="text-sm text-amber-400 font-bold mt-1">{special.price}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Awards bar */}
        <div className="mt-16 pt-8 border-t border-white/10 flex flex-wrap justify-center gap-x-8 gap-y-3">
          {SITE_CONFIG.awards.map((award) => (
            <div key={award.name} className="flex items-center gap-2 text-sm text-stone-400">
              <span>{award.icon}</span>
              {award.name}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
