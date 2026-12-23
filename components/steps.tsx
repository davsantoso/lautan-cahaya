import { WhatsappLogo } from "@phosphor-icons/react/dist/ssr";
import Reveal from "./reveal";
import { waLink } from "@/lib/site";

const steps = [
  {
    title: "Kirim daftar kebutuhan",
    body: "Ketik daftar barang di WhatsApp. Foto catatan belanja atau gambar rencana instalasi juga bisa.",
  },
  {
    title: "Terima penawaran harga",
    body: "Kami cek stok lalu kirim rincian harga per item, termasuk ongkos kirim kalau perlu diantar.",
  },
  {
    title: "Ambil atau terima kiriman",
    body: "Setelah Anda setuju, barang siap diambil di toko atau kami antar ke alamat Anda.",
  },
];

export default function Steps() {
  return (
    <section aria-labelledby="cara-pesan" className="px-4 py-24 md:px-8">
      <div className="mx-auto max-w-6xl">
        <Reveal className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-[680px]">
            <p className="caption-3 uppercase tracking-wider text-primary">Cara pesan</p>
            <h2 id="cara-pesan" className="mt-3 heading-4 md:heading-3">
              Tiga langkah dari daftar belanja sampai barang di tangan
            </h2>
          </div>
          <a
            href={waLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="btn shrink-0 bg-foreground text-white button-md hover:bg-neutral-800"
          >
            <WhatsappLogo size={20} weight="fill" aria-hidden />
            Kirim daftar sekarang
          </a>
        </Reveal>

        <ol className="mt-12 grid gap-4 md:grid-cols-3">
          {steps.map((s, i) => (
            <Reveal as="li" key={s.title} delay={i * 0.06} className="rounded-2xl border border-black/10 p-6">
              <span className="flex size-10 items-center justify-center rounded-full bg-secondary title-3 text-foreground">
                {i + 1}
              </span>
              <h3 className="mt-6 heading-6">{s.title}</h3>
              <p className="mt-2 body-3 text-textsoft">{s.body}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
