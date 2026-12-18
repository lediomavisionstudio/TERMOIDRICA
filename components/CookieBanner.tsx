"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  readConsent,
  saveConsent,
  OPEN_PREFS_EVENT,
} from "@/lib/consent";

/**
 * Banner cookie compatto (bottom sheet bianco, opaco) conforme a GDPR e
 * Linee guida del Garante (giugno 2021):
 * - "Rifiuta" e "Accetta" di pari evidenza (no dark pattern)
 * - link "Scegli" per le preferenze (cookie statistici / terze parti)
 * - nessun cookie non tecnico prima del consenso (vedi MapEmbed)
 * - scelta salvata in localStorage con scadenza 6 mesi (lib/consent)
 * - riapribile dal footer ("Gestisci cookie") via evento OPEN_PREFS_EVENT
 * Overlay fisso: non spinge il contenuto → nessun CLS.
 */
export default function CookieBanner() {
  const [open, setOpen] = useState(false);
  const [manage, setManage] = useState(false);
  const [statistics, setStatistics] = useState(false);

  useEffect(() => {
    if (!readConsent()) setOpen(true); // nessuna scelta (o scaduta): mostra il banner

    const reopen = () => {
      setStatistics(readConsent()?.statistics ?? false);
      setManage(true);
      setOpen(true);
    };
    window.addEventListener(OPEN_PREFS_EVENT, reopen);
    return () => window.removeEventListener(OPEN_PREFS_EVENT, reopen);
  }, []);

  const decide = (acceptStatistics: boolean) => {
    saveConsent(acceptStatistics);
    setOpen(false);
    setManage(false);
  };

  const btnBase =
    "h-11 rounded-full text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-2";

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ y: "110%" }}
          animate={{ y: 0 }}
          exit={{ y: "110%" }}
          transition={{ type: "spring", stiffness: 320, damping: 32 }}
          role="dialog"
          aria-label="Informativa sui cookie"
          aria-live="polite"
          className="fixed inset-x-0 bottom-0 z-[900] px-3 pb-3"
        >
          <div className="mx-auto max-h-[70vh] max-w-2xl overflow-y-auto rounded-t-2xl rounded-b-2xl bg-white p-4 shadow-[0_-8px_40px_-8px_rgba(13,27,42,0.35)] pb-[calc(1rem+env(safe-area-inset-bottom))] sm:p-5">
            {!manage ? (
              <>
                <p className="text-[13px] leading-snug text-ink-700">
                  Usiamo cookie tecnici e, con il tuo consenso, contenuti di
                  terze parti (mappa).{" "}
                  <a
                    href="/cookie-policy"
                    className="font-semibold text-teal-600 underline underline-offset-2 hover:text-teal-700"
                  >
                    Cookie Policy
                  </a>
                </p>
                <div className="mt-3 flex items-center gap-2.5">
                  <button
                    onClick={() => decide(false)}
                    className={`${btnBase} flex-1 border border-ink/20 bg-white text-ink hover:bg-mist`}
                  >
                    Rifiuta
                  </button>
                  <button
                    onClick={() => decide(true)}
                    className={`${btnBase} flex-1 bg-teal-500 font-bold text-night-900 hover:bg-teal-400`}
                  >
                    Accetta
                  </button>
                  <button
                    onClick={() => {
                      setStatistics(readConsent()?.statistics ?? false);
                      setManage(true);
                    }}
                    className={`${btnBase} px-3 font-medium text-ink-500 underline underline-offset-2 hover:text-ink`}
                  >
                    Scegli
                  </button>
                </div>
              </>
            ) : (
              <div className="flex flex-col gap-4">
                <div>
                  <h2 className="font-display text-base font-bold text-ink">
                    Preferenze cookie
                  </h2>
                  <p className="mt-1 text-[13px] leading-snug text-ink-500">
                    I cookie tecnici sono sempre attivi. Scegli se abilitare i
                    contenuti di terze parti (es. mappa OpenStreetMap).
                  </p>
                </div>

                <div className="space-y-2.5">
                  <div className="flex items-center justify-between rounded-xl border border-line bg-mist px-4 py-3">
                    <div>
                      <div className="text-sm font-semibold text-ink">Tecnici</div>
                      <div className="text-xs text-ink-400">Sempre attivi</div>
                    </div>
                    <span className="text-xs font-semibold uppercase tracking-wide text-teal-600">
                      Attivi
                    </span>
                  </div>

                  <label className="flex cursor-pointer items-center justify-between rounded-xl border border-line px-4 py-3">
                    <div>
                      <div className="text-sm font-semibold text-ink">
                        Terze parti (mappa)
                      </div>
                      <div className="text-xs text-ink-400">
                        Mappa OpenStreetMap. Opzionale.
                      </div>
                    </div>
                    <input
                      type="checkbox"
                      checked={statistics}
                      onChange={(e) => setStatistics(e.target.checked)}
                      className="h-5 w-5 accent-teal-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
                    />
                  </label>
                </div>

                <div className="flex items-center gap-2.5">
                  <button
                    onClick={() => decide(false)}
                    className={`${btnBase} flex-1 border border-ink/20 bg-white text-ink hover:bg-mist`}
                  >
                    Rifiuta
                  </button>
                  <button
                    onClick={() => decide(statistics)}
                    className={`${btnBase} flex-1 bg-teal-500 font-bold text-night-900 hover:bg-teal-400`}
                  >
                    Salva
                  </button>
                </div>
              </div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
