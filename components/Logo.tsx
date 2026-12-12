import Image from "next/image";

/**
 * Logo lockup orizzontale: icona (fiamma + goccia + chiave) + wordmark
 * "TERMOIDRICA GS" (Plus Jakarta Sans 800), centrati verticalmente.
 * L'icona è decorativa (alt vuoto): il nome è reso come testo reale, nitido e
 * leggibile, con contrasto adeguato su sfondo scuro o chiaro.
 */
export default function Logo({
  className = "",
  iconClassName = "h-12 w-auto",
  wordmarkClassName = "text-[17px]",
  variant = "dark",
}: {
  className?: string;
  iconClassName?: string;
  wordmarkClassName?: string;
  /** "dark" = testo bianco (sfondi scuri); "light" = testo scuro. */
  variant?: "dark" | "light";
  /** Compat: ignorato, il lockup funziona su sfondo scuro e chiaro. */
  navbar?: boolean;
}) {
  const wordColor = variant === "dark" ? "text-white" : "text-ink";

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
      <span
        className={`whitespace-nowrap font-display font-extrabold leading-none tracking-tight ${wordColor} ${wordmarkClassName}`}
      >
        TERMOIDRICA GS
      </span>
    </span>
  );
}
