import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import PageHeader from "@/components/page-header";
import About from "@/components/about";
import Contact from "@/components/contact";

export const metadata = { title: "Lokasi toko | Lautan Cahaya" };

export default function LokasiPage() {
  return (
    <>
      <Navbar />
      <main id="main">
        <PageHeader title="Lokasi toko">
          Kunjungi toko kami untuk melihat produk secara langsung dan berkonsultasi soal kebutuhan listrik Anda.
        </PageHeader>
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
