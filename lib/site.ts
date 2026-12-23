// Single source for store contact facts used across the site.
// shortcut: this number came from the old site and looks like a placeholder; replace with the store's real WhatsApp number.
export const WA_NUMBER = "6281234567890";
export const WA_DISPLAY = "+62 812 3456 7890";
export const EMAIL = "halo@lautancahaya.com";
export const HOURS = "Setiap hari, 08.00 sampai 21.00 WIB";
export const ADDRESS_LINES = [
  "Ruko Libersa Garden No. 16",
  "Jl. Karang Satria, Duren Jaya",
  "Bekasi Timur, Kota Bekasi 17111",
];
export const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Lautan+Cahaya+Elektrik+Bekasi";
export const MAPS_EMBED =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.2385154670374!2d107.02071687453132!3d-6.232256161031607!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e698e96116517af%3A0xb6548fe2d81f9065!2sLautan%20Cahaya%20Elektrik!5e0!3m2!1sid!2sid!4v1773040619786!5m2!1sid!2sid";

export const waLink = (text = "Halo Lautan Cahaya, saya mau minta penawaran untuk:") =>
  `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;

export const NAV_LINKS = [
  { name: "Beranda", href: "/" },
  { name: "Tentang", href: "/tentang" },
  { name: "Produk", href: "/produk" },
  { name: "Layanan", href: "/layanan" },
  { name: "Lokasi", href: "/lokasi" },
];
