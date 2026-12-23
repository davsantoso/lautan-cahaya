import { Plus } from "@phosphor-icons/react/dist/ssr";
import Reveal from "./reveal";
import { ADDRESS_LINES, HOURS } from "@/lib/site";

const faqs = [
  {
    q: "Apakah semua produk di Lautan Cahaya original?",
    a: "Ya. Kami hanya menjual produk asli berstandar SNI dengan garansi resmi dari pabrik.",
  },
  {
    q: "Bisakah saya membeli dalam jumlah besar untuk proyek?",
    a: "Bisa. Kirim daftar material lewat WhatsApp, kami siapkan penawaran dengan harga grosir.",
  },
  {
    q: "Apakah ada konsultasi sebelum membeli?",
    a: "Ada, dan gratis. Ceritakan kebutuhan instalasi Anda, kami bantu memilih ukuran kabel, kapasitas MCB, dan komponen yang sesuai.",
  },
  {
    q: "Apakah pesanan bisa dikirim ke lokasi saya?",
    a: "Bisa. Ongkos dan perkiraan waktu kirim kami sampaikan bersama penawaran harga, jadi Anda tahu total biayanya di awal.",
  },
  {
    q: "Bagaimana cara klaim garansi?",
    a: "Bawa produk beserta nota pembelian ke toko. Kami bantu proses klaim ke pabrik sesuai ketentuan garansi dari setiap merek.",
  },
  {
    q: "Kapan toko buka?",
    a: `${HOURS}. Anda juga bisa mengirim pesan WhatsApp di luar jam buka, kami balas saat toko buka.`,
  },
  {
    q: "Di mana alamat tokonya?",
    a: `${ADDRESS_LINES.join(", ")}.`,
  },
];

export default function Faq() {
  return (
    <section aria-labelledby="faq-heading" className="bg-surface px-4 py-24 md:px-8">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1fr_2fr]">
        <Reveal>
          <p className="caption-3 uppercase tracking-wider text-primary">Pertanyaan umum</p>
          <h2 id="faq-heading" className="mt-3 heading-4 md:heading-3">Yang sering ditanyakan</h2>
        </Reveal>

        <Reveal delay={0.1} className="flex flex-col gap-3">
          {faqs.map((f) => (
            <details key={f.q} className="group rounded-2xl border border-black/5 bg-white">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-2xl p-6 title-2 transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-primary [&::-webkit-details-marker]:hidden">
                {f.q}
                <Plus size={20} className="shrink-0 transition-transform duration-500 group-open:rotate-45" aria-hidden />
              </summary>
              <p className="px-6 pb-6 body-3 text-textsoft">{f.a}</p>
            </details>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
