// Gestione centralizzata del consenso cookie (GDPR / Linee guida Garante 2021).
// Un'unica categoria opzionale ("statistics") copre cookie statistici e di terze
// parti (es. mappa OpenStreetMap). I cookie tecnici sono sempre attivi.

export const CONSENT_KEY = "termoidrica_cookie_consent_v1";
export const CONSENT_EVENT = "termoidrica:consent";
export const OPEN_PREFS_EVENT = "termoidrica:open-cookie-prefs";
// Scadenza del consenso: 6 mesi (Linee guida Garante).
export const CONSENT_MAX_AGE = 1000 * 60 * 60 * 24 * 180;

export type Consent = { necessary: true; statistics: boolean; ts: number };

/** Legge il consenso salvato; null se assente o scaduto (>6 mesi). */
export function readConsent(): Consent | null {
  try {
    const raw = localStorage.getItem(CONSENT_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<Consent> & { analytics?: boolean };
    if (!parsed || typeof parsed.ts !== "number") return null;
    if (Date.now() - parsed.ts > CONSENT_MAX_AGE) return null; // scaduto → richiedi di nuovo
    // Retro-compatibilità con la vecchia chiave "analytics"
    const statistics = parsed.statistics ?? parsed.analytics ?? false;
    return { necessary: true, statistics, ts: parsed.ts };
  } catch {
    return null;
  }
}

/** Salva la scelta e notifica i listener (mappa, banner…). */
export function saveConsent(statistics: boolean): Consent {
  const consent: Consent = { necessary: true, statistics, ts: Date.now() };
  try {
    localStorage.setItem(CONSENT_KEY, JSON.stringify(consent));
  } catch {
    /* storage non disponibile: la scelta vale solo per questa sessione */
  }
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent(CONSENT_EVENT, { detail: consent }));
  }
  return consent;
}

/** true se l'utente ha acconsentito ai cookie statistici / di terze parti. */
export function hasStatisticsConsent(): boolean {
  return readConsent()?.statistics === true;
}

/** Riapre il pannello preferenze (usato dal link "Gestisci cookie" nel footer). */
export function openCookiePreferences(): void {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent(OPEN_PREFS_EVENT));
  }
}
