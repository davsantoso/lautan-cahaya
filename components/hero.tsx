"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, WhatsappLogo, SealCheck } from "@phosphor-icons/react";
import { EASE } from "./reveal";
import { waLink } from "@/lib/site";

const products = [
  { src: "/img/mcb.png", alt: "MCB Schneider Electric Domae 3 phase C32", label: "MCB dan panel" },
  { src: "/img/kabel.png", alt: "Gulungan kabel NYM Eterna 2 x 1,5 mm", label: "Kabel instalasi" },
  { src: "/img/stop.png", alt: "Stop kontak empat lubang warna putih", label: "Stop kontak" },
  { src: "/img/roll.png", alt: "Kabel roll Uticon 10 meter empat lubang", label: "Kabel roll" },
];

export default function Hero() {
  const reduce = useReducedMotion();
  const enter = (delay: number) => ({
    initial: { opacity: 0, y: reduce ? 0 : 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, ease: EASE, delay },
  });

  return (
    <section className="px-4 pt-32 pb-16 md:px-8 md:pt-40 md:pb-24">
      <div className="mx-auto max-w-6xl">
        <motion.p {...enter(0)} className="mb-6 inline-flex items-center gap-2 rounded-full border border-black/10 bg-white px-3 py-1 body-5 text-textsoft">
          <span className="size-2 rounded-full bg-secondary" aria-hidden />
          Toko listrik di Bekasi Timur
        </motion.p>

        <motion.h1 {...enter(0.08)} className="max-w-[680px] heading-3 text-hero md:heading-2 lg:heading-1">
          Perlengkapan listrik <br className="hidden md:block" />
          untuk rumah, toko, <br className="hidden md:block" />
          dan proyek Anda
        </motion.h1>

        <motion.p {...enter(0.16)} className="mt-6 max-w-[680px] body-7 text-textsoft">
          Lampu, kabel, MCB, stop kontak, sampai material panel. Kirim daftar belanja Anda,
          kami balas dengan harga dan ketersediaan stok.
        </motion.p>

        <motion.div {...enter(0.24)} className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
          <a
            href={waLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="btn bg-secondary text-foreground button-md shadow-sm hover:bg-amber-400 motion-safe:hover:-translate-y-0.5"
          >
            <WhatsappLogo size={20} weight="fill" aria-hidden />
            Minta penawaran via WhatsApp
          </a>
          <p className="flex items-center gap-2 body-6 text-textsoft">
            <SealCheck size={18} weight="fill" className="shrink-0 text-primary" aria-hidden />
            Produk original bergaransi resmi, melayani Bekasi lebih dari 10 tahun
          </p>
        </motion.div>

        <ul className="mt-16 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
          {products.map((p, i) => (
            <motion.li
              key={p.src}
              {...enter(0.32 + i * 0.06)}
              className="group rounded-2xl border border-black/5 bg-white p-2"
            >
              <div className="relative aspect-square overflow-hidden rounded-lg bg-white">
                <Image
                  src={p.src}
                  alt={p.alt}
                  fill
                  sizes="(min-width: 768px) 25vw, 50vw"
                  priority={i < 2}
                  className="object-contain p-4 transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <p className="px-2 pt-2 pb-1 title-4 text-foreground">{p.label}</p>
            </motion.li>
          ))}
        </ul>
        <Link
          href="/produk"
          className="mt-6 inline-flex items-center gap-2 rounded-lg body-5 text-textsoft transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-primary"
        >
          Lihat semua kategori produk
          <ArrowRight size={16} aria-hidden />
        </Link>
      </div>
    </section>
  );
}
