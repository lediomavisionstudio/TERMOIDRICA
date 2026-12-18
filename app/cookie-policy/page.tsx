import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import CookieSettingsButton from "@/components/CookieSettingsButton";
import { COMPANY } from "@/lib/data";

export const metadata: Metadata = {
  title: `Cookie Policy — ${COMPANY.name}`,
  description:
    "Informativa sull'uso dei cookie e delle tecnologie similari del sito, ai sensi dell'art. 122 D.Lgs. 196/2003 e delle Linee guida del Garante del 10 giugno 2021.",
  alternates: { canonical: "/cookie-policy" },
};

export default function CookiePolicyPage() {
  return (
    <LegalPage
      title="Cookie Policy"
      subtitle="Ai sensi dell'art. 122 del D.Lgs. 196/2003 e delle Linee guida del Garante per la protezione dei dati personali del 10 giugno 2021."
      updated="18 dicembre 2026"
    >
      <h2>1. Cosa sono i cookie e gli strumenti simili</h2>
      <p>
        I cookie sono piccoli file di testo che un sito salva sul tuo dispositivo
        per poi rileggerli alla visita successiva. Strumenti simili, come
        l&apos;archiviazione locale del browser (<em>localStorage</em>), svolgono
        funzioni analoghe. Servono a far funzionare il sito e a ricordare le tue
        scelte.
      </p>

      <h2>2. Cookie tecnici (non richiedono consenso)</h2>
      <p>
        Indispensabili per il funzionamento del sito e per memorizzare le tue
        preferenze. Per questi <strong>non è richiesto il consenso</strong>.
      </p>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Nome</th>
              <th>Finalità</th>
              <th>Tipo</th>
              <th>Durata</th>
              <th>Fornitore</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>termoidrica_cookie_consent_v1</td>
              <td>Memorizza la tua scelta sui cookie</td>
              <td>localStorage</td>
              <td>6 mesi</td>
              <td>Prima parte</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>3. Cookie statistici e di profilazione</h2>
      <p>
        Il sito <strong>non utilizza</strong> cookie statistici o di
        profilazione. Non sono presenti Google Analytics né pixel pubblicitari.
      </p>

      <h2>4. Contenuti di terze parti</h2>
      <p>
        Il sito include la <strong>mappa OpenStreetMap</strong> della sede,
        caricata <strong>solo dopo il clic sul pulsante &ldquo;Carica
        mappa&rdquo;</strong>. Al caricamento, il fornitore può impostare cookie
        e riceve il tuo indirizzo IP; la durata è definita dal fornitore.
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
              <td>Mappa della sede (caricata dopo il clic)</td>
              <td>Definita dal fornitore</td>
              <td>
                OpenStreetMap Foundation —{" "}
                <a
                  href="https://wiki.osmfoundation.org/wiki/Privacy_Policy"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  informativa
                </a>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>5. Altre richieste esterne</h2>
      <p>
        I caratteri tipografici e le immagini del sito sono{" "}
        <strong>ospitati e serviti direttamente dal sito stesso</strong>: non
        vengono effettuate chiamate a Google Fonts né ad altri servizi esterni di
        font o di immagini. Al di fuori della mappa indicata al punto 4, la
        navigazione non comporta richieste a domini di terze parti.
      </p>

      <h2>6. Come gestire o revocare il consenso</h2>
      <p>
        Puoi modificare in qualsiasi momento la tua scelta sui contenuti di terze
        parti:
      </p>
      <p>
        <CookieSettingsButton className="font-semibold text-fire-600 underline underline-offset-2 hover:text-fire-700" />{" "}
        — riapre il pannello delle preferenze.
      </p>
      <p>
        Puoi inoltre gestire o eliminare i cookie dalle impostazioni del tuo
        browser. Guide ufficiali:
      </p>
      <ul>
        <li>
          <a
            href="https://support.google.com/chrome/answer/95647"
            target="_blank"
            rel="noopener noreferrer"
          >
            Google Chrome
          </a>
        </li>
        <li>
          <a
            href="https://support.mozilla.org/it/kb/Gestione%20dei%20cookie"
            target="_blank"
            rel="noopener noreferrer"
          >
            Mozilla Firefox
          </a>
        </li>
        <li>
          <a
            href="https://support.apple.com/it-it/guide/safari/sfri11471/mac"
            target="_blank"
            rel="noopener noreferrer"
          >
            Safari
          </a>
        </li>
        <li>
          <a
            href="https://support.microsoft.com/it-it/microsoft-edge"
            target="_blank"
            rel="noopener noreferrer"
          >
            Microsoft Edge
          </a>
        </li>
      </ul>

      <h2>7. Titolare del trattamento</h2>
      <p>
        Il Titolare è <strong>{COMPANY.name} di {COMPANY.owner}</strong>, con
        sede in Via Torre a Mare 26/28, 70016 Noicattaro (BA), P.IVA{" "}
        {COMPANY.piva}. Per maggiori informazioni consulta la{" "}
        <a href="/privacy-policy">Privacy Policy</a>.
      </p>
    </LegalPage>
  );
}
