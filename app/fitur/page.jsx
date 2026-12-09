import Header from "@/components/Header";
import Reveal from "@/components/Reveal";
import SiteFooter from "@/components/SiteFooter";

export const metadata = {
  title: "Fitur Mawaddah — Teman Perjalanan Ta'aruf Anda",
  description: "Kenali fitur-fitur Mawaddah untuk mendampingi perjalanan ta'aruf yang lebih terarah, aman, dan sesuai syariat.",
};

const stats = [
  { value: "10+", label: "Fitur utama", icon: "✧", tint: "bg-violet-100 text-violet-700" },
  { value: "100+", label: "Kriteria AI", icon: "◈", tint: "bg-cyan-100 text-cyan-700" },
  { value: "24/7", label: "Support", icon: "♡", tint: "bg-pink-100 text-pink-700" },
  { value: "99%", label: "Kepuasan", icon: "✦", tint: "bg-amber-100 text-amber-700" },
];

const features = [
  {
    eyebrow: "AI TECHNOLOGY",
    title: "AI Matching Engine",
    description: <>Teknologi kecerdasan buatan kami menganalisis lebih dari <strong>100+ kriteria kompatibilitas</strong> untuk menemukan pasangan yang benar-benar cocok dengan Anda.</>,
    image: "Illustration_3.png",
    alt: "Ilustrasi kecocokan profil ta'aruf",
    color: "feature-violet",
    bullets: [
      ["Analisis Mendalam", "Menganalisis kepribadian, nilai religius, visi keluarga, dan gaya hidup secara komprehensif."],
      ["Skor Kecocokan Akurat", "Dapatkan skor match 0–100% dengan penjelasan detail di setiap kategori kompatibilitas."],
      ["Rekomendasi Harian", "Terima 12 rekomendasi berkualitas setiap hari yang dipilih khusus untuk Anda."],
    ],
  },
  {
    eyebrow: "SYAR'I COMPLIANT",
    title: "Sistem Wali Digital",
    description: <>Sistem wali yang <strong>sesuai syariat Islam</strong>, memastikan setiap proses ta'aruf dilakukan dengan pengawasan dan persetujuan wali.</>,
    image: "nadzor_fiture.png",
    alt: "Ilustrasi pendampingan dan penjadwalan ta'aruf",
    color: "feature-cyan",
    bullets: [
      ["Persetujuan Wali", "Setiap permintaan ta'aruf memerlukan persetujuan wali sebelum dapat dilanjutkan."],
      ["Monitoring Percakapan", "Wali dapat memantau percakapan dan memberikan arahan selama proses ta'aruf."],
      ["Notifikasi Real-time", "Wali mendapat notifikasi untuk setiap aktivitas penting dalam proses ta'aruf."],
    ],
  },
  {
    eyebrow: "SECURE COMMUNICATION",
    title: "Pesan Aman & Terpantau",
    description: <>Sistem pesan yang <strong>aman, terenkripsi</strong>, dan dapat dipantau oleh wali untuk menjaga adab dalam berkomunikasi.</>,
    image: "Illustration_4.png",
    alt: "Ilustrasi percakapan dalam proses ta'aruf",
    color: "feature-pink",
    bullets: [
      ["End-to-End Encryption", "Semua percakapan dilindungi dengan enkripsi tingkat militer."],
      ["Kehadiran Wali", "Indikator kehadiran wali dalam setiap percakapan."],
      ["Filter Konten", "AI otomatis memfilter konten yang tidak sesuai adab Islam."],
    ],
  },
  {
    eyebrow: "TRUST & SAFETY",
    title: "Verifikasi Profil KYC",
    description: <>Sistem <strong>verifikasi identitas multi-level</strong> untuk memastikan semua pengguna adalah orang yang jujur dan dapat dipercaya.</>,
    image: "Illustration_1.png",
    alt: "Ilustrasi profil anggota Mawaddah",
    color: "feature-amber",
    bullets: [
      ["Verifikasi KTP", "Upload dan verifikasi KTP untuk memastikan identitas asli."],
      ["Verifikasi Email & Nomor HP", "Konfirmasi email dan nomor telepon untuk keamanan akun."],
      ["Badge Terverifikasi", "Dapatkan badge khusus untuk profil yang sudah terverifikasi."],
    ],
  },
  {
    eyebrow: "PERSONALIZATION",
    title: "Filter & Preferensi Canggih",
    description: <>Atur preferensi Anda secara detail dengan <strong>50+ filter</strong> untuk mendapatkan rekomendasi yang benar-benar sesuai keinginan.</>,
    image: "Illustration_2.png",
    alt: "Ilustrasi pencarian berdasarkan preferensi ta'aruf",
    color: "feature-purple",
    bullets: [
      ["Filter Demografis", "Usia, lokasi, pendidikan, pekerjaan, dan penghasilan."],
      ["Filter Religius", "Level ibadah, hafalan Quran, mazhab, dan aktivitas dakwah."],
      ["Deal Breakers", "Tentukan kriteria yang tidak bisa ditolerir dalam pasangan."],
    ],
  },
  {
    eyebrow: "DATA PROTECTION",
    title: "Privasi & Keamanan Data",
    description: <>Data pribadi Anda <strong>100% aman</strong> dengan teknologi enkripsi terkini dan compliance terhadap regulasi privasi data.</>,
    image: "Illustration_5.png",
    alt: "Ilustrasi keamanan dan privasi data anggota",
    color: "feature-cyan",
    bullets: [
      ["SSL Encryption", "Semua data ditransmisikan dengan enkripsi SSL 256-bit."],
      ["Kontrol Privasi", "Atur siapa yang bisa melihat profil dan foto Anda."],
      ["Compliance", "Patuh terhadap UU ITE dan regulasi perlindungan data."],
    ],
  },
];

