"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Lightning, WhatsappLogo } from "@phosphor-icons/react";
import { EASE } from "./reveal";
import { NAV_LINKS, waLink } from "@/lib/site";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link href="/" className={`flex items-center gap-2 rounded-lg title-3 text-foreground focus-visible:outline-2 focus-visible:outline-primary ${className}`}>
      <span className="flex size-8 items-center justify-center rounded-lg bg-secondary text-foreground">
        <Lightning size={18} weight="fill" aria-hidden />
      </span>
      Lautan Cahaya
    </Link>
  );
}

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));
  const items = [...NAV_LINKS, { name: "Minta penawaran", href: waLink() }];

  return (
    <header className="fixed inset-x-0 top-4 z-50 flex justify-center px-4">
      <nav
        aria-label="Navigasi utama"
        className="relative z-10 flex w-full items-center justify-between gap-2 rounded-2xl border border-black/5 bg-white/70 p-2 pl-3 shadow-sm backdrop-blur-md md:w-auto md:justify-center"
      >
        <Logo className="mr-2" />

        <ul className="hidden items-center md:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                aria-current={isActive(link.href) ? "page" : undefined}
                className="block rounded-lg px-3 py-2 body-5 text-textsoft transition-colors hover:bg-black/5 hover:text-foreground focus-visible:outline-2 focus-visible:outline-primary aria-[current=page]:bg-black/5 aria-[current=page]:text-foreground"
              >
                {link.name}
              </Link>
            </li>
          ))}
        </ul>

        <a
          href={waLink()}
          target="_blank"
          rel="noopener noreferrer"
          className="btn ml-2 hidden bg-foreground text-white button-sm hover:bg-neutral-800 md:inline-flex"
        >
          <WhatsappLogo size={18} weight="fill" aria-hidden />
          Minta penawaran
        </a>

        <button
          type="button"
          aria-label={open ? "Tutup menu" : "Buka menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
          className="relative flex size-10 items-center justify-center rounded-lg transition-colors hover:bg-black/5 focus-visible:outline-2 focus-visible:outline-primary active:scale-[0.98] md:hidden"
        >
          {/* Two lines that rotate into an X */}
          <motion.span
            initial={false}
            className="absolute h-0.5 w-5 rounded-full bg-foreground"
            animate={open ? { y: 0, rotate: 45 } : { y: -4, rotate: 0 }}
            transition={{ duration: 0.5, ease: EASE }}
          />
          <motion.span
            initial={false}
            className="absolute h-0.5 w-5 rounded-full bg-foreground"
            animate={open ? { y: 0, rotate: -45 } : { y: 4, rotate: 0 }}
            transition={{ duration: 0.5, ease: EASE }}
          />
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="fixed inset-0 bg-white/95 backdrop-blur-xl md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: EASE }}
          >
            <ul className="flex flex-col gap-2 px-6 pt-24">
              {items.map((item, i) => {
                const external = item.href.startsWith("http");
                return (
                  <motion.li
                    key={item.href}
                    initial={{ opacity: 0, y: reduce ? 0 : 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, ease: EASE, delay: Math.min(i * 0.06, 0.4) }}
                  >
                    {external ? (
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => setOpen(false)}
                        className="btn mt-4 w-full bg-secondary py-3 text-foreground button-md"
                      >
                        <WhatsappLogo size={20} weight="fill" aria-hidden />
                        {item.name}
                      </a>
                    ) : (
                      <Link
                        href={item.href}
                        onClick={() => setOpen(false)}
                        aria-current={isActive(item.href) ? "page" : undefined}
                        className="block rounded-xl px-3 py-3 heading-5 text-textsoft transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-primary aria-[current=page]:bg-surface aria-[current=page]:text-foreground"
                      >
                        {item.name}
                      </Link>
                    )}
                  </motion.li>
                );
              })}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
