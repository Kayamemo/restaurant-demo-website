import { SITE_CONFIG } from "@/config/site";
import SectionHeader from "@/components/ui/SectionHeader";

export default function GallerySection() {
  return (
    <section id="galerie" className="section-padding bg-stone-900">
      <div className="container-xl">
        <SectionHeader
          eyebrow="Galerie"
          title="Ambiente & Gerichte"
          subtitle="Jedes Gericht ist ein kleines Kunstwerk – frisch zubereitet und liebevoll angerichtet."
          light
          serif
        />

        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
          {SITE_CONFIG.gallery.map((item, i) => (
            <div
              key={i}
              className={`relative rounded-2xl overflow-hidden group cursor-pointer ${
                i === 0 ? "md:col-span-2 md:row-span-2" : ""
              }`}
            >
              {/* Placeholder image */}
              <div
                className={`bg-gradient-to-br ${item.gradient} w-full ${
                  i === 0 ? "aspect-square md:aspect-auto md:h-full min-h-64" : "aspect-square"
                } flex items-center justify-center`}
              >
                <div className="text-center">
                  <div className={`${i === 0 ? "text-7xl" : "text-5xl"} mb-2`}>
                    {item.emoji}
                  </div>
                  <p
                    className={`text-stone-700/60 font-medium ${
                      i === 0 ? "text-base" : "text-sm"
                    }`}
                  >
                    {item.label}
                  </p>
                </div>
              </div>

              {/* Hover overlay */}
              <div className="absolute inset-0 bg-stone-900/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <span className="text-white font-semibold text-sm bg-white/10 px-4 py-2 rounded-full border border-white/20">
                  {item.label}
                </span>
              </div>
            </div>
          ))}
        </div>

        <p className="text-center text-stone-500 text-sm mt-8">
          Folgen Sie uns auf{" "}
          <a
            href={SITE_CONFIG.socialLinks.instagram}
            className="text-brand-400 hover:text-brand-300 font-medium"
          >
            @bellavista.berlin
          </a>{" "}
          für tägliche Bilder
        </p>
      </div>
    </section>
  );
}
