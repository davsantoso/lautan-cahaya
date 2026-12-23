"use client";

import { useState } from "react";
import { WhatsappLogo, Envelope, Phone } from "@phosphor-icons/react";
import Reveal from "./reveal";
import { EMAIL, WA_DISPLAY, waLink } from "@/lib/site";

type Errors = { name?: string; need?: string };

export function validate(name: string, need: string): Errors {
  const e: Errors = {};
  if (!name.trim()) e.name = "Nama wajib diisi.";
  if (need.trim().length < 10) e.need = "Tulis kebutuhan Anda, minimal 10 karakter.";
  return e;
}

export default function Contact() {
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);

  function onSubmit(ev: React.FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    const data = new FormData(ev.currentTarget);
    const name = String(data.get("name") ?? "");
    const need = String(data.get("need") ?? "");
    const e = validate(name, need);
    setErrors(e);
    if (Object.keys(e).length) return;
    window.open(waLink(`Halo Lautan Cahaya, saya ${name.trim()}. Saya butuh:\n${need.trim()}`), "_blank", "noopener");
    setSent(true);
  }

  const field =
    "mt-2 w-full rounded-lg border bg-white px-3 py-3 body-3 text-foreground outline-none transition-colors placeholder:text-neutral-400 focus:border-primary focus:ring-2 focus:ring-primary/20";

  return (
    <section id="kontak" aria-labelledby="kontak-heading" className="px-4 py-24 md:px-8">
      <Reveal className="mx-auto grid max-w-6xl gap-8 rounded-3xl bg-primary p-6 text-white md:p-12 lg:grid-cols-2 lg:gap-12">
        <div>
          <h2 id="kontak-heading" className="heading-4 md:heading-3">
            Kirim daftar belanja Anda hari ini
          </h2>
          <p className="mt-4 body-7 text-white/80">
            Konsultasi dan penawaran harga gratis, tanpa kewajiban membeli.
          </p>
          <a
            href={waLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="btn mt-8 bg-secondary text-foreground button-md hover:bg-amber-400 focus-visible:outline-white motion-safe:hover:-translate-y-0.5"
          >
            <WhatsappLogo size={20} weight="fill" aria-hidden />
            Minta penawaran via WhatsApp
          </a>
          <ul className="mt-8 flex flex-col gap-3 body-6 text-white/80">
            <li className="flex items-center gap-3">
              <Phone size={18} aria-hidden /> {WA_DISPLAY}
            </li>
            <li className="flex items-center gap-3">
              <Envelope size={18} aria-hidden />
              <a href={`mailto:${EMAIL}`} className="rounded underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-white">
                {EMAIL}
              </a>
            </li>
          </ul>
        </div>

        {/* Outer rounded-3xl (24px) with 24px+ padding: inner card keeps its own radius */}
        <form noValidate onSubmit={onSubmit} className="rounded-2xl bg-white p-6 text-foreground">
          <h3 className="heading-6">Atau tulis di sini</h3>
          <p className="mt-1 body-6 text-textsoft">Pesan Anda akan dibuka di WhatsApp, tinggal tekan kirim.</p>

          <label className="mt-6 block title-4" htmlFor="name">Nama</label>
          <input
            id="name"
            name="name"
            autoComplete="name"
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? "name-error" : undefined}
            placeholder="Contoh: Budi Santoso"
            className={`${field} ${errors.name ? "border-red-500" : "border-black/10"}`}
          />
          {errors.name && <p id="name-error" className="mt-2 caption-5 text-red-600">{errors.name}</p>}

          <label className="mt-4 block title-4" htmlFor="need">Kebutuhan</label>
          <textarea
            id="need"
            name="need"
            rows={4}
            aria-invalid={!!errors.need}
            aria-describedby={errors.need ? "need-error" : undefined}
            placeholder="Contoh: kabel NYM 2 x 1,5 mm 2 roll, MCB 16A 3 buah"
            className={`${field} ${errors.need ? "border-red-500" : "border-black/10"}`}
          />
          {errors.need && <p id="need-error" className="mt-2 caption-5 text-red-600">{errors.need}</p>}

          <button type="submit" className="btn mt-6 w-full bg-foreground py-3 text-white button-md hover:bg-neutral-800">
            <WhatsappLogo size={20} weight="fill" aria-hidden />
            Lanjutkan ke WhatsApp
          </button>
          {sent && (
            <p role="status" className="mt-3 caption-5 text-textsoft">
              WhatsApp sudah dibuka di tab baru. Kalau tidak muncul, izinkan pop up untuk situs ini.
            </p>
          )}
        </form>
      </Reveal>
    </section>
  );
}
