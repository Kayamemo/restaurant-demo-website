import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-stone-900 text-stone-300">
      <div className="container-xl py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-full bg-brand-700 flex items-center justify-center">
                <span className="text-white font-bold text-sm">BV</span>
              </div>
              <div>
                <div className="font-bold text-white font-serif-display">
                  {SITE_CONFIG.restaurantName}
                </div>
                <div className="text-xs text-stone-400">{SITE_CONFIG.restaurantType}</div>
              </div>
            </div>
            <p className="text-sm text-stone-400 leading-relaxed mb-4">
              {SITE_CONFIG.subTagline}
            </p>
            <div className="flex gap-3">
              {[
                { href: SITE_CONFIG.socialLinks.facebook, label: "f" },
                { href: SITE_CONFIG.socialLinks.instagram, label: "ig" },
                { href: SITE_CONFIG.socialLinks.tripadvisor, label: "ta" },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  className="w-9 h-9 rounded-lg bg-stone-800 hover:bg-brand-700 flex items-center justify-center transition-colors text-xs font-bold"
                >
                  {s.label}
                </a>
              ))}
            </div>
          </div>

          {/* Menu */}
          <div>
            <h3 className="font-semibold text-white mb-4">Speisekarte</h3>
            <ul className="space-y-2 text-sm">
              {SITE_CONFIG.menuCategories.map((cat) => (
                <li key={cat.id}>
                  <a
                    href={`#${cat.id}`}
                    className="hover:text-brand-400 transition-colors flex items-center gap-2"
                  >
                    <span>{cat.emoji}</span>
                    {cat.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-white mb-4">Kontakt</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <MapPin size={15} className="text-brand-400 mt-0.5 shrink-0" />
                <span>
                  {SITE_CONFIG.address}
                  <br />
                  {SITE_CONFIG.cityStateZip}
                </span>
              </li>
              <li className="flex items-center gap-2">
                <Phone size={15} className="text-brand-400 shrink-0" />
                <a href={SITE_CONFIG.phoneHref} className="hover:text-white">
                  {SITE_CONFIG.phone}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail size={15} className="text-brand-400 shrink-0" />
                <a href={`mailto:${SITE_CONFIG.email}`} className="hover:text-white break-all">
                  {SITE_CONFIG.email}
                </a>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h3 className="font-semibold text-white mb-4 flex items-center gap-2">
              <Clock size={16} className="text-brand-400" />
              Öffnungszeiten
            </h3>
            <ul className="space-y-2 text-sm">
              {SITE_CONFIG.openingHours.map((h, i) => (
                <li key={i} className="flex flex-col gap-0.5">
                  <span className="text-stone-400 text-xs">{h.days}</span>
                  <span className="text-white font-medium">{h.hours}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      <div className="border-t border-stone-800">
        <div className="container-xl py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-stone-500">
          <p>© {year} {SITE_CONFIG.restaurantName}. Alle Rechte vorbehalten.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-stone-300">Impressum</a>
            <a href="#" className="hover:text-stone-300">Datenschutz</a>
            <a href="#" className="hover:text-stone-300">AGB</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
