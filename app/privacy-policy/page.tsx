import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { COMPANY } from "@/lib/data";

export const metadata: Metadata = {
  title: `Privacy Policy — ${COMPANY.name}`,
  description:
    "Informativa sul trattamento dei dati personali ai sensi del Regolamento UE 2016/679 (GDPR).",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  const mail = COMPANY.email;
  return (
    <LegalPage title="Privacy Policy" updated="12 dicembre 2026">
      <p>
        La presente informativa descrive le modalità di trattamento dei dati
        personali degli utenti che consultano il sito e utilizzano i servizi
        offerti da <strong>{COMPANY.name} di {COMPANY.owner}</strong>, ai sensi
        del Regolamento (UE) 2016/679 (&ldquo;GDPR&rdquo;) e del D.Lgs.
        196/2003 come modificato dal D.Lgs. 101/2018.
      </p>

      <h2>1. Titolare del trattamento</h2>
      <p>
        Il Titolare del trattamento è{" "}
        <strong>{COMPANY.name} di {COMPANY.owner}</strong>.
      </p>
      <ul>
        <li>Sede: {COMPANY.address}</li>
        <li>Partita IVA: {COMPANY.piva}</li>
        <li>REA: [DA COMPILARE]</li>
        <li>PEC: [DA COMPILARE]</li>
        <li>
          Email: <a href={`mailto:${mail}`}>{mail}</a>
        </li>
        <li>
          Telefono:{" "}
          <a href={`tel:${COMPANY.phone.replace(/\s/g, "")}`}>{COMPANY.phone}</a>
        </li>
      </ul>

      <h2>2. Tipologie di dati raccolti</h2>
      <p>Il sito raccoglie le seguenti categorie di dati personali:</p>
      <ul>
        <li>
          <strong>Dati forniti volontariamente</strong> tramite il modulo di
          richiesta preventivo: nome e cognome, numero di telefono, indirizzo
          email, tipologia di servizio di interesse ed eventuali informazioni
          contenute nel messaggio.
        </li>
        <li>
          <strong>Dati di navigazione</strong>: indirizzi IP, tipo di browser,
          sistema operativo, data e orario di accesso, raccolti automaticamente
          dai sistemi informatici per il funzionamento e la sicurezza del sito.
        </li>
      </ul>

      <h2>3. Finalità e base giuridica del trattamento</h2>
      <ul>
        <li>
          Rispondere alle richieste di preventivo o di contatto e fornire i
          servizi richiesti — base giuridica: esecuzione di misure
          precontrattuali e contrattuali (art. 6.1.b GDPR).
        </li>
        <li>
          Garantire il corretto funzionamento, la sicurezza e la manutenzione
          del sito — base giuridica: legittimo interesse del Titolare (art.
          6.1.f GDPR).
        </li>
        <li>
          Adempiere a obblighi di legge, contabili e fiscali — base giuridica:
          obbligo legale (art. 6.1.c GDPR).
        </li>
      </ul>

      <h2>4. Modalità di trattamento</h2>
      <p>
        I dati sono trattati con strumenti informatici e telematici, con
        misure di sicurezza adeguate a garantirne la riservatezza e a
        prevenire accessi non autorizzati, perdita o distruzione. Il
        trattamento è effettuato dal Titolare e da soggetti autorizzati.
      </p>

      <h2>5. Destinatari dei dati</h2>
      <p>
        I dati non sono diffusi né ceduti a terzi per finalità di marketing.
        Possono essere trattati dai seguenti fornitori di servizi tecnici, che
        agiscono in qualità di Responsabili del trattamento (art. 28 GDPR):
      </p>
      <ul>
        <li>
          <strong>Cloudflare, Inc.</strong> — hosting, distribuzione (CDN) e
          sicurezza del sito (piattaforma Cloudflare Pages).
        </li>
        <li>
          <strong>Web3Forms</strong> — servizio che inoltra via email le
          richieste inviate tramite il modulo di preventivo.
        </li>
        <li>
          <strong>OpenStreetMap Foundation</strong> — mappa della sede,
          caricata esclusivamente previo consenso dell&apos;utente.
        </li>
      </ul>

      <h2>6. Trasferimento dei dati extra-UE</h2>
      <p>
        Alcuni dei fornitori sopra indicati (in particolare Cloudflare e
        Web3Forms) hanno sede negli Stati Uniti e possono trattare i dati su
        server situati
        fuori dall&apos;Unione Europea. In tali casi il trasferimento avviene nel
        rispetto degli artt. 44 e seguenti del GDPR, mediante garanzie adeguate
        quali le Clausole Contrattuali Standard (SCC) approvate dalla Commissione
        Europea ed eventuale adesione del fornitore al Data Privacy Framework
        UE-USA.
      </p>

      <h2>7. Periodo di conservazione</h2>
      <p>
        I dati forniti tramite il modulo di contatto sono conservati per il
        tempo necessario a gestire la richiesta e, in caso di avvio di un
        rapporto contrattuale, per il periodo previsto dagli obblighi di legge
        (di norma 10 anni per i documenti contabili e fiscali). I dati di
        navigazione sono conservati per il tempo strettamente necessario.
      </p>

      <h2>8. Diritti dell&apos;interessato</h2>
      <p>
        In qualità di interessato, ai sensi degli artt. 15–22 del GDPR, hai
        diritto di:
      </p>
      <ul>
        <li>accedere ai tuoi dati personali e ottenerne copia;</li>
        <li>chiederne la rettifica o l&apos;aggiornamento;</li>
        <li>chiederne la cancellazione (&ldquo;diritto all&apos;oblio&rdquo;);</li>
        <li>limitare od opporsi al trattamento;</li>
        <li>richiedere la portabilità dei dati;</li>
        <li>
          revocare il consenso in qualsiasi momento, senza pregiudicare la
          liceità del trattamento effettuato prima della revoca.
        </li>
      </ul>

      <h2>9. Come esercitare i diritti e reclami</h2>
      <p>
        Puoi esercitare i tuoi diritti scrivendo a{" "}
        <a href={`mailto:${mail}`}>{mail}</a>. Hai inoltre il diritto di
        proporre reclamo all&apos;Autorità Garante per la protezione dei dati
        personali (<a href="https://www.garanteprivacy.it" target="_blank" rel="noopener noreferrer">garanteprivacy.it</a>).
      </p>

      <h2>10. Processi decisionali automatizzati</h2>
      <p>
        Il Titolare non adotta processi decisionali automatizzati, inclusa la
        profilazione, ai sensi dell&apos;art. 22 del GDPR. I dati non sono
        utilizzati per attività di marketing o di profilazione.
      </p>

      <h2>11. Consenso tramite il modulo di contatto</h2>
      <p>
        Prima dell&apos;invio del modulo di richiesta preventivo è richiesta la
        presa visione della presente informativa tramite apposita casella di
        conferma. Il conferimento dei dati contrassegnati come obbligatori è
        necessario per dare seguito alla richiesta; il mancato conferimento rende
        impossibile fornire il riscontro richiesto. Per i cookie si rimanda alla{" "}
        <a href="/cookie-policy">Cookie Policy</a>.
      </p>

      <h2>12. Modifiche alla presente informativa</h2>
      <p>
        Il Titolare si riserva di aggiornare la presente informativa. Le
        eventuali modifiche saranno pubblicate su questa pagina con la relativa
        data di aggiornamento.
      </p>
    </LegalPage>
  );
}
