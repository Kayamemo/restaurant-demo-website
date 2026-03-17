import { SITE_CONFIG } from "@/config/site";
import SectionHeader from "@/components/ui/SectionHeader";
import Button from "@/components/ui/Button";

export default function AboutSection() {
  return (
    <section id="ueber-uns" className="section-padding bg-stone-50">
      <div className="container-xl">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: image placeholder */}
          <div className="relative">
            {/* Main photo */}
            <div className="rounded-2xl overflow-hidden aspect-[4/3] bg-gradient-to-br from-stone-700 to-stone-900 relative shadow-2xl">
              <div className="absolute inset-0 flex items-center justify-center flex-col gap-3 text-white opacity-30">
                <div className="text-7xl">🕯️</div>
                <p className="text-sm">Restaurant-Ambiente</p>
              </div>
              {/* Warm overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-amber-900/20 to-transparent" />
            </div>

            {/* Chef card */}
            <div className="absolute -bottom-6 -right-4 bg-white rounded-2xl shadow-2xl p-5 max-w-[200px]">
              <div className="text-4xl mb-2">👨‍🍳</div>
              <p className="font-bold text-stone-900 text-sm">{SITE_CONFIG.chefName}</p>
              <p className="text-brand-600 text-xs font-medium">{SITE_CONFIG.chefTitle}</p>
              <p className="text-stone-400 text-xs mt-1">
                Seit {SITE_CONFIG.foundedYear}
              </p>
            </div>

            {/* Founded badge */}
            <div className="absolute -top-4 -left-4 bg-brand-700 text-white rounded-2xl p-4 text-center shadow-xl">
              <div className="text-2xl font-bold font-serif-display">{SITE_CONFIG.foundedYear}</div>
              <div className="text-xs text-brand-200">Gegründet</div>
            </div>
          </div>

          {/* Right: copy */}
          <div>
            <SectionHeader
              eyebrow="Unsere Geschichte"
              title={`${SITE_CONFIG.restaurantName} — Wo Genuss zu Hause ist`}
              align="left"
              serif
            />
            <p className="text-stone-600 leading-relaxed mb-6 text-lg">
              {SITE_CONFIG.story}
            </p>
            <div className="bg-amber-50 border-l-4 border-amber-500 rounded-r-xl p-4 mb-6">
              <p className="text-stone-700 italic text-sm leading-relaxed">
                &ldquo;{SITE_CONFIG.chefBio}&rdquo;
              </p>
              <p className="text-brand-700 font-semibold text-sm mt-2">
                — {SITE_CONFIG.chefName}
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button href="#speisekarte">Zur Speisekarte</Button>
              <Button href="#reservierung" variant="outline">
                Tisch reservieren
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
