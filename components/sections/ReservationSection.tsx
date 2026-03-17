"use client";

import { useState } from "react";
import { Calendar, Users, Clock, CheckCircle, Phone } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import Button from "@/components/ui/Button";

export default function ReservationSection() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    time: "",
    guests: "2",
    wishes: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const timeSlots = [
    "12:00", "12:30", "13:00", "13:30", "18:00", "18:30",
    "19:00", "19:30", "20:00", "20:30", "21:00", "21:30",
  ];

  return (
    <section
      id="reservierung"
      className="section-padding bg-gradient-to-br from-stone-900 via-brand-900 to-stone-900 text-white"
    >
      <div className="container-xl">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left: info */}
          <div>
            <span className="inline-block mb-4 text-sm font-semibold uppercase tracking-widest text-brand-400">
              Tischreservierung
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mb-4 font-serif-display">
              Reservieren Sie Ihren Tisch
            </h2>
            <p className="text-stone-300 text-lg mb-8 leading-relaxed">
              Genießen Sie einen unvergesslichen Abend bei uns. Reservieren Sie jetzt online oder rufen Sie uns direkt an.
            </p>

            {/* Info boxes */}
            <div className="space-y-3 mb-8">
              <div className="flex items-center gap-4 p-4 bg-white/5 border border-white/10 rounded-xl">
                <Calendar size={20} className="text-brand-400 shrink-0" />
                <div>
                  <p className="font-semibold text-sm">Online reservieren</p>
                  <p className="text-stone-400 text-xs">Sofortige Bestätigung per E-Mail</p>
                </div>
              </div>
              <div className="flex items-center gap-4 p-4 bg-white/5 border border-white/10 rounded-xl">
                <Users size={20} className="text-brand-400 shrink-0" />
                <div>
                  <p className="font-semibold text-sm">Gruppen & Events</p>
                  <p className="text-stone-400 text-xs">Ab 8 Personen bitte telefonisch</p>
                </div>
              </div>
              <div className="flex items-center gap-4 p-4 bg-white/5 border border-white/10 rounded-xl">
                <Clock size={20} className="text-brand-400 shrink-0" />
                <div>
                  <p className="font-semibold text-sm">Stornierung</p>
                  <p className="text-stone-400 text-xs">Kostenlos bis 24h vorher</p>
                </div>
              </div>
            </div>

            {/* Phone CTA */}
            <div className="p-5 bg-brand-700/30 border border-brand-500/30 rounded-2xl">
              <p className="text-stone-300 text-sm mb-2">Lieber direkt sprechen?</p>
              <a
                href={SITE_CONFIG.reservationPhoneHref}
                className="text-2xl font-bold text-white hover:text-brand-300 transition-colors flex items-center gap-3"
              >
                <Phone size={22} className="text-brand-400" />
                {SITE_CONFIG.reservationPhone}
              </a>
            </div>
          </div>

          {/* Right: form */}
          <div className="bg-white rounded-2xl p-8 text-stone-900 shadow-2xl">
            {submitted ? (
              <div className="text-center py-10">
                <CheckCircle size={56} className="text-green-500 mx-auto mb-4" />
                <h3 className="text-2xl font-bold mb-2">Reservierung bestätigt!</h3>
                <p className="text-stone-600 mb-1">
                  Danke, <strong>{form.name}</strong>!
                </p>
                <p className="text-stone-500 text-sm">
                  Sie erhalten eine Bestätigung an {form.email}.
                </p>
                <p className="text-stone-400 text-sm mt-4">
                  Wir freuen uns auf Ihren Besuch! 🍷
                </p>
              </div>
            ) : (
              <>
                <h3 className="text-xl font-bold text-stone-900 mb-6 font-serif-display">
                  Tisch reservieren
                </h3>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-stone-600 uppercase tracking-wide mb-1">
                        Name
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Max Mustermann"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        className="w-full px-3 py-2.5 rounded-lg border border-stone-200 focus:outline-none focus:ring-2 focus:ring-brand-500 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-stone-600 uppercase tracking-wide mb-1">
                        Personen
                      </label>
                      <select
                        value={form.guests}
                        onChange={(e) => setForm({ ...form, guests: e.target.value })}
                        className="w-full px-3 py-2.5 rounded-lg border border-stone-200 focus:outline-none focus:ring-2 focus:ring-brand-500 text-sm bg-white"
                      >
                        {[1, 2, 3, 4, 5, 6, 7].map((n) => (
                          <option key={n} value={n}>
                            {n} {n === 1 ? "Person" : "Personen"}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-stone-600 uppercase tracking-wide mb-1">
                      E-Mail
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="ihre@email.de"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full px-3 py-2.5 rounded-lg border border-stone-200 focus:outline-none focus:ring-2 focus:ring-brand-500 text-sm"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-stone-600 uppercase tracking-wide mb-1">
                        Datum
                      </label>
                      <input
                        type="date"
                        required
                        value={form.date}
                        onChange={(e) => setForm({ ...form, date: e.target.value })}
                        className="w-full px-3 py-2.5 rounded-lg border border-stone-200 focus:outline-none focus:ring-2 focus:ring-brand-500 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-stone-600 uppercase tracking-wide mb-1">
                        Uhrzeit
                      </label>
                      <select
                        value={form.time}
                        onChange={(e) => setForm({ ...form, time: e.target.value })}
                        className="w-full px-3 py-2.5 rounded-lg border border-stone-200 focus:outline-none focus:ring-2 focus:ring-brand-500 text-sm bg-white"
                      >
                        <option value="">Wählen...</option>
                        {timeSlots.map((t) => (
                          <option key={t} value={t}>{t} Uhr</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-stone-600 uppercase tracking-wide mb-1">
                      Besondere Wünsche (optional)
                    </label>
                    <textarea
                      rows={2}
                      placeholder="Geburtstag, Allergie, Fensterpatz..."
                      value={form.wishes}
                      onChange={(e) => setForm({ ...form, wishes: e.target.value })}
                      className="w-full px-3 py-2.5 rounded-lg border border-stone-200 focus:outline-none focus:ring-2 focus:ring-brand-500 text-sm resize-none"
                    />
                  </div>

                  <Button type="submit" className="w-full justify-center" size="lg">
                    <Calendar size={18} />
                    Tisch reservieren
                  </Button>

                  <p className="text-center text-stone-400 text-xs">
                    Kostenlose Stornierung bis 24h vor dem Termin
                  </p>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
