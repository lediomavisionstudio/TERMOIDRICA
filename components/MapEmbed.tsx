"use client";

import { useEffect, useState } from "react";
import { COMPANY } from "@/lib/data";
import {
  CONSENT_EVENT,
  hasStatisticsConsent,
  saveConsent,
} from "@/lib/consent";

const OSM_SRC =
  "https://www.openstreetmap.org/export/embed.html?bbox=16.975%2C41.025%2C17.015%2C41.048&layer=mapnik&marker=41.0355%2C16.9930";

/**
 * Mappa OpenStreetMap caricata SOLO dopo consenso ai cookie di terze parti
 * (Linee guida Garante). Prima del consenso mostra un placeholder opaco con
 * un pulsante "Carica mappa" che registra il consenso e carica l'iframe.
 */
export default function MapEmbed() {
  const [allowed, setAllowed] = useState(false);

  useEffect(() => {
    setAllowed(hasStatisticsConsent());
    const onConsent = () => setAllowed(hasStatisticsConsent());
    window.addEventListener(CONSENT_EVENT, onConsent);
    return () => window.removeEventListener(CONSENT_EVENT, onConsent);
  }, []);

  if (allowed) {
    return (
      <div className="overflow-hidden rounded-2xl border border-line shadow-soft">
        <iframe
          title="Mappa Termoidrica GS"
          src={OSM_SRC}
          className="h-56 w-full"
          loading="lazy"
        />
      </div>
    );
  }

  return (
    <div className="relative flex h-56 flex-col items-center justify-center gap-3 overflow-hidden rounded-2xl border border-line bg-mist px-6 text-center shadow-soft">
      <svg className="h-8 w-8 text-teal-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <path d="M12 21s7-6 7-11a7 7 0 1 0-14 0c0 5 7 11 7 11Zm0-8a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" />
      </svg>
      <p className="max-w-xs text-xs leading-relaxed text-ink-500">
        La mappa è un contenuto di terze parti (OpenStreetMap). Caricandola, il
        tuo indirizzo IP viene trasmesso a OpenStreetMap Foundation.
      </p>
      <button
        type="button"
        onClick={() => {
          saveConsent(true);
          setAllowed(true);
        }}
        className="h-10 rounded-full bg-teal-500 px-5 text-sm font-bold text-night-900 transition-colors hover:bg-teal-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-2"
      >
        Carica mappa
      </button>
      <a
        href={`https://www.openstreetmap.org/?mlat=41.0355&mlon=16.9930#map=16/41.0355/16.9930`}
        target="_blank"
        rel="noopener noreferrer"
        className="text-xs font-medium text-teal-600 underline underline-offset-2 hover:text-teal-700"
      >
        Apri su OpenStreetMap
      </a>
      <span className="sr-only">Sede: {COMPANY.address}</span>
    </div>
  );
}
