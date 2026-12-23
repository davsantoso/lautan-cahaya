// Shared header for the inner pages (tentang, produk, layanan, lokasi).
export default function PageHeader({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mx-auto max-w-6xl px-4 pt-32 pb-12 md:px-8 md:pt-40">
      <h1 className="max-w-[680px] heading-3 text-hero md:heading-1">{title}</h1>
      <p className="mt-6 max-w-[680px] body-7 text-textsoft">{children}</p>
    </div>
  );
}
