import Image from "next/image";

/**
 * Logo lockup orizzontale: icona (fiamma + goccia + chiave) + wordmark
 * "TERMOIDRICA GS" (Plus Jakarta Sans 800) e sottotitolo "Impianti dal 2001".
 * L'icona è decorativa (alt vuoto): il nome è reso come testo reale, nitido e
 * leggibile, con contrasto adeguato su sfondo scuro o chiaro.
 */
export default function Logo({
  className = "",
  iconClassName = "h-12 w-auto",
  wordmarkClassName = "text-[15px]",
  subtitleClassName = "text-[10px]",
  variant = "dark",
}: {
  className?: string;
  iconClassName?: string;
  wordmarkClassName?: string;
  subtitleClassName?: string;
  /** "dark" = testo bianco (sfondi scuri); "light" = testo scuro. */
  variant?: "dark" | "light";
  /** Compat: ignorato, il lockup funziona su sfondo scuro e chiaro. */
  navbar?: boolean;
}) {
  const wordColor = variant === "dark" ? "text-white" : "text-ink";
  const subColor = variant === "dark" ? "text-teal-400" : "text-teal-600";

  return (
    <span className={`inline-flex shrink-0 items-center gap-2.5 ${className}`}>
      <Image
        src="/logo-icon.png"
        alt=""
        aria-hidden
        width={628}
        height={640}
        className={`${iconClassName} shrink-0 object-contain`}
        priority
      />
      <span className="flex flex-col justify-center leading-none">
        <span
          className={`whitespace-nowrap font-display font-extrabold leading-none tracking-tight ${wordColor} ${wordmarkClassName}`}
        >
          TERMOIDRICA GS
        </span>
        <span
          className={`mt-1 whitespace-nowrap font-sans font-semibold uppercase leading-none tracking-[0.14em] ${subColor} ${subtitleClassName}`}
        >
          Impianti dal 2001
        </span>
      </span>
    </span>
  );
}
