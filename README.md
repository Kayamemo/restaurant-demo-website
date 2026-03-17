# Restaurant Demo — Bella Vista Ristorante

Hochkonvertierende Demo-Website für Restaurants. Gebaut mit Next.js 15, Tailwind CSS v4 und TypeScript.

## Schnellstart

```bash
cd demo-websites/restaurant-demo
npm install
npm run dev -- -p 3002
```

Dann öffne [http://localhost:3002](http://localhost:3002).

---

## Für einen echten Kunden anpassen — 5 Schritte

### 1. `config/site.ts` aktualisieren

Die einzige Datei, die du ändern musst:

```ts
restaurantName: "Name des Restaurants",
city: "Kundenstadt",
phone: "Telefonnummer",
email: "E-Mail",
brandColor: "#hexcode",  // Farbe der Marke
menuCategories: [...],   // Speisekarte anpassen
openingHours: [...],     // Öffnungszeiten
```

### 2. Fotos ersetzen

CSS-Gradient-Platzhalter durch echte Fotos ersetzen:
- Galeriebilder in `GallerySection.tsx`
- Restaurant-/Küchenfoto in `AboutSection.tsx`
- Hero-Hintergrund in `HeroSection.tsx`

Fotos in `/public/images/` ablegen und mit `<Image>` aus `next/image` einbinden.

### 3. Google Maps einbetten

In `config/site.ts`:
```ts
googleMapsEmbedUrl: "https://www.google.com/maps/embed?pb=...",
```

Link von Google Maps → Teilen → Karte einbetten holen.

### 4. Reservierungsformular verbinden

`ReservationSection.tsx` zeigt eine Demo. Für echten Betrieb:
- **Resend/Nodemailer**: API-Route `app/api/reservation/route.ts`
- **OpenTable / Resy**: Embed-Widget direkt einbinden
- **Formspree**: `action="https://formspree.io/..."` ins Formular

### 5. Online-Bestellung (optional)

- **Lieferando / Uber Eats**: Bestell-Widget oder Link einbinden
- **Eigenes System**: Button in `HeroSection` und `Navbar` auf externe URL setzen

---

## Seitenstruktur

| # | Abschnitt | Komponente |
|---|-----------|------------|
| 1 | Hero | `HeroSection.tsx` |
| 2 | Trust-Signale | `TrustSignals.tsx` |
| 3 | Über uns | `AboutSection.tsx` |
| 4 | Speisekarte | `MenuSection.tsx` |
| 5 | Galerie | `GallerySection.tsx` |
| 6 | Bewertungen | `TestimonialsSection.tsx` |
| 7 | Reservierung | `ReservationSection.tsx` |
| 8 | Standort | `LocationSection.tsx` |

---

## Tech Stack

- **Next.js 15** (App Router)
- **TypeScript** (strict mode)
- **Tailwind CSS v4** (`@tailwindcss/postcss`)
- **Playfair Display + Inter** Schriften für elegantes Restaurant-Feeling
- **lucide-react** für Icons
