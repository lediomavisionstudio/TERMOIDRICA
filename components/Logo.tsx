/* eslint-disable @next/next/no-img-element */

/**
 * Logo ufficiale Termoidrica GS (immagine del cliente, non ridisegnata):
 * simbolo + "TERMOIDRICA GS" + "di Settanni Gerardo". Ritagliato dai margini
 * trasparenti → rapporto reale ~5.68:1 (controforme trasparenti incluse).
 *
 * La dimensione si governa con la LARGHEZZA via `className` (es. w-[290px]);
 * l'altezza segue il rapporto. Sorgenti WebP lossless servite con descrittori
 * di densità (1x/2x/3x) così il logo resta nitido anche su display retina.
 */
export default function Logo({
  className = "w-[290px] h-auto",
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
      src="/assets/logo-termoidrica-gs-600w.webp"
      srcSet="/assets/logo-termoidrica-gs-300w.webp 1x, /assets/logo-termoidrica-gs-600w.webp 2x, /assets/logo-termoidrica-gs-900w.webp 3x"
      width={2043}
      height={360}
      alt="Termoidrica GS di Settanni Gerardo"
      className={`${className} object-contain`}
      {...loadProps}
    />
  );
}