const extras = [
  { icon: "◷", title: "Activity Tracking", text: "Pantau semua aktivitas ta'aruf Anda dalam satu dashboard yang mudah dipahami.", tone: "bg-violet-100 text-violet-700" },
  { icon: "⌁", title: "Notifikasi Real-time", text: "Dapatkan notifikasi instan untuk setiap aktivitas penting dalam proses ta'aruf.", tone: "bg-cyan-100 text-cyan-700" },
  { icon: "✧", title: "Profile Insights", text: "Lihat statistik profil Anda dan tingkatkan daya tarik dengan rekomendasi AI.", tone: "bg-pink-100 text-pink-700" },
  { icon: "▧", title: "Galeri Foto Privat", text: "Upload hingga 6 foto dengan kontrol privasi penuh tentang siapa yang bisa melihat.", tone: "bg-amber-100 text-amber-700" },
  { icon: "♡", title: "Success Stories", text: "Baca kisah inspiratif dari pasangan yang berhasil menikah melalui platform kami.", tone: "bg-rose-100 text-rose-700" },
  { icon: "☏", title: "Customer Support 24/7", text: "Tim support siap membantu Anda kapan saja melalui chat, email, atau telepon.", tone: "bg-sky-100 text-sky-700" },
];

function FeatureCard({ feature, index }) {
  return (
    <Reveal className={`feature-detail-card ${feature.color}`} delay={(index % 2) * 0.08}>
      <div className="feature-detail-art">
        <div className="feature-detail-orb" aria-hidden="true" />
        <img src={`/assets/img/dekstop/${feature.image}`} alt={feature.alt} loading="lazy" />
        <span className="feature-detail-spark" aria-hidden="true">✦</span>
      </div>
      <div className="feature-detail-copy">
        <span className="eyebrow eyebrow-purple">{feature.eyebrow}</span>
        <h3>{feature.title}</h3>
        <p className="feature-description">{feature.description}</p>
        <ul className="feature-benefits">
          {feature.bullets.map(([title, text]) => (
            <li key={title}><span className="feature-benefit-check" aria-hidden="true">✓</span><span><strong>{title}</strong><small>{text}</small></span></li>
          ))}
        </ul>
      </div>
    </Reveal>
  );
}

