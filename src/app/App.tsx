import { useState, useEffect } from "react";
import { Menu, X, MapPin, Phone, Mail, ChevronDown, CheckCircle, ArrowRight, MessageCircle, Star } from "lucide-react";
import SEO from "@/app/components/SEO";
import logoNNN from "@/imports/image-1.png";
import photoCATPump from "@/imports/WhatsApp_Image_2026-05-28_at_20.00.49__1_.jpeg";
import photoHino300Front from "@/imports/WhatsApp_Image_2026-05-28_at_20.01.08__1_.jpeg";
import photoMultiflo from "@/imports/WhatsApp_Image_2026-05-28_at_20.01.42__1_.jpeg";
import photoPontoon from "@/imports/WhatsApp_Image_2026-05-28_at_20.02.40__1_.jpeg";
import photoTsuzumi from "@/imports/WhatsApp_Image_2026-05-28_at_20.03.26__1_.jpeg";
import photoHino300Side from "@/imports/WhatsApp_Image_2026-05-28_at_20.07.02.jpeg";
import photoCATWorkshop from "@/imports/WhatsApp_Image_2026-05-28_at_20.10.33__1_.jpeg";
import photoPipaHDPE from "@/imports/WhatsApp_Image_2026-05-28_at_20.11.07__1_.jpeg";
import logoTransKaltim from "@/imports/PT_Trans_Kaltim_Logistik_logo_png.png";
import logoArtaDaya from "@/imports/logo_PT_Arta_Daya_Taruna.jpg";
import logoHillcon from "@/imports/logo_pt_hillconn.png";
import logoThriveni from "@/imports/logo_triveni.jpg";

const BRAND_NAVY = "#1A2B52";
const BRAND_RED = "#CC2B2B";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Tentang Kami", href: "#tentang" },
  { label: "Layanan", href: "#layanan" },
  { label: "Galeri", href: "#galeri" },
  { label: "Client", href: "#client" },
  { label: "Kontak", href: "#kontak" },
];

const SERVICES = [
  {
    number: "01",
    title: "Penjualan & Penyewaan Pipa HDPE",
    description:
      "Menyediakan pipa HDPE untuk kebutuhan proyek, pertambangan, konstruksi, saluran air, dan kebutuhan industri dengan berbagai ukuran dan spesifikasi.",
  },
  {
    number: "02",
    title: "Rental Pompa Dewatering",
    description:
      "Solusi pompa dewatering untuk pengeringan area kerja, tambang, proyek konstruksi, dan pengendalian air dengan unit terawat dan operator berpengalaman.",
  },
  {
    number: "03",
    title: "Rental Pompa Lumpur",
    description:
      "Menyediakan pompa lumpur untuk pemindahan lumpur, slurry, dan material cair berat di area proyek maupun tambang dengan performa optimal.",
  },
  {
    number: "04",
    title: "Transportasi Proyek",
    description:
      "Mendukung mobilisasi barang, alat, dan material proyek dengan armada transportasi NNN Bersaudara yang aman, efisien, dan terpercaya.",
  },
];

const GALLERY_ITEMS = [
  { id: 1, category: "Pipa HDPE", title: "Stok Pipa HDPE Siap Kirim", img: photoPipaHDPE },
  { id: 2, category: "Pompa Dewatering", title: "Unit Pompa Dewatering Tsuzumi", img: photoTsuzumi },
  { id: 3, category: "Pompa Lumpur", title: "Unit Pompa Lumpur CAT — Siap Operasi", img: photoCATPump },
  { id: 4, category: "Pompa Lumpur", title: "Unit Pompa Lumpur Multiflo", img: photoMultiflo },
  { id: 5, category: "Pompa Lumpur", title: "Pontoon Pompa Lumpur — Persiapan Proyek", img: photoPontoon },
  { id: 6, category: "Pompa Dewatering", title: "Unit Pompa CAT — Workshop Siap Operasi", img: photoCATWorkshop },
  { id: 7, category: "Transportasi", title: "Armada Truk NNN Bersaudara — Hino 300", img: photoHino300Front },
  { id: 8, category: "Transportasi", title: "Truk Cargo NNN Bersaudara Land Transport", img: photoHino300Side },
];

const GALLERY_FILTERS = ["Semua", "Pipa HDPE", "Pompa Dewatering", "Pompa Lumpur", "Transportasi"];

