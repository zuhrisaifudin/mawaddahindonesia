import Header from "@/components/Header";
import Reveal from "@/components/Reveal";

const gallery = [
  { src: "gallery-one.png", alt: "Detail cincin pernikahan", title: "Langkah menuju hari bahagia", className: "gallery-tile-wide" },
  { src: "gallery-two.png", alt: "Suasana persiapan pernikahan", title: "Momen kebersamaan" },
  { src: "gallery-tree.png", alt: "Kue pernikahan", title: "Hari yang istimewa", className: "gallery-tile-tall" },
  { src: "gallery-four.png", alt: "Dekorasi acara walimah", title: "Merayakan niat baik" },
  { src: "gallery-five.png", alt: "Detail persiapan walimah", title: "Kenangan penuh syukur" },
];

const principles = [
  { number: "01", icon: "✦", color: "bg-violet-100 text-violet-700", heading: "Kriteria yang jelas.", text: "Kenali calon pasangan berdasarkan nilai dan harapan yang penting bagimu.", label: "Mulai dari niat", detail: "Ta'aruf terarah" },
  { number: "02", icon: "♡", color: "bg-cyan-100 text-cyan-700", heading: "Langkah yang terarah.", text: "Jalani tahapan perkenalan dengan panduan dan pertimbangan yang matang.", label: "Jalani prosesnya", detail: "Penuh pertimbangan" },
  { number: "03", icon: "→", color: "bg-pink-100 text-pink-700", heading: "Menuju kebaikan.", text: "Berikan waktu untuk mengenal, berdiskusi, dan menentukan langkah berikutnya.", label: "Satu langkah demi satu", detail: "Menuju pernikahan" },
];

function SectionHeading({ eyebrow, children, description }) {
  return (
    <Reveal className="section-heading mx-auto max-w-2xl text-center">
      <span className="eyebrow eyebrow-purple">{eyebrow}</span>
      <h2 className="section-title mt-4">{children}</h2>
      <p className="section-copy mx-auto mt-4">{description}</p>
    </Reveal>
  );
}

