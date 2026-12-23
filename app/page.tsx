import Navbar from "@/components/navbar";
import Hero from "@/components/hero";
import Tagline from "@/components/tagline";
import WhyChooseUs from "@/components/why-choose-us";
import Steps from "@/components/steps";
import About from "@/components/about";
import Faq from "@/components/faq";
import Contact from "@/components/contact";
import Footer from "@/components/footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main">
        <Hero />
        <Tagline />
        <WhyChooseUs />
        <Steps />
        <About />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
