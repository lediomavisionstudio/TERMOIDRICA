// Central content source for the site. Edit here to update copy sitewide.
// I testi e le foto sono SEGNAPOSTO realistici: sostituiscili con quelli veri.

// URL pubblico del sito (aggiorna quando andrà online con il dominio reale)
export const SITE_URL = "https://www.termoidricags.it";

export const COMPANY = {
  name: "Termoidrica GS",
  owner: "Gerardo Settanni",
  claim: "Impianti idraulici, termici e di climatizzazione",
  region: "Puglia",
  phone: "+39 328 9760 959",
  whatsapp: "+39 328 9760 959",
  email: "Termoidricags@gmail.com",
  piva: "09153170726",
  address: "Via Torre a Mare 26/28, 70016 Noicattaro (BA)",
  hours: "Lun–Sab 8:00–19:00 · Pronto intervento 7/7",
  social: {
    instagram: "https://www.instagram.com/termoidricags",
    facebook: "https://www.facebook.com/profile.php?id=61585839161219",
  },
};

export const NAV_LINKS = [
  { href: "#storia", label: "Chi siamo" },
  { href: "#servizi", label: "Servizi" },
  { href: "#lavori", label: "Lavori" },
  { href: "#recensioni", label: "Recensioni" },
  { href: "#contatti", label: "Contatti" },
];

/* ----------------------------- La nostra storia ---------------------------- */

export const STORY = {
  intro:
    "Termoidrica GS è un'azienda di famiglia. Nasce dal lavoro e dall'esperienza del padre di Gerardo Settanni. Dal 2001 è Gerardo a guidarla, portando avanti lo stesso obiettivo: realizzare impianti affidabili, efficienti e duraturi, trattando ogni casa come se fosse la nostra.",
  body: "Da oltre vent'anni, con Gerardo alla guida, accompagniamo famiglie e aziende della Puglia nella progettazione, installazione e manutenzione dei loro impianti. Il passaggio di testimone da padre a figlio ha mantenuto intatti i valori di sempre: il lavoro fatto bene, i materiali di qualità e un rapporto diretto e onesto con il cliente. Niente sorprese, solo soluzioni che funzionano nel tempo.",
};

export type Milestone = { year: string; title: string; text: string };

export const MILESTONES: Milestone[] = [
  {
    year: "Le origini",
    title: "Le radici",
    text: "L'attività nasce dal lavoro del padre di Gerardo, idraulico, con i primi impianti per le famiglie del territorio.",
  },
  {
    year: "2001",
    title: "Il passaggio di consegne",
    text: "Gerardo prende in mano l'azienda di famiglia e ne continua il lavoro, con la stessa serietà del padre.",
  },
  {
    year: "2010",
    title: "La crescita",
    text: "Ci specializziamo in riscaldamento e climatizzazione, ampliando il team e i servizi.",
  },
  {
    year: "2018",
    title: "Efficienza & rinnovabili",
    text: "Pompe di calore, solare termico e soluzioni ad alta efficienza energetica.",
  },
  {
    year: "Oggi",
    title: "Un partner completo",
    text: "Un unico interlocutore per impianti idraulici, termici e di climatizzazione, dalla A alla Z.",
  },
];

export type Value = { title: string; text: string; icon: "shield" | "clock" | "hand" };

export const VALUES: Value[] = [
  {
    title: "Lavoro garantito",
    text: "Materiali certificati e installazioni a regola d'arte, con garanzia sui nostri interventi.",
    icon: "shield",
  },
  {
    title: "Puntualità",
    text: "Rispettiamo i tempi concordati e siamo disponibili 7/7 per le emergenze.",
    icon: "clock",
  },
  {
    title: "Rapporto diretto",
    text: "Parli sempre con noi: preventivi chiari, consigli onesti, nessun costo nascosto.",
    icon: "hand",
  },
];

/* --------------------------------- Servizi -------------------------------- */

export type Service = {
  title: string;
  description: string;
  icon: "drop" | "flame" | "snow" | "wrench" | "leaf" | "shield";
};

export const SERVICES: Service[] = [
  {
    title: "Impianti Idraulici",
    description:
      "Progettazione e realizzazione di impianti idrici per abitazioni e attività, con materiali certificati.",
    icon: "drop",
  },
  {
    title: "Riscaldamento",
    description:
      "Caldaie a condensazione, pompe di calore e impianti a pavimento ad alta efficienza energetica.",
    icon: "flame",
  },
  {
    title: "Climatizzazione",
    description:
      "Installazione e manutenzione di climatizzatori mono e multisplit, canalizzati e VRF.",
    icon: "snow",
  },
  {
    title: "Manutenzione & Pronto Intervento",
    description:
      "Assistenza rapida 7/7, controlli programmati e messa a norma degli impianti esistenti.",
    icon: "wrench",
  },
  {
    title: "Energie Rinnovabili",
    description:
      "Solare termico, fotovoltaico e soluzioni integrate per ridurre consumi ed emissioni.",
    icon: "leaf",
  },
  {
    title: "Messa a Norma & Collaudi",
    description:
      "Certificazioni, libretti di impianto e collaudi a regola d'arte secondo normativa.",
    icon: "shield",
  },
];

