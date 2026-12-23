import Link from "next/link";
import { Logo } from "./navbar";
import { ADDRESS_LINES, EMAIL, HOURS, NAV_LINKS, WA_DISPLAY, waLink } from "@/lib/site";

const linkClass =
  "rounded body-6 text-textsoft transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-primary";

export default function Footer() {
  return (
    <footer className="border-t border-black/5 px-4 pt-16 pb-8 md:px-8">
      <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-[2fr_1fr_2fr]">
        <div>
          <Logo />
          <p className="mt-4 max-w-sm body-6 text-textsoft">
            Toko perlengkapan listrik di Bekasi Timur. Produk original bergaransi resmi untuk rumah,
            toko, dan proyek.
          </p>
        </div>

        <nav aria-label="Halaman">
          <h2 className="title-4">Halaman</h2>
          <ul className="mt-4 flex flex-col gap-3">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className={linkClass}>{l.name}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="title-4">Kunjungi atau hubungi kami</h2>
          <address className="mt-4 flex flex-col gap-3 body-6 not-italic text-textsoft">
            <span>{ADDRESS_LINES.join(", ")}</span>
            <span>{HOURS}</span>
            <a href={waLink()} target="_blank" rel="noopener noreferrer" className={linkClass}>
              WhatsApp {WA_DISPLAY}
            </a>
            <a href={`mailto:${EMAIL}`} className={linkClass}>{EMAIL}</a>
          </address>
        </div>
      </div>

      <p className="mx-auto mt-16 max-w-6xl caption-5 text-textsoft">
        © {new Date().getFullYear()} Lautan Cahaya Elektrik. Seluruh hak cipta dilindungi.
      </p>
    </footer>
  );
}
