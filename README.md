# Lautan Cahaya

Website profil perusahaan untuk **Lautan Cahaya Elektrik**, toko perlengkapan listrik di Bekasi Timur yang melayani pembelian eceran dan pengadaan material proyek.

Tujuan utama situs ini adalah mengarahkan pengunjung untuk **meminta penawaran harga lewat WhatsApp**. Semua tombol aksi di situs bermuara ke sana.

## Teknologi

| Kebutuhan | Pilihan |
|---|---|
| Framework | [Next.js 16](https://nextjs.org/) (App Router) dengan React 19 |
| Bahasa | TypeScript |
| Styling | [Tailwind CSS v4](https://tailwindcss.com/) |
| Animasi | [Framer Motion](https://motion.dev/) |
| Ikon | [Phosphor Icons](https://phosphoricons.com/) |
| Font | Poppins melalui `next/font` |

## Memulai

Prasyarat: Node.js 20.9 atau lebih baru (syarat minimum Next.js 16).

```bash
npm install
npm run dev
```

Buka `http://localhost:3000`.

### Perintah yang tersedia

| Perintah | Fungsi |
|---|---|
| `npm run dev` | Menjalankan server pengembangan |
| `npm run build` | Membuat build produksi (semua halaman dirender statis) |
| `npm start` | Menjalankan hasil build produksi |
| `npm run lint` | Memeriksa kode dengan ESLint |

## Halaman

| Route | Isi |
|---|---|
| `/` | Hero, tagline, keunggulan, cara pesan, tentang dan lokasi, FAQ, form kontak |
| `/tentang` | Profil toko dan keunggulan |
| `/produk` | Kategori produk |
| `/layanan` | Daftar layanan dan cara pesan |
| `/lokasi` | Alamat, jam buka, peta, dan form kontak |
| Route lain | Halaman 404 khusus (`app/not-found.tsx`) |

## Struktur proyek

```
app/
  layout.tsx        Font, metadata SEO, link "Langsung ke konten"
  page.tsx          Beranda
  globals.css       Token warna, gaya teks, dan utilitas tombol
  not-found.tsx     Halaman 404
  tentang/ produk/ layanan/ lokasi/
components/
  navbar.tsx        Navigasi mengambang dan menu mobile layar penuh
  hero.tsx          Hero dan barisan produk
  tagline.tsx       Teks besar yang menyala kata demi kata saat di-scroll
  why-choose-us.tsx Keunggulan toko
  steps.tsx         Tiga langkah cara pesan
  services.tsx      Daftar layanan
  about.tsx         Profil toko, alamat, jam buka, dan peta
  gallery.tsx       Kategori produk
  faq.tsx           Pertanyaan umum
  contact.tsx       Ajakan akhir dan form yang membuka WhatsApp
  footer.tsx        Footer
  page-header.tsx   Judul untuk halaman selain beranda
  reveal.tsx        Animasi muncul saat di-scroll dan kurva animasi bersama
lib/
  site.ts           Data kontak toko dan daftar menu
public/img/         Foto produk
```

## Mengubah data toko

Nomor WhatsApp, email, alamat, jam buka, tautan peta, dan daftar menu disimpan di satu tempat, yaitu [`lib/site.ts`](lib/site.ts). Ubah file ini, maka seluruh halaman ikut berubah.

> **Penting:** nomor WhatsApp di `lib/site.ts` masih nomor contoh. Ganti `WA_NUMBER` (format `62...` tanpa tanda plus) dan `WA_DISPLAY` dengan nomor asli sebelum situs dipublikasikan.

## Sistem desain

Semua nilai visual didefinisikan di [`app/globals.css`](app/globals.css). Gunakan token dan kelas yang sudah ada alih alih menulis nilai baru.

**Warna**

| Token | Nilai | Penggunaan |
|---|---|---|
| `foreground` | `#0a0a0a` | Teks utama, tombol sekunder |
| `textsoft` | `#57534e` | Teks pendukung |
| `primary` | `#1e3a8a` | Label section, blok ajakan akhir, fokus |
| `secondary` | `#f59e0b` | Tombol aksi utama dan aksen |
| `surface` | `#f5f5f4` | Latar section selang seling |

**Gaya teks.** Teks memakai kelas bernama, bukan kombinasi ukuran dan ketebalan lepas: `heading-1` sampai `heading-6`, `title-2` sampai `title-4`, `body-3` sampai `body-7`, `button-md`, `button-sm`, `caption-3`, dan `caption-5`. Semua ukurannya mengikuti skala bawaan Tailwind.

**Tombol.** Kelas `btn` sudah mencakup padding, radius, efek tekan, dan cincin fokus. Tinggal tambahkan warna, misalnya `btn bg-secondary text-foreground button-md`.

**Animasi.** Semua transisi memakai kurva `cubic-bezier(0.22, 1, 0.36, 1)`, yang diatur sebagai default Tailwind dan diekspor sebagai `EASE` dari `components/reveal.tsx`. Bungkus elemen dengan `<Reveal>` agar muncul saat di-scroll. Animasi otomatis dikurangi untuk pengguna yang mengaktifkan pengaturan "kurangi gerakan".

## Deployment

Proyek ini bisa di-deploy ke [Vercel](https://vercel.com/) tanpa konfigurasi tambahan, atau ke server Node.js mana pun dengan `npm run build` lalu `npm start`.

Sebelum dipublikasikan, pastikan:

- [ ] Nomor WhatsApp di `lib/site.ts` sudah diganti dengan nomor asli
- [ ] `app/favicon.ico` sudah diganti dengan logo toko
- [ ] Gambar pratinjau untuk media sosial (`app/opengraph-image.png`) sudah ditambahkan
- [ ] Halaman kebijakan privasi sudah dibuat jika situs mengumpulkan data pengunjung
