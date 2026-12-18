"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { COMPANY } from "@/lib/data";

const POINTS = [
  {
    label: "Preventivo gratuito e senza impegno",
    icon: (
      <path d="M9 11.5 11 13.5 15.5 9M12 3l7 3v5c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3Z" strokeLinecap="round" strokeLinejoin="round" />
    ),
    color: "text-teal-400 bg-teal-500/15",
  },
  {
    label: "Pronto intervento 7 giorni su 7",
    icon: (
      <path d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z" strokeLinecap="round" strokeLinejoin="round" />
    ),
    color: "text-fire-500 bg-fire-500/15",
  },
  {
    label: "Materiali certificati e lavoro garantito",
    icon: (
      <path d="M12 3l7 3v5c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3Z M9.5 11.5 11.5 13.5 15 10" strokeLinecap="round" strokeLinejoin="round" />
    ),
    color: "text-teal-400 bg-teal-500/15",
  },
];

const TITLE_WORDS = ["Il", "benessere", "della", "tua", "casa,"];

// Benefici versione mobile: etichette dedicate + icone coerenti (tutte verde acqua).
const MOBILE_POINTS = [
  { label: "Preventivo gratuito e senza impegno", icon: POINTS[0].icon },
  { label: "Pronto intervento 7 giorni su 7", icon: POINTS[1].icon },
  { label: "Materiali certificati, lavoro garantito", icon: POINTS[2].icon },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.2 } },
};
const wordUp = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  // Parallax: lo sfondo scorre più lento del contenuto
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.08, 1.2]);

  // Il parallax (trasformazioni legate allo scroll) è costoso su mobile e causa
  // lag: lo attiviamo solo da desktop (>=768px). Su mobile l'hero resta statico.
  const [parallax, setParallax] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const update = () => setParallax(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const phoneHref = `tel:${COMPANY.phone.replace(/\s/g, "")}`;

  return (
    <section
      id="top"
      ref={ref}
      className="relative flex flex-col overflow-hidden bg-night-900 min-h-screen supports-[height:100svh]:min-h-[100svh] md:min-h-0 md:items-start md:py-40 lg:py-48 lg:pt-[100px]"
    >
      {/* Sfondo con parallax (solo desktop) */}
      <motion.div
        style={parallax ? { y: bgY, scale: bgScale } : undefined}
        className="absolute inset-0"
      >
        <Image
          src="/hero-impianto.webp"
          alt="Impianto termoidraulico Termoidrica GS: caldaia, pompa di calore e collettori in rame"
          fill
          sizes="100vw"
          className="object-cover object-[70%_60%] md:object-center"
          priority
        />
      </motion.div>

      {/* Overlay: scuro a sinistra + gradiente dal basso (night) verso trasparente.
          Su mobile (<md) e' rinforzato per garantire il contrasto WCAG AA del testo,
          senza spegnere del tutto l'impianto sullo sfondo. */}
      <div className="absolute inset-0 bg-gradient-to-r from-night-900/92 via-night-900/68 to-night-900/38 md:from-night-900/95 md:via-night-900/55 md:to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-night-900 via-night-900/30 to-night-900/15 md:via-night-900/15 md:to-transparent" />
      {/* Scrim extra uniforme su mobile per leggibilita del testo sopra l'impianto */}
      <div className="absolute inset-0 bg-night-900/25 md:hidden" />
      {/* Overlay verticale (solo mobile) rinforzato nella zona titolo+paragrafo:
          scuro in alto/centro, si dissolve verso il basso per non spegnere
          l'impianto nella parte inferiore. */}
      <div
        className="absolute inset-0 md:hidden"
        style={{
          background:
            "linear-gradient(to bottom, rgba(8,16,30,0.80) 0%, rgba(8,16,30,0.70) 38%, rgba(8,16,30,0.55) 58%, rgba(8,16,30,0) 80%)",
        }}
      />
      {/* Bagliore caldo (blur pesante: nascosto su mobile per performance) */}
      <div className="pointer-events-none absolute -bottom-32 -right-24 hidden h-96 w-96 rounded-full bg-fire-500/20 blur-[120px] md:block" />
      <div className="pointer-events-none absolute top-24 right-1/3 hidden h-80 w-80 rounded-full bg-teal-500/10 blur-[120px] md:block" />

      {/* ===================== CONTENUTO MOBILE (<md) — full screen ===================== */}
      <div
        className="container-x relative z-10 flex flex-1 flex-col md:hidden"
        style={{
          paddingTop: "calc(80px + env(safe-area-inset-top) + 0.75rem)",
          paddingBottom: "calc(env(safe-area-inset-bottom) + 1rem)",
        }}
      >
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="flex flex-1 flex-col justify-between gap-6 [@media(max-height:700px)]:gap-4"
        >
          {/* TOP — badge */}
          <motion.div
            variants={wordUp}
            className="inline-flex w-fit items-center gap-2 rounded-full bg-teal-500/15 px-3 py-1.5"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-teal-400" />
            <span className="text-[11px] font-semibold uppercase tracking-wide text-teal-400">
              Dal 2001 in Puglia
            </span>
          </motion.div>

          {/* MIDDLE — titolo + paragrafo + CTA */}
          <div className="max-w-xl">
            <motion.h1
              variants={wordUp}
              className="font-display font-extrabold normal-case text-white [text-wrap:balance]"
              style={{ fontSize: "clamp(1.75rem, 7vw, 2.25rem)", lineHeight: 1.12, letterSpacing: "-0.01em" }}
            >
              Il benessere della tua casa,{" "}
              <span className="bg-gradient-to-r from-teal-400 to-teal-500 bg-clip-text text-transparent">
                impianti che durano
              </span>
            </motion.h1>

            <motion.p
              variants={wordUp}
              className="mt-4 text-[15px] font-medium normal-case [@media(max-height:700px)]:mt-3 [@media(max-height:640px)]:hidden"
              style={{
                color: "#EAF0F8",
                lineHeight: 1.6,
                maxWidth: "34ch",
                textShadow: "0 1px 12px rgba(0,0,0,0.45)",
              }}
            >
              {COMPANY.name} di {COMPANY.owner} realizza impianti idraulici, termici
              e di climatizzazione in tutta la {COMPANY.region}. Affidabilità,
              efficienza e assistenza continua.
            </motion.p>

            <motion.div
              variants={wordUp}
              className="mt-6 flex flex-col gap-3 [@media(max-height:700px)]:mt-4 [@media(max-height:700px)]:gap-2.5"
            >
              <a
                href="#contatti"
                className="flex h-12 w-full items-center justify-center rounded-full bg-teal-500 px-6 text-[15px] font-bold text-night-900 shadow-glow-teal transition-colors active:bg-teal-400"
              >
                Richiedi preventivo gratuito
              </a>
              <a
                href={phoneHref}
                className="flex h-12 w-full items-center justify-center gap-2 rounded-full border border-teal-400 px-6 text-[15px] font-semibold text-teal-400 transition-colors active:bg-teal-500/10"
              >
                <svg className="h-[18px] w-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.9}>
                  <path d="M4 5c0 8 7 15 15 15l2-4-5-2-2 2a12 12 0 0 1-6-6l2-2-2-5-4 2Z" strokeLinejoin="round" />
                </svg>
                Chiama ora
              </a>
            </motion.div>
          </div>

          {/* BOTTOM — benefici */}
          <motion.ul variants={wordUp} className="space-y-3 [@media(max-height:700px)]:space-y-2">
            {MOBILE_POINTS.map((p) => (
              <li key={p.label} className="flex items-center gap-3 text-white/90">
                <span className="flex h-[32px] w-[32px] shrink-0 items-center justify-center rounded-[9px] bg-teal-500/[0.16] text-teal-400">
                  <svg className="h-[18px] w-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.9}>
                    {p.icon}
                  </svg>
                </span>
                <span className="text-[14px] font-medium leading-snug">{p.label}</span>
              </li>
            ))}
          </motion.ul>
        </motion.div>

        {/* Chevron scroll (mobile) -> #storia */}
        <motion.a
          href="#storia"
          aria-label="Scorri verso il basso"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="mx-auto mt-3 flex h-9 w-9 items-center justify-center text-white/55"
        >
          <svg
            className="h-6 w-6 animate-bounce-down motion-reduce:animate-none"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </motion.a>
      </div>

      {/* ===================== CONTENUTO DESKTOP (>=md) — invariato ===================== */}
      <div className="container-x relative z-10 hidden py-8 sm:py-12 md:block">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="max-w-2xl"
        >
          {/* Titolo con reveal parola per parola */}
          <h1 className="font-display text-[2.2rem] font-semibold uppercase leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
            <span className="flex flex-wrap gap-x-4">
              {TITLE_WORDS.map((w, i) => (
                <span key={i} className="overflow-hidden py-0.5">
                  <motion.span variants={wordUp} className="inline-block">
                    {w}
                  </motion.span>
                </span>
              ))}
            </span>
            <span className="mt-1 block overflow-hidden">
              <motion.span
                variants={wordUp}
                className="inline-block bg-gradient-to-r from-teal-400 to-teal-500 bg-clip-text text-transparent"
              >
                impianti che durano
              </motion.span>
            </span>
          </h1>

          <motion.p
            variants={wordUp}
            className="mt-6 max-w-2xl text-sm font-sans normal-case leading-relaxed text-white/75 sm:mt-8 sm:text-base"
          >
            {COMPANY.name} di {COMPANY.owner} realizza impianti idraulici,
            termici e di climatizzazione per privati e aziende in tutta la{" "}
            {COMPANY.region}. Affidabilità, efficienza e assistenza continua.
          </motion.p>

          {/* Bullet points con icone custom */}
          <motion.ul variants={wordUp} className="mt-8 space-y-4 sm:mt-10">
            {POINTS.map((p) => (
              <li key={p.label} className="flex items-center gap-3.5 text-white/90">
                <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${p.color}`}>
                  <svg className="h-4.5 w-4.5" style={{ width: 18, height: 18 }} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.9}>
                    {p.icon}
                  </svg>
                </span>
                <span className="text-sm font-medium">{p.label}</span>
              </li>
            ))}
          </motion.ul>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.a
        href="#storia"
        aria-label="Scorri verso il basso"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.8 }}
        className="absolute bottom-7 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 text-white/60 md:flex"
      >
        <span className="text-[10px] font-semibold uppercase tracking-[0.25em]">Scopri</span>
        <span className="flex h-9 w-5.5 justify-center rounded-full border border-white/40 p-1" style={{ width: 22 }}>
          <span className="h-2 w-1 animate-bounce-down rounded-full bg-white/80" />
        </span>
      </motion.a>
    </section>
  );
}
