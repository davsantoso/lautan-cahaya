import Image from "next/image";
import Reveal from "./reveal";

const categories = [
  { src: "/img/lampu.png", alt: "Paket lampu LED Hannochs Sonic 10 watt", title: "Lampu dan penerangan", body: "Lampu LED hemat energi untuk rumah, toko, dan kantor." },
  { src: "/img/kabel.png", alt: "Gulungan kabel NYM Eterna 2 x 1,5 mm", title: "Kabel instalasi", body: "Kabel instalasi berbagai ukuran untuk rumah dan proyek." },
  { src: "/img/mcb.png", alt: "MCB Schneider Electric Domae 3 phase C32", title: "MCB dan panel", body: "MCB dan komponen distribusi untuk instalasi rumah sampai gedung." },
  { src: "/img/stop.png", alt: "Stop kontak empat lubang warna putih", title: "Saklar dan stop kontak", body: "Saklar dan stop kontak untuk setiap ruangan." },
  { src: "/img/roll.png", alt: "Kabel roll Uticon 10 meter empat lubang", title: "Kabel roll", body: "Kabel roll untuk kebutuhan kerja dan acara." },
];

export default function Gallery() {
  return (
    <section aria-label="Kategori produk" className="px-4 pb-24 md:px-8">
      <ul className="mx-auto grid max-w-6xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((c, i) => (
          <Reveal as="li" key={c.src} delay={(i % 3) * 0.06}>
            <article className="group h-full rounded-2xl border border-black/5 bg-white p-2">
              <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-white">
                <Image
                  src={c.src}
                  alt={c.alt}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="object-contain p-6 transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-4">
                <h2 className="heading-6">{c.title}</h2>
                <p className="mt-2 body-6 text-textsoft">{c.body}</p>
              </div>
            </article>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
