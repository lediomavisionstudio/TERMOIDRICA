import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import CookieSettingsButton from "@/components/CookieSettingsButton";
import { COMPANY } from "@/lib/data";

export const metadata: Metadata = {
  title: `Cookie Policy — ${COMPANY.name}`,
  description:
    "Informativa sull'uso dei cookie e delle tecnologie di tracciamento del sito.",
  alternates: { canonical: "/cookie-policy" },
};

export default function CookiePolicyPage() {
  return (
    <LegalPage title="Cookie Policy" updated="12 dicembre 2026">
      <p>
        La presente Cookie Policy illustra l&apos;uso dei cookie e delle
        tecnologie similari (es. archiviazione locale) sul sito di{" "}
        <strong>{COMPANY.name} di {COMPANY.owner}</strong>, in conformità al
        Regolamento (UE) 2016/679 e alle Linee guida del Garante per la
        protezione dei dati personali del 10 giugno 2021.
      </p>

      <h2>1. Cosa sono i cookie</h2>
      <p>
        I cookie sono piccoli file di testo che i siti visitati inviano al
        dispositivo dell&apos;utente, dove vengono memorizzati per essere poi
        ritrasmessi agli stessi siti alla visita successiva. Tecnologie similari
        (come l&apos;archiviazione locale del browser, <em>localStorage</em>)
        svolgono funzioni analoghe. Possono essere utilizzati per il
        funzionamento del sito, per ricordare le preferenze o per finalità
        statistiche.
      </p>

      <h2>2. Cookie e tecnologie utilizzati da questo sito</h2>

      <h3>Tecnici (necessari)</h3>
      <p>
        Indispensabili per il funzionamento del sito e per memorizzare le tue
        scelte. Per questi <strong>non è richiesto il consenso</strong>.
      </p>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Nome</th>
              <th>Finalità</th>
              <th>Durata</th>
              <th>Fornitore</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>termoidrica_cookie_consent_v1</td>
              <td>Memorizza la scelta sui cookie (localStorage)</td>
              <td>6 mesi</td>
              <td>Questo sito (prima parte)</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h3>Statistici</h3>
      <p>
        Allo stato attuale il sito <strong>non utilizza cookie statistici o di
        analisi</strong> (es. Google Analytics). Qualora venissero introdotti,
        saranno attivati solo previo consenso e questa informativa sarà
        aggiornata con nome, finalità, durata e fornitore.
      </p>

      <h3>Terze parti</h3>
      <p>
        Questi contenuti vengono caricati <strong>solo previo tuo consenso</strong>{" "}
        e possono installare cookie gestiti direttamente dai rispettivi
        fornitori, secondo le loro informative.
      </p>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Servizio</th>
              <th>Finalità</th>
              <th>Durata</th>
              <th>Fornitore / Privacy</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>OpenStreetMap</td>
              <td>Mappa della sede (caricata dopo consenso)</td>
              <td>Definita dal fornitore</td>
              <td>
                OpenStreetMap Foundation —{" "}
                <a href="https://wiki.osmfoundation.org/wiki/Privacy_Policy" target="_blank" rel="noopener noreferrer">
                  informativa
                </a>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        Il sito <strong>non utilizza cookie di profilazione né di marketing</strong>{" "}
        e non effettua tracciamento pubblicitario. I caratteri tipografici sono
        ospitati direttamente dal sito (nessuna chiamata a Google Fonts). Alcune
        immagini dimostrative sono attualmente caricate dal servizio esterno
        Unsplash (images.unsplash.com): si tratta di semplici richieste di
        immagini, che non installano cookie.
      </p>

      <h2>3. Come gestire o revocare il consenso</h2>
      <p>
        Puoi modificare in qualsiasi momento le tue preferenze sui cookie
        statistici e di terze parti:
      </p>
      <p>
        <CookieSettingsButton className="font-semibold text-fire-600 underline underline-offset-2 hover:text-fire-700" />{" "}
        — riapre il pannello delle preferenze.
      </p>
      <p>
        Puoi inoltre gestire o disabilitare i cookie dalle impostazioni del tuo
        browser. Guide ufficiali:
      </p>
      <ul>
        <li>
          <a href="https://support.google.com/chrome/answer/95647" target="_blank" rel="noopener noreferrer">Google Chrome</a>
        </li>
        <li>
          <a href="https://support.mozilla.org/it/kb/Gestione%20dei%20cookie" target="_blank" rel="noopener noreferrer">Mozilla Firefox</a>
        </li>
        <li>
          <a href="https://support.apple.com/it-it/guide/safari/sfri11471/mac" target="_blank" rel="noopener noreferrer">Safari</a>
        </li>
        <li>
          <a href="https://support.microsoft.com/it-it/microsoft-edge" target="_blank" rel="noopener noreferrer">Microsoft Edge</a>
        </li>
      </ul>
      <p>
        La disabilitazione dei cookie tecnici potrebbe compromettere alcune
        funzionalità del sito.
      </p>

      <h2>4. Titolare del trattamento</h2>
      <p>
        Il Titolare è <strong>{COMPANY.name} di {COMPANY.owner}</strong>, con
        sede in {COMPANY.address}, P.IVA {COMPANY.piva}. Per maggiori
        informazioni consulta la nostra{" "}
        <a href="/privacy-policy">Privacy Policy</a>.
      </p>
    </LegalPage>
  );
}
