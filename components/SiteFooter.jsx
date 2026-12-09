export default function SiteFooter() {
  return (
    <footer id="kontak" className="footer-area bg-[#30263a] text-white">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 md:grid-cols-[1.4fr_0.7fr_0.8fr_1fr] lg:px-12 lg:py-20">
        <div className="max-w-sm">
          <a href="/" aria-label="Mawaddah Indonesia, beranda"><img className="h-10 w-auto" src="/assets/img/dekstop/logo_header.png" alt="Mawaddah Indonesia" /></a>
          <p className="mt-5 text-sm leading-7 text-white/60">Media ta'aruf syar'i yang membantu para ikhwan dan akhwat menjalani proses perkenalan menuju pernikahan.</p>
          <a className="footer-contact mt-6 inline-flex" href="tel:087775555507">Hubungi kami <span aria-hidden="true">↗</span></a>
        </div>
        <div><h3 className="footer-heading">Jelajahi</h3><a className="footer-link" href="/fitur">Fitur Mawaddah</a><a className="footer-link" href="/#proses">Proses ta'aruf</a><a className="footer-link" href="/#galeri">Galeri</a><a className="footer-link" href="/#testimoni">Nilai Mawaddah</a></div>
        <div><h3 className="footer-heading">Tentang</h3><a className="footer-link" href="/#proses">Ta'aruf</a><a className="footer-link" href="/#proses">Nazhor</a><a className="footer-link" href="/#galeri">Walimah</a></div>
        <div><h3 className="footer-heading">Kunjungi</h3><p className="text-sm leading-7 text-white/60">Ajwad Resto<br />Jl. Condet Raya No. 50<br />Jakarta Timur, DKI Jakarta 13530</p><a className="footer-link mt-3" href="tel:087775555507">0877 7555 5507</a></div>
      </div>
      <div className="mx-auto flex max-w-7xl flex-col gap-3 border-t border-white/10 px-5 py-5 text-xs text-white/45 sm:px-8 md:flex-row md:items-center md:justify-between lg:px-12"><span>© 2026 Mawaddah Indonesia. Semua hak dilindungi.</span><a href="/" className="transition hover:text-white">Kembali ke atas ↑</a></div>
    </footer>
  );
}
