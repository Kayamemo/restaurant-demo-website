import { Phone, Mail, MapPin, Clock, ExternalLink } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import SectionHeader from "@/components/ui/SectionHeader";

export default function LocationSection() {
  return (
    <section id="kontakt" className="section-padding bg-stone-50">
      <div className="container-xl">
        <SectionHeader
          eyebrow="Wo wir sind"
          title="Besuchen Sie uns"
          subtitle={`Wir sind mitten in ${SITE_CONFIG.city} – leicht zu erreichen mit U-Bahn, Bus und Auto.`}
          serif
        />

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Info cards */}
          <div className="space-y-4">
            <div className="bg-white rounded-2xl p-6 border border-stone-200 shadow-sm">
              <h3 className="font-bold text-stone-900 mb-4">Adresse & Kontakt</h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-3 text-sm">
                  <MapPin size={16} className="text-brand-600 mt-0.5 shrink-0" />
                  <div>
                    <p className="text-stone-700">{SITE_CONFIG.address}</p>
                    <p className="text-stone-700">{SITE_CONFIG.cityStateZip}</p>
                    <a
                      href={SITE_CONFIG.googleMapsDirectionsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-brand-600 hover:underline text-xs mt-1 font-medium"
                    >
                      Route berechnen
                      <ExternalLink size={11} />
                    </a>
                  </div>
                </li>
                <li className="flex items-center gap-3 text-sm">
                  <Phone size={16} className="text-brand-600 shrink-0" />
                  <a href={SITE_CONFIG.phoneHref} className="text-stone-700 hover:text-brand-600 font-medium">
                    {SITE_CONFIG.phone}
                  </a>
                </li>
                <li className="flex items-center gap-3 text-sm">
                  <Mail size={16} className="text-brand-600 shrink-0" />
                  <a href={`mailto:${SITE_CONFIG.email}`} className="text-stone-700 hover:text-brand-600 break-all">
                    {SITE_CONFIG.email}
                  </a>
                </li>
              </ul>
            </div>

            <div className="bg-white rounded-2xl p-6 border border-stone-200 shadow-sm">
              <h3 className="font-bold text-stone-900 mb-4 flex items-center gap-2">
                <Clock size={16} className="text-brand-600" />
                Öffnungszeiten
              </h3>
              <ul className="space-y-3">
                {SITE_CONFIG.openingHours.map((h, i) => (
                  <li key={i} className="text-sm">
                    <span className="text-stone-500 block text-xs">{h.days}</span>
                    <span className="text-stone-800 font-medium">{h.hours}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Map */}
          <div className="lg:col-span-2 rounded-2xl overflow-hidden border border-stone-200 shadow-sm min-h-80">
            <iframe
              src={SITE_CONFIG.googleMapsEmbedUrl}
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: "420px" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Bella Vista Standort"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