export default function FeaturesPage() {
  return (
    <>
      <Header />
      <main>
        <section className="features-hero relative isolate overflow-hidden bg-gradient-to-br from-[#aa4fe4] via-[#b94ce2] to-[#df70cb] text-white">
          <div className="hero-orb hero-orb-one" aria-hidden="true" />
          <div className="hero-orb hero-orb-two" aria-hidden="true" />
          <div className="hero-grid absolute inset-0 -z-10 opacity-20" aria-hidden="true" />
          <div className="mx-auto grid min-h-[620px] max-w-7xl items-center gap-8 px-5 pb-20 pt-32 sm:px-8 md:min-h-[660px] md:grid-cols-[1.08fr_.92fr] lg:px-12">
            <Reveal className="relative z-10 max-w-2xl">
              <span className="eyebrow eyebrow-light"><span className="h-2 w-2 rounded-full bg-cyan-200" /> Teknologi, dengan niat yang baik</span>
              <h1 className="mt-6 text-[clamp(2.55rem,5.2vw,4.35rem)] font-semibold leading-[1.12] tracking-[-0.045em]">Fitur terlengkap untuk perjalanan <span className="text-[#ffe0a6]">ta'aruf Anda.</span></h1>
              <p className="mt-6 max-w-xl text-base leading-8 text-white/80 sm:text-lg">Kami menyediakan berbagai fitur canggih berbasis AI dan teknologi terkini untuk membantu Anda menemukan pasangan hidup yang tepat sesuai syariat Islam.</p>
              <div className="mt-9 flex flex-wrap items-center gap-4"><a className="button button-light button-large" href="#fitur-utama">Jelajahi semua fitur <span aria-hidden="true">↓</span></a><a className="inline-flex items-center gap-3 rounded-full px-4 py-3 text-sm font-medium text-white/90 transition hover:bg-white/10" href="/#proses"><span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/50 text-xs">♡</span> Kenali perjalanan ta'aruf</a></div>
            </Reveal>
            <Reveal className="feature-hero-art relative mx-auto w-full max-w-[550px]" delay={0.12}>
              <div className="feature-hero-glow absolute inset-[12%] rounded-full bg-fuchsia-300/40 blur-3xl" aria-hidden="true" />
              <div className="feature-hero-orbit" aria-hidden="true"><span /><span /><span /></div>
              <img className="relative z-10 w-full drop-shadow-[0_28px_42px_rgba(65,26,81,0.24)]" src="/assets/img/dekstop/Illustration_1.png" alt="Ilustrasi dua profil dalam perjalanan ta'aruf" fetchPriority="high" />
              <div className="feature-floating-chip feature-chip-top"><span className="bg-cyan-100 text-cyan-700">✧</span> AI Matching</div>
              <div className="feature-floating-chip feature-chip-bottom"><span className="bg-pink-100 text-pink-700">♡</span> Ta'aruf terjaga</div>
            </Reveal>
          </div>
          <div className="hero-wave" aria-hidden="true"><svg viewBox="0 0 1440 120" preserveAspectRatio="none"><path d="M0 62c190 50 294 49 471 8 214-49 330-11 489 13 182 28 316-18 480-57v94H0Z" fill="white" /></svg></div>
        </section>

        <section className="relative z-10 mx-auto -mt-1 max-w-7xl px-5 pb-14 sm:px-8 lg:px-12">
          <div className="feature-stats-grid">
            {stats.map((stat, index) => (
              <Reveal className="feature-stat" delay={index * 0.06} key={stat.label}>
                <span className={`feature-stat-icon ${stat.tint}`}>{stat.icon}</span>
                <span className="feature-stat-value">{stat.value}</span>
                <span className="feature-stat-label">{stat.label}</span>
              </Reveal>
            ))}
          </div>
        </section>

        <section id="fitur-utama" className="feature-main-section relative overflow-hidden py-16 sm:py-24">
          <div className="feature-page-wash" aria-hidden="true" />
          <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
            <Reveal className="mx-auto max-w-2xl text-center">
              <span className="eyebrow eyebrow-purple">Dibuat untuk perjalanan Anda</span>
              <h2 className="section-title mt-4">Teknologi modern, <span className="text-gradient">tetap mengutamakan adab.</span></h2>
              <p className="section-copy mx-auto mt-4">Temukan fitur yang membantu Anda melangkah dengan lebih yakin, terarah, dan nyaman.</p>
            </Reveal>
            <div className="feature-detail-grid mt-14">
              {features.map((feature, index) => <FeatureCard feature={feature} index={index} key={feature.title} />)}
            </div>
          </div>
        </section>

        <section className="relative overflow-hidden bg-[#fbf9fd] py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
            <Reveal className="mx-auto max-w-2xl text-center">
              <span className="eyebrow eyebrow-purple">Dan masih banyak lagi</span>
              <h2 className="section-title mt-4">Fitur tambahan untuk <span className="text-gradient">menemani setiap langkah.</span></h2>
              <p className="section-copy mx-auto mt-4">Berbagai fitur kecil yang membuat perjalanan ta'aruf terasa lebih mudah dipantau dan dikelola.</p>
            </Reveal>
            <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {extras.map((item, index) => (
                <Reveal className="extra-feature-card" delay={(index % 3) * 0.06} key={item.title}>
                  <span className={`extra-feature-icon ${item.tone}`}>{item.icon}</span>
                  <div><h3>{item.title}</h3><p>{item.text}</p></div>
                  <span className="extra-feature-arrow" aria-hidden="true">↗</span>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="feature-cta relative isolate overflow-hidden bg-[#392d47] py-20 text-white sm:py-24">
          <div className="member-glow" aria-hidden="true" />
          <div className="mx-auto flex max-w-4xl flex-col items-center px-5 text-center sm:px-8">
            <Reveal>
              <span className="eyebrow eyebrow-light">Mulai dengan niat baik</span>
              <h2 className="mt-5 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">Siap memulai perjalanan ta'aruf Anda?</h2>
              <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-white/65 sm:text-base">Kenali proses Mawaddah dan temukan langkah yang sesuai untuk Anda.</p>
              <div className="mt-8 flex flex-wrap justify-center gap-3"><a className="button button-light button-large" href="/#kontak">Mulai perjalanan <span aria-hidden="true">↗</span></a><a className="button button-ghost" href="/">Kembali ke beranda</a></div>
            </Reveal>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
