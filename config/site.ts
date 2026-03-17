// =============================================================================
// SITE CONFIGURATION — Bella Vista Ristorante
// =============================================================================
// Einzige Quelle aller Website-Inhalte.
// Für einen echten Kunden einfach die Werte unten ersetzen.
// =============================================================================

export const SITE_CONFIG = {
  // ── Restaurant ──────────────────────────────────────────────────────────────
  restaurantName: "Bella Vista",
  restaurantType: "Ristorante & Bar",
  tagline: "Genussvoll essen in Berlin",
  subTagline:
    "Authentische italienische Küche mit frischen Zutaten, hausgemachter Pasta und einer Weinauswahl, die Ihr Herz höherschlagen lässt.",
  foundedYear: "2010",
  story:
    "Was als kleines Familienrestaurant begann, ist heute eine der bekanntesten Adressen für authentische italienische Küche in Berlin-Mitte. Küchenchef Marco Ferretti bringt seit über 15 Jahren die Aromen seiner Heimat Toskana direkt auf Ihren Teller. Jedes Gericht wird mit frischen, saisonalen Zutaten und viel Leidenschaft zubereitet – genau so, wie es in der Nonna-Küche beginnt.",
  chefName: "Marco Ferretti",
  chefTitle: "Küchenchef & Gründer",
  chefBio:
    "Marco stammt aus Florenz und hat in den besten Küchen Italiens und Deutschlands gelernt. Seine Philosophie: erstklassige Zutaten, ehrliche Zubereitung, unvergesslicher Geschmack.",

  // ── Kontakt & Standort ──────────────────────────────────────────────────────
  city: "Berlin",
  address: "Unter den Linden 42",
  cityStateZip: "10117 Berlin-Mitte",
  phone: "030 555 01 80",
  phoneHref: "tel:+4930555018",
  email: "info@bellavista-berlin.de",
  reservationPhone: "030 555 01 80",
  reservationPhoneHref: "tel:+4930555018",
  googleMapsEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2428.0!2d13.3888!3d52.5163!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNTLCsDMwJzU4LjciTiAxM8KwMjMnMjAuMCJF!5e0!3m2!1sde!2sde!4v1700000000000",
  googleMapsDirectionsUrl: "https://maps.google.com",

  // ── Brand ────────────────────────────────────────────────────────────────────
  brandColor: "#b91c1c", // red-700
  logo: null,

  // ── Öffnungszeiten ──────────────────────────────────────────────────────────
  openingHours: [
    { days: "Montag – Donnerstag", hours: "12:00 – 22:30 Uhr" },
    { days: "Freitag – Samstag", hours: "12:00 – 23:30 Uhr" },
    { days: "Sonntag", hours: "12:00 – 22:00 Uhr" },
    { days: "Küche", hours: "bis 30 min vor Schließung" },
  ],

  // ── Speisekarte ─────────────────────────────────────────────────────────────
  menuCategories: [
    {
      id: "vorspeisen",
      name: "Antipasti",
      emoji: "🥗",
      items: [
        {
          name: "Bruschetta al Pomodoro",
          description: "Geröstetes Baguette mit frischen Tomaten, Basilikum & Knoblauch",
          price: "9,50 €",
          badge: "",
        },
        {
          name: "Burrata con Prosciutto",
          description: "Cremige Burrata mit Parmaschinken und Rucola",
          price: "14,90 €",
          badge: "Beliebt",
        },
        {
          name: "Zuppa di Funghi",
          description: "Hausgemachte Pilzsuppe mit Trüffelöl und geröstetem Brot",
          price: "11,50 €",
          badge: "",
        },
      ],
    },
    {
      id: "pasta",
      name: "Pasta & Risotto",
      emoji: "🍝",
      items: [
        {
          name: "Tagliatelle al Ragù",
          description: "Hausgemachte Bandnudeln mit langsam geschmortem Rindfleisch-Ragù",
          price: "18,90 €",
          badge: "Hausgemacht",
        },
        {
          name: "Spaghetti alle Vongole",
          description: "Spaghetti mit frischen Venusmuscheln, Weißwein, Knoblauch & Petersilie",
          price: "22,50 €",
          badge: "",
        },
        {
          name: "Risotto ai Funghi Porcini",
          description: "Cremiges Risotto mit Steinpilzen und Parmigiano Reggiano",
          price: "19,90 €",
          badge: "Veggie",
        },
        {
          name: "Pappardelle al Tartufo",
          description: "Breite Bandnudeln mit schwarzem Trüffel und Mascarpone",
          price: "26,90 €",
          badge: "Signature",
        },
      ],
    },
    {
      id: "hauptgerichte",
      name: "Secondi",
      emoji: "🥩",
      items: [
        {
          name: "Branzino al Forno",
          description: "Ofengebackener Wolfsbarsch mit Zitronen-Kapern-Butter und Gemüse",
          price: "28,90 €",
          badge: "",
        },
        {
          name: "Bistecca alla Fiorentina",
          description: "T-Bone Steak (400g) nach Florentiner Art, medium gebraten",
          price: "39,90 €",
          badge: "Chef's Pick",
        },
        {
          name: "Pollo al Rosmarino",
          description: "Gegrillte Hähnchenbrust mit Rosmarin, Knoblauch und Zitrone",
          price: "23,90 €",
          badge: "",
        },
      ],
    },
    {
      id: "desserts",
      name: "Dolci",
      emoji: "🍮",
      items: [
        {
          name: "Tiramisù della Casa",
          description: "Klassisches Tiramisù nach Hausrezept – cremig und unwiderstehlich",
          price: "8,90 €",
          badge: "Hausgemacht",
        },
        {
          name: "Panna Cotta ai Frutti di Bosco",
          description: "Zarte Panna Cotta mit frischen Waldbeeren",
          price: "7,50 €",
          badge: "",
        },
        {
          name: "Gelato Artigianale",
          description: "Zwei Kugeln handgemachtes Eis nach Wahl mit Waffel",
          price: "6,90 €",
          badge: "",
        },
      ],
    },
  ],

  // ── Tagesspecials ────────────────────────────────────────────────────────────
  specials: [
    {
      name: "Mittagsmenü",
      description: "Täglich von 12–15 Uhr: Vorspeise + Hauptgericht + Wasser",
      price: "ab 16,90 €",
      badge: "Mo–Fr",
      emoji: "☀️",
    },
    {
      name: "Weinabend",
      description: "Jeden Donnerstag: Weinverkostung mit 4 Gängen und Sommelier-Führung",
      price: "ab 59,00 €",
      badge: "Donnerstags",
      emoji: "🍷",
    },
    {
      name: "Sonntagsbrunch",
      description: "Buffet mit hausgemachten Spezialitäten, Prosecco & frischen Säften",
      price: "ab 29,90 €",
      badge: "Sonntags",
      emoji: "🥂",
    },
  ],

  // ── Galerie ──────────────────────────────────────────────────────────────────
  gallery: [
    { label: "Tagliatelle al Ragù", emoji: "🍝", gradient: "from-amber-100 to-amber-300" },
    { label: "Bistecca Fiorentina", emoji: "🥩", gradient: "from-red-100 to-red-300" },
    { label: "Burrata con Prosciutto", emoji: "🧀", gradient: "from-yellow-50 to-yellow-200" },
    { label: "Tiramisù della Casa", emoji: "🍮", gradient: "from-amber-200 to-amber-400" },
    { label: "Restaurant-Ambiente", emoji: "🕯️", gradient: "from-stone-200 to-stone-400" },
    { label: "Weinauswahl", emoji: "🍷", gradient: "from-red-200 to-red-400" },
  ],

  // ── Testimonials ─────────────────────────────────────────────────────────────
  testimonials: [
    {
      quote:
        "Das beste Tiramisù, das ich je in Deutschland gegessen habe. Die Pasta ist hausgemacht und schmeckt wie in Florenz. Wir kommen seit 5 Jahren jeden Freitagabend hierher.",
      name: "Sophie K.",
      location: "Berlin-Mitte",
      visits: "Stammgast",
      rating: 5,
    },
    {
      quote:
        "Perfekte Atmosphäre für einen romantischen Abend. Das Service-Team ist aufmerksam und herzlich, die Weinkarte hervorragend kuratiert. Absolute Empfehlung für besondere Anlässe.",
      name: "Thomas & Lea M.",
      location: "Berlin-Prenzlauer Berg",
      visits: "Hochzeitsfeier",
      rating: 5,
    },
    {
      quote:
        "Unser Firmenessen war ein voller Erfolg. Küchenchef Marco hat ein Menü nach unseren Wünschen zusammengestellt. Alle 12 Gäste waren begeistert. Vielen Dank!",
      name: "Dr. Andrea Weber",
      location: "Berlin-Mitte",
      visits: "Firmenessen",
      rating: 5,
    },
  ],

  // ── Google-Bewertungen ───────────────────────────────────────────────────────
  googleRating: 4.8,
  googleReviewCount: 423,
  googleReviews: [
    {
      name: "Lena F.",
      rating: 5,
      timeAgo: "vor 3 Tagen",
      review:
        "Absolute Spitze! Die Pappardelle al Tartufo sind ein Traum. Sehr authentisch, gemütliche Atmosphäre und freundliches Personal.",
    },
    {
      name: "Marcus B.",
      rating: 5,
      timeAgo: "vor 1 Woche",
      review:
        "Seit Jahren mein Lieblingsrestaurant in Berlin. Qualität und Service sind immer gleichbleibend hoch. Die Bistecca ist legendär.",
    },
    {
      name: "Julia H.",
      rating: 5,
      timeAgo: "vor 2 Wochen",
      review:
        "Wunderbarer Sonntagsbrunch! Das Buffet war reichhaltig, der Prosecco kalt und die Stimmung entspannt. Wird wiederholt.",
    },
  ],

  // ── Auszeichnungen / Trust ────────────────────────────────────────────────────
  awards: [
    { name: "Bib Gourmand 2024", icon: "🏆" },
    { name: "Berliner Restaurantführer", icon: "⭐" },
    { name: "TripAdvisor Travellers' Choice", icon: "🥇" },
    { name: "Zertifiziert: Vera Pizza Napoletana", icon: "🍕" },
  ],

  // ── Social ──────────────────────────────────────────────────────────────────
  socialLinks: { facebook: "#", instagram: "#", tripadvisor: "#" },

  // ── SEO ─────────────────────────────────────────────────────────────────────
  seo: {
    title: "Bella Vista Ristorante Berlin | Authentische italienische Küche",
    description:
      "Bella Vista – Ihr Ristorante in Berlin-Mitte. Hausgemachte Pasta, frische Zutaten und eine großartige Weinkarte. Jetzt Tisch reservieren!",
    keywords:
      "Restaurant Berlin, Italienisches Restaurant Berlin-Mitte, Pasta Berlin, Reservierung Restaurant Berlin, Bella Vista",
  },
} as const;

export type SiteConfig = typeof SITE_CONFIG;
