import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import PageHeader from "@/components/page-header";
import Gallery from "@/components/gallery";
import Contact from "@/components/contact";

export const metadata = { title: "Kategori produk | Lautan Cahaya" };

export default function ProdukPage() {
  return (
    <>
      <Navbar />
      <main id="main">
        <PageHeader title="Kategori produk">
          Perlengkapan listrik untuk perbaikan rumah sampai proyek besar. Tidak menemukan barang yang Anda cari? Tanyakan stoknya lewat WhatsApp.
        </PageHeader>
        <Gallery />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
