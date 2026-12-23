import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import PageHeader from "@/components/page-header";
import About from "@/components/about";
import WhyChooseUs from "@/components/why-choose-us";

export const metadata = { title: "Tentang kami | Lautan Cahaya" };

export default function TentangPage() {
  return (
    <>
      <Navbar />
      <main id="main">
        <PageHeader title="Tentang Lautan Cahaya">
          Toko perlengkapan listrik di Bekasi Timur yang melayani rumah, toko, dan proyek selama lebih dari 10 tahun.
        </PageHeader>
        <About />
        <WhyChooseUs />
      </main>
      <Footer />
    </>
  );
}
