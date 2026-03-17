import { Star, Quote } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import SectionHeader from "@/components/ui/SectionHeader";

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          size={14}
          className={i < count ? "text-amber-400 fill-amber-400" : "text-stone-300"}
        />
      ))}
    </div>
  );
}

export default function TestimonialsSection() {
  return (
    <section id="bewertungen" className="section-padding bg-stone-50">
      <div className="container-xl">
        <SectionHeader
          eyebrow="Gästestimmen"
          title="Was unsere Gäste sagen"
          subtitle={`${SITE_CONFIG.googleRating}★ aus über ${SITE_CONFIG.googleReviewCount} Bewertungen – Danke für Ihr Vertrauen.`}
          serif
        />

        {/* Rating summary */}
        <div className="flex items-center justify-center mb-12">
          <div className="bg-white rounded-2xl shadow-md px-8 py-6 flex items-center gap-8 border border-stone-100">
            <div className="text-center">
              <div className="text-5xl font-bold text-brand-700 font-serif-display">
                {SITE_CONFIG.googleRating}
              </div>
              <Stars count={5} />
              <p className="text-stone-400 text-xs mt-1">
                {SITE_CONFIG.googleReviewCount}+ Bewertungen
              </p>
            </div>
            <div className="hidden sm:block w-px h-16 bg-stone-200" />
            <div className="hidden sm:flex items-center gap-2 text-stone-400 text-sm">
              <span className="text-2xl font-bold text-stone-800 font-serif-display">G</span>
              <span>Google Reviews</span>
            </div>
          </div>
        </div>

        {/* Testimonials */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {SITE_CONFIG.testimonials.map((t, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl border border-stone-200 p-6 shadow-sm card-hover"
            >
              <Quote size={24} className="text-brand-200 mb-3" />
              <Stars count={t.rating} />
              <blockquote className="mt-3 text-stone-600 text-sm leading-relaxed">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <div className="mt-4 pt-4 border-t border-stone-100 flex items-center justify-between">
                <div>
                  <p className="font-bold text-stone-900 text-sm">{t.name}</p>
                  <p className="text-stone-400 text-xs">{t.location}</p>
                </div>
                <span className="text-xs text-brand-600 bg-brand-50 px-2 py-1 rounded-full font-medium">
                  {t.visits}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Google reviews */}
        <div className="bg-white rounded-2xl border border-stone-200 p-6 shadow-sm">
          <h3 className="font-bold text-stone-900 mb-4 flex items-center gap-2 text-sm uppercase tracking-wide">
            <span className="text-lg font-bold text-stone-700">G</span>
            Aktuelle Google-Bewertungen
          </h3>
          <div className="grid md:grid-cols-3 gap-4">
            {SITE_CONFIG.googleReviews.map((r, i) => (
              <div key={i} className="p-4 bg-stone-50 rounded-xl">
                <div className="flex items-center justify-between mb-2">
                  <p className="font-semibold text-stone-900 text-sm">{r.name}</p>
                  <p className="text-stone-400 text-xs">{r.timeAgo}</p>
                </div>
                <Stars count={r.rating} />
                <p className="mt-2 text-stone-600 text-sm leading-relaxed">{r.review}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
