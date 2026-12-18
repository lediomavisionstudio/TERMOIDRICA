/* eslint-disable @next/next/no-img-element */

/**
 * Logo ufficiale Termoidrica GS (immagine del cliente, non ridisegnata):
 * simbolo + "TERMOIDRICA GS" + "di Settanni Gerardo". Rapporto 3:1, sfondo
 * trasparente (controforme incluse). Dimensiona con `className` (altezza).
 *
 * Sorgenti WebP lossless ad alta densità (112/168/224px di altezza) servite con
 * descrittori di densità: il browser carica la versione adatta al DPR dello
 * schermo, così il logo resta nitido anche su display retina.
 */
export default function Logo({
  className = "h-16 w-auto",
  priority = false,
}: {
  className?: string;
  /** true nell'header: fetchPriority alto, nessun lazy-load (LCP). */
  priority?: boolean;
}) {
  const loadProps = priority
    ? { fetchPriority: "high" as const }
    : { loading: "lazy" as const, decoding: "async" as const };

  return (
    <img
      src="/assets/logo-termoidrica-gs-168h.webp"
      srcSet="/assets/logo-termoidrica-gs-112h.webp 1x, /assets/logo-termoidrica-gs-168h.webp 1.5x, /assets/logo-termoidrica-gs-224h.webp 2x"
      width={192}
      height={64}
      alt="Termoidrica GS di Settanni Gerardo"
      className={`${className} object-contain`}
      {...loadProps}
    />
  );
}
