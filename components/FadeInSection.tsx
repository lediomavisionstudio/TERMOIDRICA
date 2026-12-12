"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  className?: string;
  /** Stagger delay in seconds */
  delay?: number;
  /** Direction the element slides in FROM */
  from?: "up" | "down" | "left" | "right";
  /** Slide distance in px (default 40) */
  distance?: number;
  as?: "div" | "section" | "li" | "article" | "figure";
};

/**
 * Wraps any content and reveals it when it scrolls into view (once).
 * Per evitare overflow orizzontale su mobile, il reveal usa SOLO opacity +
 * translateY (mai translateX): `from` controlla solo il verso verticale
 * ("down" entra dall'alto, tutti gli altri dal basso). Rispetta
 * prefers-reduced-motion (solo fade, nessuno spostamento).
 */
export default function FadeInSection({
  children,
  className,
  delay = 0,
  from = "up",
  distance = 40,
  as = "div",
}: Props) {
  const MotionTag = motion[as] as typeof motion.div;
  const reduceMotion = useReducedMotion();

  const y = reduceMotion ? 0 : from === "down" ? -distance : distance;

  return (
    <MotionTag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{
        type: "spring",
        stiffness: 90,
        damping: 18,
        mass: 0.8,
        delay,
      }}
    >
      {children}
    </MotionTag>
  );
}
