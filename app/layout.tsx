import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Lautan Cahaya | Toko perlengkapan listrik di Bekasi Timur",
  description:
    "Lampu, kabel, MCB, stop kontak, dan material panel original bergaransi resmi. Konsultasi dan penawaran harga gratis lewat WhatsApp.",
  openGraph: {
    title: "Lautan Cahaya | Toko perlengkapan listrik di Bekasi Timur",
    description:
      "Lampu, kabel, MCB, stop kontak, dan material panel original bergaransi resmi.",
    locale: "id_ID",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" className="scroll-smooth">
      <body className={`${poppins.className} bg-background text-foreground antialiased overflow-x-hidden selection:bg-secondary selection:text-foreground`}>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] btn bg-foreground text-white button-sm"
        >
          Langsung ke konten
        </a>
        {children}
      </body>
    </html>
  );
}
