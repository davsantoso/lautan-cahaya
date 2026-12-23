import Link from "next/link";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main id="main" className="mx-auto max-w-6xl px-4 pt-40 pb-24 md:px-8">
        <p className="caption-3 uppercase tracking-wider text-primary">Error 404</p>
        <h1 className="mt-3 max-w-[680px] heading-3 text-hero md:heading-2">Halaman ini sedang padam</h1>
        <p className="mt-6 max-w-[680px] body-7 text-textsoft">
          Alamat yang Anda buka tidak ada atau sudah dipindahkan.
        </p>
        <Link href="/" className="btn mt-8 bg-foreground text-white button-md hover:bg-neutral-800">
          Kembali ke beranda
        </Link>
      </main>
      <Footer />
    </>
  );
}