const ADVANTAGES = [
  { number: "01", title: "Unit & Produk Siap", desc: "Unit dan produk siap mendukung kebutuhan proyek Anda tanpa waktu tunggu yang panjang." },
  { number: "02", title: "Layanan Profesional & Responsif", desc: "Tim kami berkomitmen memberikan respons cepat dan solusi tepat untuk setiap kebutuhan klien." },
  { number: "03", title: "Cocok untuk Tambang & Konstruksi", desc: "Peralatan dan layanan kami dirancang khusus untuk memenuhi standar industri tambang dan konstruksi." },
  { number: "04", title: "Lokasi Strategis Balikpapan", desc: "Berlokasi di Balikpapan — pusat logistik Kalimantan Timur, kami dapat melayani proyek di seluruh wilayah." },
  { number: "05", title: "Dipercaya Client Perusahaan Besar", desc: "Telah dipercaya oleh berbagai perusahaan besar di sektor tambang, logistik, dan industri Kalimantan." },
  { number: "06", title: "Kualitas, Kecepatan & Kepercayaan", desc: "Tiga pilar utama kami: kualitas produk, kecepatan respons, dan kepercayaan jangka panjang." },
];

const CLIENTS = [
  { name: "PT Hillcon Jaya Sakti", sector: "Konstruksi & Infrastruktur", logo: logoHillcon },
  { name: "PT Thriveni Indo Mining", sector: "Pertambangan", logo: logoThriveni },
  { name: "PT Arta Daya Taruna", sector: "Industri & Energi", logo: logoArtaDaya },
  { name: "PT Trans Kaltim Logistik", sector: "Logistik & Transportasi", logo: logoTransKaltim },
];

const WHATSAPP_NUMBER = "628135218015";

function scrollTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}

