import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import PageHeader from "@/components/page-header";
import Services from "@/components/services";
import Steps from "@/components/steps";
import Contact from "@/components/contact";

export const metadata = { title: "Layanan | Lautan Cahaya" };

export default function LayananPage() {
  return (
    <>
      <Navbar />
      <main id="main">
        <PageHeader title="Layanan kami">
          Selain menjual produk, kami membantu Anda merencanakan, menghitung, dan mengurus garansi instalasi listrik.
        </PageHeader>
        <Services />
        <Steps />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
