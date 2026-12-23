"use client";

import { useRef, useState } from "react";
import { motion, useMotionValueEvent, useReducedMotion, useScroll } from "framer-motion";
import { EASE } from "./reveal";

const TEXT =
  "Dari satu saklar untuk kamar tidur sampai ratusan meter kabel untuk proyek gedung, semuanya bisa Anda dapatkan di satu toko.";
const WORDS = TEXT.split(" ");

export default function Tagline() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const [lit, setLit] = useState(0);
  // useScroll is rAF throttled by framer; words light up one by one as progress crosses each index.
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 55%"] });
  useMotionValueEvent(scrollYProgress, "change", (p) => setLit(Math.round(p * WORDS.length)));

  return (
    <section ref={ref} aria-label="Tentang Lautan Cahaya" className="px-4 py-24 md:px-8 md:py-24">
      <p className="mx-auto max-w-[680px] heading-4 text-foreground md:heading-3">
        {WORDS.map((word, i) => (
          <motion.span
            key={i}
            initial={false}
            animate={{ opacity: reduce || i < lit ? 1 : 0.3 }}
            transition={{ duration: 0.5, ease: EASE }}
          >
            {word}{" "}
          </motion.span>
        ))}
      </p>
    </section>
  );
}
