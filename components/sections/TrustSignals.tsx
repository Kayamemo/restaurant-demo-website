import { SITE_CONFIG } from "@/config/site";
import { Leaf, Star, Wine, Heart } from "lucide-react";

const highlights = [
  { icon: <Leaf size={22} />, label: "Frische Zutaten", desc: "Täglich geliefert vom Markt" },
  { icon: <Star size={22} />, label: "Bib Gourmand", desc: "Ausgezeichnet seit 2020" },
  { icon: <Wine size={22} />, label: "200+ Weine", desc: "Kuratiert von unserem Sommelier" },
  { icon: <Heart size={22} />, label: "Familiengeführt", desc: `Seit ${SITE_CONFIG.foundedYear} mit Leidenschaft` },
];

export default function TrustSignals() {
  return (
    <section className="bg-brand-700 text-white py-14">
      <div className="container-xl">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {highlights.map((item) => (
            <div key={item.label} className="text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-white/20 mb-4">
                {item.icon}
              </div>
              <h3 className="font-bold mb-1">{item.label}</h3>
              <p className="text-brand-100 text-sm">{item.desc}</p>
            </div>
          ))}
        </div>

        {/* Awards */}
        <div className="mt-10 pt-8 border-t border-white/20 flex flex-wrap items-center justify-center gap-6">
          {SITE_CONFIG.awards.map((award) => (
            <div
              key={award.name}
              className="flex items-center gap-2 text-sm text-brand-100"
            >
              <span>{award.icon}</span>
              {award.name}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