function useScrollSpy() {
  const [active, setActive] = useState("home");
  useEffect(() => {
    const sections = ["home", "tentang", "layanan", "galeri", "client", "kontak"];
    const observer = new IntersectionObserver(
      (entries) => { entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id); }); },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    sections.forEach((id) => { const el = document.getElementById(id); if (el) observer.observe(el); });
    return () => observer.disconnect();
  }, []);
  return active;
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [galleryFilter, setGalleryFilter] = useState("Semua");
  const [scrolled, setScrolled] = useState(false);
  const active = useScrollSpy();
  const [form, setForm] = useState({ nama: "", perusahaan: "", wa: "", layanan: "", pesan: "" });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    const onResize = () => { if (window.innerWidth >= 1024) setMenuOpen(false); };
    window.addEventListener("scroll", onScroll);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  const filteredGallery = galleryFilter === "Semua"
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter((g) => g.category === galleryFilter);

  function handleWA(e: React.FormEvent) {
    e.preventDefault();
    const lines = [
      "Halo PT NNN Bersaudara Indonesia,",
      "",
      `Nama: ${form.nama}`,
      `Perusahaan: ${form.perusahaan}`,
      `Nomor WA: ${form.wa}`,
      `Layanan: ${form.layanan || "—"}`,
      "",
      "Pesan:",
      form.pesan,
    ];
    const msg = encodeURIComponent(lines.join("\n"));
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`, "_blank");
  }

  return (
    <div className="min-h-screen bg-background text-foreground" style={{ fontFamily: "'Outfit', sans-serif" }}>
      {/* Ganti googleVerificationCode dengan kode dari Google Search Console setelah mendaftar */}
      <SEO googleVerificationCode="" />

      {/* ── NAVBAR ── */}
      <nav
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
        style={{ background: scrolled ? BRAND_NAVY : "transparent", boxShadow: scrolled ? "0 2px 20px rgba(26,43,82,0.25)" : "none" }}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <button onClick={() => scrollTo("home")} className="flex items-center gap-3">
              <img
                src={logoNNN}
                alt="Logo PT NNN Bersaudara Indonesia"
                className="h-10 w-auto object-contain"
              />
              <div className="hidden sm:block leading-tight">
                <p className="text-white font-bold text-sm leading-none" style={{ fontFamily: "'Barlow Condensed', sans-serif", letterSpacing: "0.05em" }}>PT NNN BERSAUDARA</p>
                <p className="text-[#CC2B2B] text-xs leading-none font-semibold">INDONESIA</p>
              </div>
            </button>

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center gap-7">
              {NAV_LINKS.map((link) => {
                const id = link.href.replace("#", "");
                return (
                  <button
                    key={link.href}
                    onClick={() => scrollTo(id)}
                    className="text-sm font-medium transition-colors"
                    style={{ color: active === id ? "#CC2B2B" : "rgba(255,255,255,0.85)" }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = "#CC2B2B")}
                    onMouseLeave={(e) => (e.currentTarget.style.color = active === id ? "#CC2B2B" : "rgba(255,255,255,0.85)")}
                  >
                    {link.label}
                  </button>
                );
              })}
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noreferrer"
                className="ml-2 text-white text-sm font-semibold px-5 py-2.5 rounded-sm transition-colors"
                style={{ background: BRAND_RED }}
                onMouseEnter={(e) => (e.currentTarget.style.background = "#aa1f1f")}
                onMouseLeave={(e) => (e.currentTarget.style.background = BRAND_RED)}
              >
                Hubungi Kami
              </a>
            </div>

            <button className="lg:hidden text-white p-2" onClick={() => setMenuOpen(!menuOpen)}>
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>

          {/* Mobile Menu */}
          {menuOpen && (
            <div className="lg:hidden border-t border-white/10 py-4" style={{ background: BRAND_NAVY }}>
              {NAV_LINKS.map((link) => (
                <button
                  key={link.href}
                  onClick={() => { scrollTo(link.href.replace("#", "")); setMenuOpen(false); }}
                  className="block w-full text-left py-3 px-4 text-white/80 hover:text-white text-sm font-medium transition-colors"
                >
                  {link.label}
                </button>
              ))}
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noreferrer"
                className="block mt-3 mx-4 text-white text-sm font-semibold px-5 py-3 rounded-sm text-center"
                style={{ background: BRAND_RED }}
              >
                Hubungi Kami
              </a>
            </div>
          )}
        </div>
      </nav>

      {/* ── HERO ── */}
      <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={photoCATWorkshop}
            alt="Unit pompa CAT NNN Bersaudara di workshop"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0" style={{ background: `linear-gradient(100deg, ${BRAND_NAVY}F5 40%, ${BRAND_NAVY}99 70%, ${BRAND_NAVY}44 100%)` }} />
        </div>

        <div className="relative max-w-7xl mx-auto px-6 lg:px-8 py-32 lg:py-0">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-sm px-4 py-1.5 mb-8 border" style={{ background: `${BRAND_RED}22`, borderColor: `${BRAND_RED}55` }}>
              <MapPin size={13} style={{ color: BRAND_RED }} />
              <span className="text-xs font-semibold tracking-widest uppercase" style={{ color: BRAND_RED }}>Balikpapan, Kalimantan Timur</span>
            </div>

            <h1
              className="text-white mb-6 leading-none"
              style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "clamp(2.8rem, 6vw, 5.5rem)", fontWeight: 800, letterSpacing: "-0.01em" }}
            >
              Solusi Pipa HDPE,{" "}
              <span style={{ color: BRAND_RED }}>Pompa Dewatering,</span>{" "}
              Pompa Lumpur & Transportasi
            </h1>

            <p className="text-white/70 text-lg leading-relaxed mb-10 max-w-xl">
              PT NNN Bersaudara Indonesia hadir sebagai mitra terpercaya untuk kebutuhan penjualan dan penyewaan pipa HDPE, rental pompa dewatering, pompa lumpur, serta transportasi proyek di sektor tambang, konstruksi, dan industri.
            </p>

            <div className="flex flex-wrap gap-4 mb-16">
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-white font-semibold px-7 py-3.5 rounded-sm transition-colors"
                style={{ background: BRAND_RED }}
                onMouseEnter={(e) => (e.currentTarget.style.background = "#aa1f1f")}
                onMouseLeave={(e) => (e.currentTarget.style.background = BRAND_RED)}
              >
                <MessageCircle size={18} />
                Hubungi Sales Kami
              </a>
              <button
                onClick={() => scrollTo("layanan")}
                className="inline-flex items-center gap-2 border border-white/30 text-white font-semibold px-7 py-3.5 rounded-sm hover:bg-white/10 transition-colors"
              >
                Lihat Layanan <ArrowRight size={18} />
              </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[
                { value: "4+", label: "Sektor Layanan" },
                { value: "4+", label: "Client Perusahaan Besar" },
                { value: "100%", label: "Komitmen Profesional" },
                { value: "24/7", label: "Responsif & Siap" },
              ].map((stat) => (
                <div key={stat.label} className="border-l-2 pl-4" style={{ borderColor: BRAND_RED }}>
                  <p className="font-black text-2xl leading-none" style={{ fontFamily: "'Barlow Condensed', sans-serif", color: BRAND_RED }}>{stat.value}</p>
                  <p className="text-white/60 text-xs mt-1 leading-snug">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/40 flex flex-col items-center gap-2 animate-bounce">
          <span className="text-xs tracking-widest uppercase">Scroll</span>
          <ChevronDown size={16} />
        </div>
      </section>

      {/* ── ABOUT ── */}
      <section id="tentang" className="py-24 lg:py-32 bg-background">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="aspect-[4/3] rounded-sm overflow-hidden bg-muted">
                <img
                  src={photoCATPump}
                  alt="Unit pompa lumpur CAT NNN Bersaudara siap operasi di lapangan"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 w-48 h-36 rounded-sm overflow-hidden border-4 border-background shadow-xl bg-muted hidden sm:block">
                <img
                  src={photoHino300Front}
                  alt="Armada truk Hino 300 NNN Bersaudara"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute top-0 -left-4 w-1 h-24" style={{ background: BRAND_RED }} />
            </div>

            <div className="lg:pl-8">
              <p className="text-xs font-bold tracking-widest uppercase mb-4" style={{ color: BRAND_RED }}>Tentang Kami</p>
              <h2
                className="text-foreground mb-6 leading-tight"
                style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "clamp(2rem, 3.5vw, 3rem)", fontWeight: 700 }}
              >
                Mitra Terpercaya untuk Operasional Industri
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-8">
                PT NNN Bersaudara Indonesia adalah perusahaan berbasis di Balikpapan, Kalimantan Timur, yang bergerak di bidang penjualan dan penyewaan pipa HDPE, rental pompa dewatering, pompa lumpur, serta layanan transportasi. Kami mendukung kebutuhan operasional industri, pertambangan, konstruksi, dan infrastruktur dengan layanan yang responsif, profesional, dan terpercaya.
              </p>
              <ul className="space-y-3">
                {[
                  "Berbasis di Balikpapan, Kalimantan Timur",
                  "Mendukung sektor tambang & industri",
                  "Layanan cepat dan responsif",
                  "Profesional dan terpercaya",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-foreground text-sm font-medium">
                    <CheckCircle size={17} style={{ color: BRAND_RED }} className="shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ── SERVICES ── */}
      <section id="layanan" className="py-24 lg:py-32" style={{ background: BRAND_NAVY }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="max-w-2xl mb-16">
            <p className="text-xs font-bold tracking-widest uppercase mb-4" style={{ color: BRAND_RED }}>Layanan Kami</p>
            <h2
              className="text-white leading-tight"
              style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "clamp(2rem, 3.5vw, 3rem)", fontWeight: 700 }}
            >
              Solusi Lengkap untuk Kebutuhan Industri
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-px" style={{ background: "rgba(255,255,255,0.08)" }}>
            {SERVICES.map((svc) => (
              <div
                key={svc.number}
                className="group p-8 lg:p-10 relative overflow-hidden transition-colors duration-300"
                style={{ background: BRAND_NAVY }}
                onMouseEnter={(e) => (e.currentTarget.style.background = "#1e3260")}
                onMouseLeave={(e) => (e.currentTarget.style.background = BRAND_NAVY)}
              >
                <div className="absolute top-6 right-8 font-black text-7xl select-none" style={{ fontFamily: "'Barlow Condensed', sans-serif", color: "rgba(255,255,255,0.04)" }}>
                  {svc.number}
                </div>
                <p className="text-xs font-bold tracking-widest mb-6" style={{ color: BRAND_RED }}>{svc.number}</p>
                <h3
                  className="text-white mb-4 leading-tight"
                  style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "1.4rem", fontWeight: 700 }}
                >
                  {svc.title}
                </h3>
                <p className="text-white/60 text-sm leading-relaxed mb-8">{svc.description}</p>
                <button
                  onClick={() => scrollTo("kontak")}
                  className="inline-flex items-center gap-2 text-sm font-semibold transition-all group-hover:gap-3"
                  style={{ color: BRAND_RED }}
                >
                  Konsultasi Kebutuhan <ArrowRight size={16} />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── GALLERY ── */}
      <section id="galeri" className="py-24 lg:py-32 bg-background">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-xs font-bold tracking-widest uppercase mb-4" style={{ color: BRAND_RED }}>Galeri Proyek</p>
              <h2
                className="text-foreground leading-tight"
                style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "clamp(2rem, 3.5vw, 3rem)", fontWeight: 700 }}
              >
                Dokumentasi Unit & Armada Kami
              </h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {GALLERY_FILTERS.map((f) => (
                <button
                  key={f}
                  onClick={() => setGalleryFilter(f)}
                  className="px-4 py-1.5 text-xs font-semibold rounded-sm border transition-colors"
                  style={
                    galleryFilter === f
                      ? { background: BRAND_RED, color: "#fff", borderColor: BRAND_RED }
                      : { background: "transparent", color: "#5A6580", borderColor: "rgba(26,43,82,0.2)" }
                  }
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
            {filteredGallery.map((item) => (
              <div key={item.id} className="group relative aspect-square overflow-hidden rounded-sm bg-muted">
                <img
                  src={item.img}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-3" style={{ background: "linear-gradient(to top, rgba(26,43,82,0.9) 0%, rgba(26,43,82,0.3) 60%, transparent 100%)" }}>
                  <span className="text-[10px] font-bold tracking-wide uppercase" style={{ color: BRAND_RED }}>{item.category}</span>
                  <p className="text-white text-xs font-semibold leading-snug">{item.title}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── ADVANTAGES ── */}
      <section className="py-24 lg:py-32 bg-secondary">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="max-w-2xl mb-16">
            <p className="text-xs font-bold tracking-widest uppercase mb-4" style={{ color: BRAND_RED }}>Keunggulan Kami</p>
            <h2
              className="text-foreground leading-tight mb-4"
              style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "clamp(2rem, 3.5vw, 3rem)", fontWeight: 700 }}
            >
              Mengapa Memilih PT NNN Bersaudara?
            </h2>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Kami hadir dengan komitmen penuh untuk mendukung operasional proyek Anda — dari peralatan berkualitas hingga layanan purna jual.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {ADVANTAGES.map((adv) => (
              <div key={adv.number}>
                <div className="flex items-start gap-5">
                  <span
                    className="font-black text-4xl leading-none shrink-0"
                    style={{ fontFamily: "'Barlow Condensed', sans-serif", color: BRAND_RED }}
                  >
                    {adv.number}
                  </span>
                  <div>
                    <h3 className="font-bold text-foreground mb-2 text-base leading-snug">{adv.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">{adv.desc}</p>
                  </div>
                </div>
                <div className="mt-6 h-px bg-border" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CLIENTS ── */}
      <section id="client" className="py-24 lg:py-32 bg-background">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <p className="text-xs font-bold tracking-widest uppercase mb-4" style={{ color: BRAND_RED }}>Client Kami</p>
            <h2
              className="text-foreground leading-tight mb-4"
              style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "clamp(2rem, 3.5vw, 3rem)", fontWeight: 700 }}
            >
              Dipercaya oleh Perusahaan Terkemuka
            </h2>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Dipercaya oleh berbagai perusahaan di sektor pertambangan, logistik, dan industri di Kalimantan Timur.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
            {CLIENTS.map((client) => (
              <div
                key={client.name}
                className="border border-border rounded-sm p-6 flex flex-col items-center gap-4 group transition-all duration-200 bg-card"
                onMouseEnter={(e) => { e.currentTarget.style.borderColor = BRAND_RED; e.currentTarget.style.boxShadow = "0 4px 20px rgba(204,43,43,0.1)"; }}
                onMouseLeave={(e) => { e.currentTarget.style.borderColor = ""; e.currentTarget.style.boxShadow = ""; }}
              >
                <div className="w-full h-16 flex items-center justify-center">
                  <img
                    src={client.logo}
                    alt={`Logo ${client.name}`}
                    className="max-h-14 max-w-full w-auto object-contain"
                  />
                </div>
                <div className="text-center">
                  <p className="text-foreground text-sm font-semibold leading-snug">{client.name}</p>
                  <p className="text-muted-foreground text-xs mt-1">{client.sector}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Testimonial */}
          <div className="rounded-sm p-8 lg:p-12 max-w-3xl mx-auto" style={{ background: BRAND_NAVY }}>
            <div className="flex gap-1 mb-6">
              {[...Array(5)].map((_, i) => <Star key={i} size={16} style={{ color: BRAND_RED, fill: BRAND_RED }} />)}
            </div>
            <blockquote className="text-white/90 text-lg leading-relaxed mb-8 italic">
              "Kami mengandalkan PT NNN Bersaudara untuk kebutuhan pipa HDPE dan rental pompa lumpur di site tambang kami. Pelayanan mereka profesional, harga kompetitif, dan pengiriman selalu tepat jadwal."
            </blockquote>
            <div className="flex items-center gap-4">
              <div className="w-16 h-12 rounded-sm overflow-hidden bg-white flex items-center justify-center p-1">
                <img src={logoThriveni} alt="Logo PT Thriveni Indo Mining" className="w-full h-full object-contain" />
              </div>
              <div>
                <p className="text-white font-semibold text-sm">Site Operation Manager</p>
                <p className="text-xs" style={{ color: BRAND_RED }}>PT Thriveni Indo Mining · Pertambangan</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── SERVICE AREA ── */}
      <section className="py-24 lg:py-32 relative overflow-hidden" style={{ background: BRAND_NAVY }}>
        <div className="absolute inset-0 opacity-15">
          <img
            src={photoPontoon}
            alt="Pontoon pompa lumpur NNN Bersaudara persiapan proyek"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
          <div className="max-w-2xl mb-16">
            <p className="text-xs font-bold tracking-widest uppercase mb-4" style={{ color: BRAND_RED }}>Area Layanan</p>
            <h2
              className="text-white leading-tight mb-6"
              style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "clamp(2rem, 3.5vw, 3rem)", fontWeight: 700 }}
            >
              Melayani Seluruh Wilayah Kalimantan Timur
            </h2>
            <p className="text-white/60 text-sm leading-relaxed">
              Berbasis di Balikpapan, PT NNN Bersaudara Indonesia siap mendukung kebutuhan proyek dan industri di wilayah Kalimantan Timur dan sekitarnya — dari area tambang hingga kawasan infrastruktur dan konstruksi.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { label: "Kantor Pusat", value: "JL. DR SUTOMO NO. 71, Sumber Rejo, Balikpapan Tengah" },
              { label: "Jangkauan Layanan", value: "Kalimantan Timur & Wilayah Sekitarnya" },
              { label: "Sektor Utama", value: "Tambang, Konstruksi, Industri, Logistik & Infrastruktur" },
            ].map((item) => (
              <div key={item.label} className="border border-white/10 rounded-sm p-6">
                <p className="text-xs font-bold tracking-widest uppercase mb-3" style={{ color: BRAND_RED }}>{item.label}</p>
                <p className="text-white font-medium text-sm leading-relaxed">{item.value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA STRIP ── */}
      <section style={{ background: BRAND_RED }} className="py-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <h2
              className="text-white leading-tight mb-2"
              style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "clamp(1.6rem, 3vw, 2.4rem)", fontWeight: 700 }}
            >
              Butuh Pipa HDPE, Pompa, atau Transportasi?
            </h2>
            <p className="text-white/80 text-sm">Hubungi PT NNN Bersaudara Indonesia untuk konsultasi kebutuhan proyek dan penawaran terbaik.</p>
          </div>
          <div className="flex flex-wrap gap-4 shrink-0">
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 font-bold px-7 py-3.5 rounded-sm transition-colors whitespace-nowrap"
              style={{ background: "#fff", color: BRAND_RED }}
            >
              <MessageCircle size={18} />
              Hubungi Sales Kami
            </a>
            <a
              href={`tel:+${WHATSAPP_NUMBER}`}
              className="inline-flex items-center gap-2 border border-white/50 text-white font-semibold px-7 py-3.5 rounded-sm hover:bg-white/10 transition-colors whitespace-nowrap"
            >
              <Phone size={18} />
              +62 813-5218-015
            </a>
          </div>
        </div>
      </section>

      {/* ── CONTACT ── */}
      <section id="kontak" className="py-24 lg:py-32 bg-background">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Info */}
            <div>
              <p className="text-xs font-bold tracking-widest uppercase mb-4" style={{ color: BRAND_RED }}>Kontak</p>
              <h2
                className="text-foreground leading-tight mb-6"
                style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "clamp(2rem, 3.5vw, 3rem)", fontWeight: 700 }}
              >
                Hubungi Kami Sekarang
              </h2>
              <p className="text-muted-foreground text-sm leading-relaxed mb-10">
                Tim kami siap merespons dengan cepat untuk semua kebutuhan operasional proyek Anda.
              </p>
              <div className="space-y-6">
                {[
                  { Icon: MapPin, label: "Alamat", content: "JL. DR SUTOMO NO. 71, RT 006, RW 000, Sumber Rejo, Balikpapan Tengah, Kota Balikpapan, Kalimantan Timur 76124", href: undefined },
                  { Icon: Mail, label: "Email", content: "sales@nnnbersaudara.com", href: "mailto:sales@nnnbersaudara.com" },
                  { Icon: Phone, label: "Telepon / WhatsApp", content: "+62 813-5218-015", href: `https://wa.me/${WHATSAPP_NUMBER}` },
                ].map(({ Icon, label, content, href }) => (
                  <div key={label} className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-muted flex items-center justify-center rounded-sm shrink-0">
                      <Icon size={18} style={{ color: BRAND_RED }} />
                    </div>
                    <div>
                      <p className="font-semibold text-foreground text-sm mb-1">{label}</p>
                      {href ? (
                        <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className="text-sm hover:underline" style={{ color: BRAND_RED }}>{content}</a>
                      ) : (
                        <p className="text-muted-foreground text-sm leading-relaxed">{content}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-10 p-4 bg-muted rounded-sm">
                <p className="text-muted-foreground text-xs text-center">Respons cepat · Profesional · Terpercaya sejak awal berdiri</p>
              </div>
            </div>

            {/* Form */}
            <form onSubmit={handleWA} className="space-y-5">
              {[
                { id: "nama", label: "Nama", placeholder: "Nama lengkap Anda", type: "text", required: true },
                { id: "perusahaan", label: "Nama Perusahaan", placeholder: "Nama perusahaan Anda", type: "text", required: true },
                { id: "wa", label: "Nomor WhatsApp", placeholder: "Contoh: 08xx-xxxx-xxxx", type: "tel", required: true },
              ].map(({ id, label, placeholder, type, required }) => (
                <div key={id}>
                  <label className="block text-foreground text-sm font-semibold mb-2">{label} {required && <span style={{ color: BRAND_RED }}>*</span>}</label>
                  <input
                    type={type}
                    placeholder={placeholder}
                    required={required}
                    value={form[id as keyof typeof form]}
                    onChange={(e) => setForm({ ...form, [id]: e.target.value })}
                    className="w-full bg-muted border border-border rounded-sm px-4 py-3 text-sm text-foreground placeholder-muted-foreground focus:outline-none transition-colors"
                    onFocus={(e) => (e.currentTarget.style.borderColor = BRAND_RED)}
                    onBlur={(e) => (e.currentTarget.style.borderColor = "")}
                  />
                </div>
              ))}
              <div>
                <label className="block text-foreground text-sm font-semibold mb-2">Kebutuhan Layanan</label>
                <select
                  value={form.layanan}
                  onChange={(e) => setForm({ ...form, layanan: e.target.value })}
                  className="w-full bg-muted border border-border rounded-sm px-4 py-3 text-sm text-foreground focus:outline-none transition-colors"
                  onFocus={(e) => (e.currentTarget.style.borderColor = BRAND_RED)}
                  onBlur={(e) => (e.currentTarget.style.borderColor = "")}
                >
                  <option value="">Pilih layanan...</option>
                  <option>Penjualan Pipa HDPE</option>
                  <option>Penyewaan Pipa HDPE</option>
                  <option>Rental Pompa Dewatering</option>
                  <option>Rental Pompa Lumpur</option>
                  <option>Transportasi Proyek</option>
                </select>
              </div>
              <div>
                <label className="block text-foreground text-sm font-semibold mb-2">Pesan <span style={{ color: BRAND_RED }}>*</span></label>
                <textarea
                  rows={4}
                  placeholder="Jelaskan kebutuhan proyek atau pertanyaan Anda..."
                  required
                  value={form.pesan}
                  onChange={(e) => setForm({ ...form, pesan: e.target.value })}
                  className="w-full bg-muted border border-border rounded-sm px-4 py-3 text-sm text-foreground placeholder-muted-foreground focus:outline-none transition-colors resize-none"
                  onFocus={(e) => (e.currentTarget.style.borderColor = BRAND_RED)}
                  onBlur={(e) => (e.currentTarget.style.borderColor = "")}
                />
              </div>
              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 text-white font-bold py-4 rounded-sm transition-colors"
                style={{ background: BRAND_RED }}
                onMouseEnter={(e) => (e.currentTarget.style.background = "#aa1f1f")}
                onMouseLeave={(e) => (e.currentTarget.style.background = BRAND_RED)}
              >
                <MessageCircle size={18} />
                Kirim Pesan via WhatsApp
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="pt-16 pb-8" style={{ background: "#0B1428" }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
            <div className="lg:col-span-2">
              <div className="flex items-center gap-3 mb-5">
                <img
                  src={logoNNN}
                  alt="Logo PT NNN Bersaudara Indonesia"
                  className="h-12 w-auto object-contain"
                />
                <div>
                  <p className="text-white font-bold text-sm leading-none" style={{ fontFamily: "'Barlow Condensed', sans-serif", letterSpacing: "0.05em" }}>PT NNN BERSAUDARA</p>
                  <p className="text-xs leading-none font-semibold" style={{ color: BRAND_RED }}>INDONESIA</p>
                </div>
              </div>
              <p className="text-white/50 text-xs leading-relaxed mb-6 max-w-xs">
                Penjualan & Penyewaan Pipa HDPE · Rental Pompa Dewatering · Rental Pompa Lumpur · Transportasi Proyek.<br /><br />
                Mitra terpercaya untuk kebutuhan operasional industri, pertambangan, konstruksi, dan infrastruktur di Kalimantan Timur.
              </p>
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-white text-xs font-semibold px-5 py-2.5 rounded-sm transition-colors"
                style={{ background: BRAND_RED }}
                onMouseEnter={(e) => (e.currentTarget.style.background = "#aa1f1f")}
                onMouseLeave={(e) => (e.currentTarget.style.background = BRAND_RED)}
              >
                <MessageCircle size={14} />
                Hubungi via WhatsApp
              </a>
            </div>

            <div>
              <p className="text-white text-xs font-bold tracking-widest uppercase mb-5">Navigasi</p>
              <ul className="space-y-3">
                {NAV_LINKS.map((l) => (
                  <li key={l.href}>
                    <button
                      onClick={() => scrollTo(l.href.replace("#", ""))}
                      className="text-white/50 text-sm transition-colors"
                      onMouseEnter={(e) => (e.currentTarget.style.color = BRAND_RED)}
                      onMouseLeave={(e) => (e.currentTarget.style.color = "")}
                    >
                      {l.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="text-white text-xs font-bold tracking-widest uppercase mb-5">Layanan</p>
              <ul className="space-y-3">
                {["Penjualan Pipa HDPE", "Penyewaan Pipa HDPE", "Rental Pompa Dewatering", "Rental Pompa Lumpur", "Transportasi Proyek"].map((s) => (
                  <li key={s}>
                    <button
                      onClick={() => scrollTo("layanan")}
                      className="text-white/50 text-sm transition-colors text-left"
                      onMouseEnter={(e) => (e.currentTarget.style.color = BRAND_RED)}
                      onMouseLeave={(e) => (e.currentTarget.style.color = "")}
                    >
                      {s}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-white/30 text-xs">Copyright © 2026 PT NNN Bersaudara Indonesia. All Rights Reserved.</p>
            <p className="text-white/30 text-xs">Balikpapan, Kalimantan Timur, Indonesia</p>
          </div>
        </div>
      </footer>

      {/* Floating WA button */}
      <a
        href={`https://wa.me/${WHATSAPP_NUMBER}`}
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-[#25D366] rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform"
        title="Chat via WhatsApp"
        aria-label="Hubungi kami via WhatsApp"
      >
        <MessageCircle size={26} className="text-white" />
      </a>
    </div>
  );
}
