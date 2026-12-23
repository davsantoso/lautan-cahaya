import { SealCheck, Tag, ChatsCircle, Truck } from "@phosphor-icons/react/dist/ssr";
import Reveal from "./reveal";

const reasons = [
  {
    icon: SealCheck,
    title: "Original dan bergaransi resmi",
    body: "Kami hanya menjual barang asli berstandar SNI. Garansi pabrik tetap berlaku, jadi Anda aman kalau ada kerusakan.",
  },
  {
    icon: Tag,
    title: "Harga grosir untuk jumlah besar",
    body: "Beli satuan untuk perbaikan rumah atau borongan untuk proyek. Makin banyak yang Anda ambil, makin hemat harganya.",
  },
  {
    icon: ChatsCircle,
    title: "Konsultasi gratis sebelum membeli",
    body: "Bingung memilih ukuran kabel atau kapasitas MCB? Ceritakan kebutuhan Anda, kami bantu hitung yang pas.",
  },
  {
    icon: Truck,
    title: "Ambil di toko atau kami antar",
    body: "Pesanan bisa diambil langsung di Bekasi Timur atau dikirim ke rumah dan lokasi proyek Anda.",
  },
];

export default function WhyChooseUs() {
  return (
    <section aria-labelledby="keunggulan" className="bg-surface px-4 py-24 md:px-8">
      <div className="mx-auto max-w-6xl">
        <Reveal className="max-w-[680px]">
          <p className="caption-3 uppercase tracking-wider text-primary">Kenapa Lautan Cahaya</p>
          <h2 id="keunggulan" className="mt-3 heading-4 md:heading-3">
            Belanja listrik tanpa takut salah beli
          </h2>
        </Reveal>

        <ul className="mt-12 grid gap-4 sm:grid-cols-2">
          {reasons.map(({ icon: Icon, title, body }, i) => (
            <Reveal as="li" key={title} delay={i * 0.06}>
              <div className="h-full rounded-2xl border border-black/5 bg-white p-6 transition-transform duration-500 motion-safe:hover:-translate-y-1">
                <span className="flex size-12 items-center justify-center rounded-xl bg-secondary/15 text-foreground">
                  <Icon size={24} weight="duotone" aria-hidden />
                </span>
                <h3 className="mt-6 heading-6">{title}</h3>
                <p className="mt-2 body-3 text-textsoft">{body}</p>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