/* ---------------------------------- Numeri -------------------------------- */

export type Stat = { value: number; suffix: string; label: string };

export const STATS: Stat[] = [
  { value: 20, suffix: "+", label: "Anni di esperienza" },
  { value: 1800, suffix: "+", label: "Clienti soddisfatti" },
  { value: 3200, suffix: "+", label: "Impianti realizzati" },
  { value: 7, suffix: "/7", label: "Pronto intervento" },
];

/* ---------------------------- Lavori / Gallery ---------------------------- */

export type Project = {
  title: string;
  category: "Idraulica" | "Riscaldamento" | "Climatizzazione";
  image: string;
  /** Opzionali: immagine responsive ottimizzata (WebP) */
  alt?: string;
  srcSet?: string;
  sizes?: string;
  width?: number;
  height?: number;
  /** object-position nella card (es. "center 35%") */
  objectPosition?: string;
  /** Nel lightbox mostra l'immagine intera (object-contain) invece di ritagliarla */
  lightboxContain?: boolean;
};

export const GALLERY: Project[] = [
  {
    title: "Impianto radiante a pavimento",
    category: "Riscaldamento",
    image: "/lavori/radiante-pavimento.jpg",
  },
  {
    title: "Centrale termica con bollitore",
    category: "Riscaldamento",
    image: "/lavori/centrale-termica.webp",
    srcSet:
      "/lavori/centrale-termica-600.webp 600w, /lavori/centrale-termica-900.webp 900w, /lavori/centrale-termica-1086.webp 1086w",
    sizes: "(max-width: 1024px) 50vw, 25vw",
    width: 1086,
    height: 1448,
    alt: "Centrale termica con caldaia a condensazione, bollitore e vasi di espansione",
    objectPosition: "center 35%",
    lightboxContain: true,
  },
  {
    title: "Climatizzazione uffici",
    category: "Climatizzazione",
    image: "/lavori/climatizzazione-uffici.jpg",
  },
  {
    title: "Rifacimento bagno completo",
    category: "Idraulica",
    image: "/assets/lavoro-bagno-completo.webp",
    srcSet:
      "/assets/lavoro-bagno-completo-600.webp 600w, /assets/lavoro-bagno-completo-900.webp 900w, /assets/lavoro-bagno-completo.webp 972w",
    sizes: "(max-width: 1024px) 50vw, 25vw",
    width: 972,
    height: 1296,
    alt: "Bagno completamente rifatto con doccia in vetro, specchio tondo retroilluminato e mobile sospeso con lavabo",
    objectPosition: "center 45%",
    lightboxContain: true,
  },
  {
    title: "Pompa di calore esterna",
    category: "Climatizzazione",
    image: "/lavori/pompa-di-calore.jpg",
  },
  {
    title: "Nuovo impianto idrico",
    category: "Idraulica",
    image: "/assets/impianto-idrico-nuovo.webp",
    srcSet:
      "/assets/impianto-idrico-nuovo-600.webp 600w, /assets/impianto-idrico-nuovo-900.webp 900w, /assets/impianto-idrico-nuovo.webp 1200w",
    sizes: "(max-width: 1024px) 50vw, 25vw",
    width: 1200,
    height: 800,
    alt: "Nuovo impianto idrico con tubazioni e collettori in rame installati a parete",
    objectPosition: "center",
  },
];

export const GALLERY_CATEGORIES = [
  "Tutti",
  "Idraulica",
  "Riscaldamento",
  "Climatizzazione",
] as const;

/* -------------------------------- Recensioni ------------------------------ */

export type Testimonial = {
  name: string;
  role: string;
  text: string;
  rating: number;
  initials: string;
};

export const TESTIMONIALS: Testimonial[] = [
  {
    name: "Marco R.",
    role: "Bari",
    text: "Lavoro impeccabile e puntuale. Hanno rifatto tutto l'impianto di riscaldamento con grande attenzione ai dettagli.",
    rating: 5,
    initials: "MR",
  },
  {
    name: "Giulia F.",
    role: "Amministratore di condominio",
    text: "Professionalità e trasparenza sui costi. Rispettano i tempi e comunicano sempre con chiarezza.",
    rating: 5,
    initials: "GF",
  },
  {
    name: "Antonio L.",
    role: "Ristoratore",
    text: "Climatizzazione del locale perfetta e assistenza rapidissima quando serve. Consigliatissimi.",
    rating: 5,
    initials: "AL",
  },
];