function FeatureCopy({ number, eyebrow, title, children, tone = "" }) {
  return (
    <div className="max-w-lg">
      <span className={`feature-index ${tone}`}>{number} <span className="ml-2 h-px w-10 bg-cyan-300" /> {eyebrow}</span>
      <h3 className="mt-5 text-3xl font-semibold leading-tight tracking-tight text-slate-800 sm:text-4xl">{title}</h3>
      <p className="mt-5 text-base leading-8 text-slate-500">{children}</p>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <section id="beranda" className="hero relative isolate overflow-hidden bg-gradient-to-br from-[#aa4fe4] via-[#b94ce2] to-[#df70cb] text-white">
          <div className="hero-orb hero-orb-one" aria-hidden="true" />
          <div className="hero-orb hero-orb-two" aria-hidden="true" />
          <div className="hero-grid absolute inset-0 -z-10 opacity-20" aria-hidden="true" />
          <div className="mx-auto grid min-h-[740px] max-w-7xl items-center gap-8 px-5 pb-20 pt-32 sm:px-8 md:min-h-[790px] md:grid-cols-[0.92fr_1.08fr] md:pb-24 lg:px-12">
            <Reveal className="relative z-10 max-w-xl">
              <span className="eyebrow eyebrow-light"><span className="h-2 w-2 rounded-full bg-cyan-200" /> Menjemput niat baik</span>
              <h1 className="mt-6 max-w-[640px] text-[clamp(2.6rem,5.4vw,4.5rem)] font-semibold leading-[1.12] tracking-[-0.045em]">Temukan jodohmu dengan cara yang <span className="text-[#ffe0a6]">lebih bermakna.</span></h1>
              <p className="mt-6 max-w-lg text-base leading-8 text-white/80 sm:text-lg">Mawaddah membimbingmu dalam proses ta'aruf dan perkenalan menuju pernikahan, dengan langkah yang terarah dan sesuai syariat.</p>
              <div className="mt-9 flex flex-wrap items-center gap-4">
                <a className="button button-light button-large" href="#fitur">Mulai perjalanan <span aria-hidden="true">↗</span></a>
                <a className="inline-flex items-center gap-3 rounded-full px-4 py-3 text-sm font-medium text-white/90 transition hover:bg-white/10" href="#proses"><span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/50 text-xs">▶</span> Kenali prosesnya</a>
              </div>
              <div className="mt-12 flex items-center gap-4 border-t border-white/20 pt-6">
                <div className="flex -space-x-3" aria-hidden="true"><span className="avatar avatar-a">A</span><span className="avatar avatar-b">N</span><span className="avatar avatar-c">F</span></div>
                <p className="text-sm leading-6 text-white/75"><strong className="font-semibold text-white">Perjalanan yang terarah</strong><br />Dimulai dengan niat baik dan pendampingan.</p>
              </div>
            </Reveal>
            <Reveal className="hero-art relative mx-auto w-full max-w-[630px]" delay={0.12}>
              <div className="absolute left-[6%] top-[8%] h-20 w-20 rotate-12 rounded-[28px] bg-cyan-300/90 blur-[1px]" aria-hidden="true" />
              <div className="absolute right-[4%] top-[18%] h-14 w-14 rotate-45 rounded-2xl bg-[#ffe1a6]" aria-hidden="true" />
              <div className="absolute bottom-[8%] left-[8%] h-10 w-10 rotate-45 rounded-xl bg-[#f486b7]" aria-hidden="true" />
              <div className="hero-art-glow absolute inset-[12%] rounded-full bg-fuchsia-300/45 blur-3xl" aria-hidden="true" />
              <img className="relative z-10 w-full drop-shadow-[0_28px_40px_rgba(65,26,81,0.23)]" src="/assets/img/dekstop/Illustration_1.png" alt="Ilustrasi proses ta'aruf Mawaddah" fetchPriority="high" />
              <div className="floating-note floating-note-top"><span className="note-icon bg-cyan-100 text-cyan-600">♡</span><span><strong>Ta'aruf terarah</strong><small>Kenali dengan tenang</small></span></div>
              <div className="floating-note floating-note-bottom"><span className="note-icon bg-rose-100 text-rose-500">✦</span><span><strong>Menuju kebaikan</strong><small>Langkah dengan pendampingan</small></span></div>
            </Reveal>
          </div>
          <div className="hero-wave" aria-hidden="true"><svg viewBox="0 0 1440 120" preserveAspectRatio="none"><path d="M0 62c190 50 294 49 471 8 214-49 330-11 489 13 182 28 316-18 480-57v94H0Z" fill="white" /></svg></div>
        </section>

        <section id="fitur" className="section-wrap relative overflow-hidden pt-20 sm:pt-28">
          <SectionHeading eyebrow="Fitur Mawaddah" description="Setiap langkah dirancang agar kamu dapat berkenalan dengan lebih terarah, jelas, dan penuh pertimbangan.">Solusi ta'aruf yang <span className="text-gradient">lebih nyaman.</span></SectionHeading>
          <div className="mx-auto mt-14 grid max-w-7xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20 lg:px-12">
            <Reveal className="feature-visual relative mx-auto w-full max-w-[560px]">
              <div className="feature-visual-back absolute inset-x-[7%] bottom-[5%] top-[12%] rounded-[42%_58%_55%_45%] bg-gradient-to-br from-[#fce6fb] to-[#e7f5ff]" />
              <img className="relative z-10 w-full" src="/assets/img/dekstop/Illustration_2.png" alt="Tampilan pencarian calon pasangan" loading="lazy" />
              <span className="decor-diamond absolute right-[8%] top-[8%] h-8 w-8 rotate-45 rounded-lg bg-cyan-400" aria-hidden="true" />
            </Reveal>
            <Reveal delay={0.08}>
              <FeatureCopy number="01" eyebrow="PENCARIAN JODOH" title="Temukan seseorang yang sejalan denganmu.">Kenali calon pasangan berdasarkan kriteria dan nilai yang penting bagimu, dengan panduan yang mengacu pada Al-Qur'an dan As-Sunnah.</FeatureCopy>
              <ul className="mt-7 space-y-4 text-sm font-medium text-slate-700">
                <li className="check-item"><span>✓</span> Profil dan kriteria yang lebih terarah</li>
                <li className="check-item"><span>✓</span> Proses perkenalan dengan pendampingan</li>
                <li className="check-item"><span>✓</span> Ruang untuk mengambil keputusan dengan tenang</li>
              </ul>
              <a className="text-link mt-8 inline-flex" href="#proses">Pelajari prosesnya <span aria-hidden="true">→</span></a>
            </Reveal>
          </div>
        </section>

        <section id="proses" className="relative overflow-hidden py-24 sm:py-32">
          <div className="soft-blob soft-blob-left" aria-hidden="true" />
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
            <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-20">
              <Reveal className="order-2 max-w-lg lg:order-1">
                <FeatureCopy number="02" eyebrow="MATCHING TA'ARUF" title="Perkenalan yang dimulai dari kecocokan." tone="feature-index-pink">Mawaddah membantu mempertemukanmu dengan calon pasangan berdasarkan kriteria dan harapan yang kamu sampaikan.</FeatureCopy>
                <div className="mt-8 grid grid-cols-2 gap-4">
                  <div className="mini-card"><span className="mini-icon bg-violet-100 text-violet-600">✦</span><strong>Kriteria jelas</strong><small>Mulai dari hal yang berarti.</small></div>
                  <div className="mini-card"><span className="mini-icon bg-cyan-100 text-cyan-600">♡</span><strong>Lebih terarah</strong><small>Jalani satu langkah demi satu.</small></div>
                </div>
              </Reveal>
              <Reveal className="order-1 relative mx-auto w-full max-w-[570px] lg:order-2" delay={0.1}>
                <div className="absolute inset-[7%] rounded-full bg-[#f7eaff] blur-2xl" aria-hidden="true" />
                <img className="relative w-full" src="/assets/img/dekstop/Illustration_3.png" alt="Ilustrasi proses matching ta'aruf" loading="lazy" />
              </Reveal>
            </div>
            <div className="mt-24 grid items-center gap-10 lg:mt-32 lg:grid-cols-2 lg:gap-20">
              <Reveal className="relative mx-auto w-full max-w-[570px]">
                <div className="absolute inset-[10%] rounded-[45%] bg-[#e8f8ff] blur-2xl" aria-hidden="true" />
                <img className="relative w-full" src="/assets/img/dekstop/Illustration_4.png" alt="Ilustrasi komunikasi dalam proses ta'aruf" loading="lazy" />
              </Reveal>
              <Reveal delay={0.1}><FeatureCopy number="03" eyebrow="CHAT TA'ARUF" title="Mulai percakapan dengan nyaman." tone="feature-index-pink">Ruang komunikasi membantu proses perkenalan berjalan dengan lebih terjaga. Sampaikan hal-hal penting sebelum melangkah lebih jauh.</FeatureCopy><a className="text-link mt-8 inline-flex" href="#kontak">Tanya lebih lanjut <span aria-hidden="true">→</span></a></Reveal>
            </div>
            <div className="mt-24 grid items-center gap-10 lg:mt-32 lg:grid-cols-2 lg:gap-20">
              <Reveal className="order-2 max-w-lg lg:order-1"><FeatureCopy number="04" eyebrow="NAZHOR" title="Kenali lebih lanjut dengan pendampingan." tone="feature-index-coral">Atur jadwal dan tempat nazhor untuk perkenalan lebih lanjut bersama calon pasangan dan mahramnya.</FeatureCopy></Reveal>
              <Reveal className="order-1 relative mx-auto w-full max-w-[540px] lg:order-2" delay={0.1}>
                <div className="absolute inset-[8%] rounded-[48%] bg-[#fff0ec] blur-2xl" aria-hidden="true" />
                <img className="relative w-full" src="/assets/img/dekstop/nadzor_fiture.png" alt="Ilustrasi penjadwalan nazhor" loading="lazy" />
              </Reveal>
            </div>
          </div>
        </section>

        <section className="member-band relative isolate overflow-hidden bg-[#392d47] py-20 text-white sm:py-24">
          <div className="member-glow" aria-hidden="true" />
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:px-12">
            <Reveal className="max-w-xl">
              <span className="eyebrow eyebrow-light">Bersama Mawaddah</span>
              <h2 className="mt-5 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">Satu niat baik, ditemani banyak langkah.</h2>
              <p className="mt-5 max-w-lg leading-8 text-white/65">Banyak keluarga di berbagai penjuru Indonesia telah mengenal Mawaddah. Siapa tahu, perjalanan baikmu dimulai di sini.</p>
              <a className="button button-light mt-8" href="#kontak">Kenali Mawaddah <span aria-hidden="true">↗</span></a>
            </Reveal>
            <Reveal className="relative" delay={0.1}>
              <img className="w-full opacity-90" src="/assets/img/dekstop/maps.png" alt="Peta jangkauan Mawaddah Indonesia" loading="lazy" />
              <div className="map-label map-label-one"><span className="map-pulse" /> Jakarta</div>
              <div className="map-label map-label-two"><span className="map-pulse" /> Indonesia</div>
            </Reveal>
          </div>
        </section>

        <section id="galeri" className="gallery-section relative overflow-hidden py-24 sm:py-32">
          <div className="gallery-wash" aria-hidden="true" />
          <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
            <SectionHeading eyebrow="Cerita Mawaddah" description="Beberapa kegiatan ta'aruf, nazhor, dan walimah bersama Mawaddah Indonesia.">Momen yang <span className="text-gradient">penuh makna.</span></SectionHeading>
            <Reveal className="gallery-grid mt-12">
              {gallery.map((item) => (
                <a className={`gallery-tile ${item.className ?? ""}`} href="#kontak" aria-label={`Cari tahu tentang ${item.title}`} key={item.src}>
                  <img src={`/assets/img/dekstop/${item.src}`} alt={item.alt} loading="lazy" />
                  <span className="gallery-caption">{item.title}<span aria-hidden="true">↗</span></span>
                </a>
              ))}
            </Reveal>
            <Reveal className="mt-10 text-center"><a className="button button-purple" href="#kontak">Lihat kegiatan lainnya <span aria-hidden="true">→</span></a></Reveal>
          </div>
        </section>

        <section id="testimoni" className="relative overflow-hidden bg-[#fbf9fd] py-24 sm:py-32">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
            <SectionHeading eyebrow="Prinsip Mawaddah" description="Hal-hal yang menjadi perhatian dalam proses perkenalan menuju pernikahan.">Perjalanan baik <span className="text-gradient">dimulai dengan niat.</span></SectionHeading>
            <div className="mt-12 grid gap-5 md:grid-cols-3">
              {principles.map((item, index) => (
                <Reveal className={`quote-card ${index === 1 ? "quote-card-featured" : ""}`} delay={index * 0.08} key={item.number}>
                  <div className="quote-stars" aria-hidden="true">{item.number}</div>
                  <p><strong className="font-semibold text-slate-800">{item.heading}</strong><br />{item.text}</p>
                  <div className="quote-person"><span className={`quote-avatar ${item.color}`}>{item.icon}</span><span><strong>{item.label}</strong><small>{item.detail}</small></span></div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer id="kontak" className="footer-area bg-[#30263a] text-white">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 md:grid-cols-[1.4fr_0.7fr_0.8fr_1fr] lg:px-12 lg:py-20">
          <div className="max-w-sm"><img className="h-10 w-auto" src="/assets/img/dekstop/logo_header.png" alt="Mawaddah Indonesia" /><p className="mt-5 text-sm leading-7 text-white/60">Media ta'aruf syar'i yang membantu para ikhwan dan akhwat menjalani proses perkenalan menuju pernikahan.</p><a className="footer-contact mt-6 inline-flex" href="tel:087775555507">Hubungi kami <span aria-hidden="true">↗</span></a></div>
          <div><h3 className="footer-heading">Jelajahi</h3><a className="footer-link" href="#fitur">Fitur Mawaddah</a><a className="footer-link" href="#proses">Proses ta'aruf</a><a className="footer-link" href="#galeri">Galeri</a><a className="footer-link" href="#testimoni">Nilai Mawaddah</a></div>
          <div><h3 className="footer-heading">Tentang</h3><a className="footer-link" href="#proses">Ta'aruf</a><a className="footer-link" href="#proses">Nazhor</a><a className="footer-link" href="#galeri">Walimah</a></div>
          <div><h3 className="footer-heading">Kunjungi</h3><p className="text-sm leading-7 text-white/60">Ajwad Resto<br />Jl. Condet Raya No. 50<br />Jakarta Timur, DKI Jakarta 13530</p><a className="footer-link mt-3" href="tel:087775555507">0877 7555 5507</a></div>
        </div>
        <div className="mx-auto flex max-w-7xl flex-col gap-3 border-t border-white/10 px-5 py-5 text-xs text-white/45 sm:px-8 md:flex-row md:items-center md:justify-between lg:px-12"><span>© 2026 Mawaddah Indonesia. Semua hak dilindungi.</span><a href="#beranda" className="transition hover:text-white">Kembali ke atas ↑</a></div>
      </footer>
    </>
  );
}
