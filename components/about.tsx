import { MapPin, Clock, ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import Reveal from "./reveal";
import { ADDRESS_LINES, HOURS, MAPS_EMBED, MAPS_URL } from "@/lib/site";

export default function About() {
  return (
    <section id="tentang" aria-labelledby="tentang-heading" className="px-4 py-24 md:px-8">
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2">
        <Reveal>
          <p className="caption-3 uppercase tracking-wider text-primary">Tentang kami</p>
          <h2 id="tentang-heading" className="mt-3 heading-4 md:heading-3">
            Toko listrik tetangga Anda di Bekasi Timur
          </h2>
          <p className="mt-6 body-3 text-textsoft">
            Lebih dari 10 tahun Lautan Cahaya melayani pemilik rumah, tukang listrik, dan kontraktor
            di Bekasi. Kami menyediakan produk kelistrikan yang aman dan berstandar SNI, dengan
            pelayanan yang sabar menjawab pertanyaan sekecil apa pun.
          </p>

          <dl className="mt-8 grid gap-6 sm:grid-cols-2">
            <div className="flex gap-3">
              <MapPin size={24} weight="duotone" className="shrink-0 text-primary" aria-hidden />
              <div>
                <dt className="title-3">Alamat</dt>
                <dd className="mt-1 body-6 text-textsoft">
                  {ADDRESS_LINES.map((l) => (
                    <span key={l} className="block">{l}</span>
                  ))}
                </dd>
              </div>
            </div>
            <div className="flex gap-3">
              <Clock size={24} weight="duotone" className="shrink-0 text-primary" aria-hidden />
              <div>
                <dt className="title-3">Jam buka</dt>
                <dd className="mt-1 body-6 text-textsoft">{HOURS}</dd>
              </div>
            </div>
          </dl>

          <a
            href={MAPS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn mt-8 border border-black/10 bg-white text-foreground button-md hover:bg-surface"
          >
            Petunjuk arah
            <ArrowUpRight size={18} aria-hidden />
          </a>
        </Reveal>

        <Reveal delay={0.1} className="rounded-2xl border border-black/5 bg-surface p-2">
          <iframe
            src={MAPS_EMBED}
            title="Peta lokasi toko Lautan Cahaya di Bekasi Timur"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="aspect-[4/3] w-full rounded-lg border-0"
          />
        </Reveal>
      </div>
    </section>
  );
}
