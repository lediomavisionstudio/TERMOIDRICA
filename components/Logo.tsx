/* eslint-disable @next/next/no-img-element */

/**
 * Logo ufficiale Termoidrica GS (immagine del cliente, non ridisegnata):
 * simbolo + "TERMOIDRICA GS" + "di Settanni Gerardo".
 * Rapporto 3:1, sfondo trasparente. Dimensiona con `className` (es. altezza).
 */
export default function Logo({
  className = "h-14 w-auto",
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
      src="/assets/logo-termoidrica-gs-360.webp"
      srcSet="/assets/logo-termoidrica-gs-240.webp 240w, /assets/logo-termoidrica-gs-360.webp 360w, /assets/logo-termoidrica-gs-480.webp 480w"
      sizes="(max-width: 1024px) 168px, 200px"
      width={480}
      height={160}
      alt="Termoidrica GS di Settanni Gerardo"
      className={`${className} object-contain`}
      {...loadProps}
    />
  );
}
