"use client";

import { motion, useReducedMotion } from "framer-motion";

export const EASE = [0.22, 1, 0.36, 1] as const;

// Rises 32px and fades in once when it enters the viewport (IntersectionObserver via whileInView).
export default function Reveal({
  children,
  className,
  delay = 0,
  as,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  as?: "li";
}) {
  const reduce = useReducedMotion();
  const M = as === "li" ? motion.li : motion.div;
  return (
    <M
      className={className}
      initial={{ opacity: 0, y: reduce ? 0 : 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, ease: EASE, delay }}
    >
      {children}
    </M>
  );
}
