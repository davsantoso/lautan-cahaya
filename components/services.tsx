import { Lightbulb, Wrench, Buildings, ShieldCheck } from "@phosphor-icons/react/dist/ssr";
import Reveal from "./reveal";

const services = [
  {
    icon: Lightbulb,
    title: "Penjualan produk listrik",
    body: "Lampu, kabel, saklar, stop kontak, MCB, dan perlengkapan distribusi listrik untuk rumah sampai industri.",
  },
  {
    icon: Wrench,
    title: "Konsultasi instalasi",
    body: "Kami bantu merencanakan dan memilih produk yang aman dan sesuai daya listrik bangunan Anda.",
  },
  {
    icon: Buildings,
    title: "Pengadaan proyek",
    body: "Suplai material kelistrikan dalam jumlah besar untuk proyek perumahan, komersial, dan industri.",
  },
  {
    icon: ShieldCheck,
    title: "Garansi dan purna jual",
    body: "Produk dilengkapi garansi resmi. Bawa nota pembelian, kami bantu proses klaim ke pabrik.",
  },
];

export default function Services() {
  return (
    <section aria-label="Daftar layanan" className="px-4 pb-8 md:px-8">
      <ul className="mx-auto grid max-w-6xl gap-4 sm:grid-cols-2">
        {services.map(({ icon: Icon, title, body }, i) => (
          <Reveal as="li" key={title} delay={i * 0.06} className="rounded-2xl bg-surface p-6">
            <Icon size={28} weight="duotone" className="text-primary" aria-hidden />
            <h2 className="mt-6 heading-6">{title}</h2>
            <p className="mt-2 body-3 text-textsoft">{body}</p>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
