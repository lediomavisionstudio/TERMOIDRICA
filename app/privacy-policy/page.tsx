import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { COMPANY } from "@/lib/data";

export const metadata: Metadata = {
  title: `Privacy Policy — ${COMPANY.name}`,
  description:
    "Informativa sul trattamento dei dati personali ai sensi degli artt. 13 e 14 del Regolamento (UE) 2016/679 (GDPR).",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  const mail = COMPANY.email;
  return (
    <LegalPage
      title="Privacy Policy"
      subtitle="Informativa ai sensi degli artt. 13 e 14 del Regolamento (UE) 2016/679 (GDPR)."
      updated="18 dicembre 2026"
    >
      <h2>1. Titolare del trattamento</h2>
      <p>
        Il Titolare del trattamento è{" "}
        <strong>{COMPANY.name} di {COMPANY.owner}</strong>, ditta individuale.
      </p>
      <ul>
        <li>Sede: Via Torre a Mare 26/28, 70016 Noicattaro (BA)</li>
        <li>Partita IVA: {COMPANY.piva}</li>
        <li>
          Email: <a href={`mailto:${mail}`}>{mail}</a>
        </li>
        <li>
          Telefono:{" "}
          <a href={`tel:${COMPANY.phone.replace(/\s/g, "")}`}>{COMPANY.phone}</a>
        </li>
      </ul>
      <p>
        Non è stato nominato un Responsabile della protezione dei dati (DPO)
        perché non obbligatorio. Per ogni richiesta puoi scrivere ai recapiti
        indicati.
      </p>

      <h2>2. Dati trattati</h2>
      <p>
        <strong>a) Dati forniti volontariamente tramite il modulo:</strong> nome
        e cognome, telefono, email, servizio di interesse, contenuto del
        messaggio. Se contatti il Titolare via telefono, email o WhatsApp, i dati
        che comunichi in quel modo.
      </p>
      <p>
        <strong>b) Dati di navigazione:</strong> indirizzo IP, tipo di browser e
        sistema operativo, data e ora di accesso, pagine richieste. Sono
        registrati automaticamente dai sistemi dell&apos;hosting per il
        funzionamento e la sicurezza del sito.
      </p>
      <p>
        Non sono raccolti dati particolari (art. 9 GDPR). Ti chiediamo di non
        inserirli nel messaggio.
      </p>

      <h2>3. Finalità e basi giuridiche</h2>
      <ul>
        <li>
          Rispondere alle richieste di preventivo e contatto e dare seguito a
          misure precontrattuali o al contratto: <strong>art. 6.1.b GDPR</strong>.
        </li>
        <li>
          Obblighi di legge, contabili e fiscali: <strong>art. 6.1.c</strong>.
        </li>
        <li>
          Sicurezza e corretto funzionamento del sito, prevenzione di abusi:
          legittimo interesse del Titolare, <strong>art. 6.1.f</strong>. Questo
          interesse è tecnico e non incide in modo sproporzionato sui tuoi
          diritti.
        </li>
        <li>
          Caricamento della mappa di terze parti (OpenStreetMap): consenso,{" "}
          <strong>art. 6.1.a</strong>, che puoi revocare in ogni momento.
        </li>
      </ul>
      <p>
        Il Titolare non usa i dati per marketing, newsletter o profilazione.
      </p>

      <h2>4. Conferimento dei dati</h2>
      <p>
        Nome, telefono o email e il messaggio sono necessari per rispondere alla
        richiesta. Senza di essi non possiamo darti riscontro. Non è obbligatorio
        compilare il modulo: puoi anche contattarci per telefono.
      </p>

      <h2>5. Modalità del trattamento</h2>
      <p>
        Strumenti informatici e telematici, con misure di sicurezza adeguate. Il
        trattamento è effettuato dal Titolare e da persone autorizzate.
      </p>

      <h2>6. Destinatari</h2>
      <p>
        I dati non sono diffusi né venduti. Possono essere trattati da fornitori
        tecnici che agiscono come responsabili del trattamento (art. 28 GDPR):
      </p>
      <ul>
        <li>
          <strong>Cloudflare, Inc.</strong>: hosting e CDN del sito (Cloudflare
          Pages).
        </li>
        <li>
          <strong>Web3Forms</strong>: inoltro delle richieste del modulo via
          email.
        </li>
        <li>
          <strong>Google Ireland Limited</strong> (servizio Gmail): ricezione e
          archiviazione delle email.
        </li>
        <li>
          <strong>OpenStreetMap Foundation</strong>: solo se carichi la mappa.
        </li>
      </ul>
      <p>
        Possono ricevere i dati anche consulenti (commercialista, consulente
        informatico) vincolati a riservatezza.
      </p>
      <p>
        Il sito contiene link a servizi esterni (WhatsApp, Instagram, Facebook):
        se li apri, il trattamento è regolato dalle informative di quei servizi,
        di cui il Titolare non è responsabile.
      </p>

      <h2>7. Trasferimenti fuori dallo Spazio Economico Europeo</h2>
      <p>
        Alcuni fornitori (Cloudflare, Web3Forms, Google) possono trattare dati
        negli Stati Uniti. Il trasferimento avviene con le garanzie del Capo V
        del GDPR: decisione di adeguatezza (Data Privacy Framework UE-USA), ove il
        fornitore vi aderisce, oppure Clausole Contrattuali Standard.
      </p>

      <h2>8. Conservazione</h2>
      <ul>
        <li>
          Richieste di preventivo senza seguito: 12 mesi dal contatto, poi
          cancellate.
        </li>
        <li>
          Se nasce un rapporto contrattuale: per la durata del rapporto e poi 10
          anni per i documenti contabili e fiscali.
        </li>
        <li>
          Dati di navigazione: per il tempo strettamente necessario a sicurezza e
          funzionamento, secondo le impostazioni del fornitore di hosting.
        </li>
        <li>Preferenze cookie: 6 mesi.</li>
      </ul>

      <h2>9. I tuoi diritti</h2>
      <p>
        Puoi chiedere l&apos;accesso (art. 15), la rettifica (16), la
        cancellazione (17), la limitazione (18), la portabilità (20), e puoi
        opporti al trattamento (21). Puoi revocare in qualsiasi momento il
        consenso dato (art. 7.3), senza pregiudicare i trattamenti già avvenuti.
        Per esercitarli scrivi a <a href={`mailto:${mail}`}>{mail}</a>.
        Rispondiamo entro un mese. Hai anche il diritto di proporre reclamo al
        Garante per la protezione dei dati personali (
        <a
          href="https://www.garanteprivacy.it"
          target="_blank"
          rel="noopener noreferrer"
        >
          www.garanteprivacy.it
        </a>
        ).
      </p>

      <h2>10. Processi decisionali automatizzati</h2>
      <p>
        Non esistono processi decisionali automatizzati né profilazione.
      </p>

      <h2>11. Minori</h2>
      <p>
        Il sito non è rivolto a minori di 14 anni. Non raccogliamo
        consapevolmente dati di minori.
      </p>

      <h2>12. Cookie</h2>
      <p>
        Vedi la <a href="/cookie-policy">Cookie Policy</a>.
      </p>

      <h2>13. Modifiche</h2>
      <p>
        Eventuali aggiornamenti saranno pubblicati su questa pagina con la nuova
        data.
      </p>
    </LegalPage>
  );
}
