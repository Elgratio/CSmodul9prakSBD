import { Button } from "@/components/ui/button";
import { ArrowRight, Check, Smartphone, TrendingUp, Lock, Send, PiggyBank, Zap } from "lucide-react";
import { useEffect, useState } from "react";
import heroImage from './webimage.webp';

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [visibleCards, setVisibleCards] = useState<number[]>([]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    // Stagger card animations on scroll
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const index = parseInt(entry.target.getAttribute("data-index") || "0");
          setVisibleCards((prev) => {
            if (prev.includes(index)) return prev;
            return [...prev, index];
          });
        }
      });
    });

    document.querySelectorAll("[data-index]").forEach((el) => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-background/95 backdrop-blur-md shadow-sm border-b border-border"
            : "bg-transparent"
        }`}
      >
        <div className="container flex items-center justify-between py-4 md:py-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-lg">J</span>
            </div>
            <span className="font-display font-bold text-xl hidden sm:inline">Jenius</span>
          </div>

          <div className="flex items-center gap-4">
            <a
              href="#features"
              className="hidden md:inline text-sm font-medium hover:text-primary transition-colors"
            >
              Features
            </a>
            <a
              href="#security"
              className="hidden md:inline text-sm font-medium hover:text-primary transition-colors"
            >
              Security
            </a>
            <Button
              className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold gap-2"
              size="sm"
            >
              Download App
              <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 md:pt-40 md:pb-32 relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <img
            src=""
            alt="Hero Background"
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background via-background/50 to-background" />
        </div>

        <div className="container">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left: Text Content */}
            <div className="space-y-8 animate-in fade-in slide-in-from-left-4 duration-700">
              <div className="space-y-4">
                <h1 className="font-display font-bold text-4xl md:text-6xl leading-tight">
                  Kelola Keuangan Lebih <span className="text-primary">Simpel</span>
                </h1>
                <p className="text-lg md:text-xl text-muted-foreground max-w-lg">
                  Menabung, bertransaksi, hingga memulai kehidupan yang lebih baik bisa dilakukan
                  dengan Jenius. Semua dalam satu aplikasi yang mudah digunakan.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  size="lg"
                  className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold gap-2"
                >
                  Download Sekarang
                  <ArrowRight className="w-5 h-5" />
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-2 border-primary text-primary hover:bg-primary/5"
                >
                  Pelajari Lebih Lanjut
                </Button>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-4 pt-4">
                <div className="space-y-1">
                  <p className="text-2xl md:text-3xl font-bold text-primary">6.1M+</p>
                  <p className="text-sm text-muted-foreground">Pengguna Aktif</p>
                </div>
                <div className="space-y-1">
                  <p className="text-2xl md:text-3xl font-bold text-primary">73+</p>
                  <p className="text-sm text-muted-foreground">Fitur Inovasi</p>
                </div>
                <div className="space-y-1">
                  <p className="text-2xl md:text-3xl font-bold text-primary">50K+</p>
                  <p className="text-sm text-muted-foreground">Co.Creators</p>
                </div>
              </div>
            </div>

            {/* Right: Phone Mockup */}
            <div className="hidden md:flex justify-center animate-in fade-in slide-in-from-right-4 duration-700 delay-200">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 blur-3xl rounded-full" />
                <img
                  src={heroImage}
                  alt="Jenius App Interface"
                  className="relative z-10 w-full max-w-sm drop-shadow-2xl"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Diagonal Divider */}
      <div className="relative h-20 md:h-32 bg-gradient-to-b from-background to-muted/50 overflow-hidden">
        <svg
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
          className="absolute w-full h-full"
        >
          <path d="M0,50 Q300,0 600,50 T1200,50 L1200,120 L0,120 Z" fill="currentColor" />
        </svg>
      </div>

      {/* Features Section */}
      <section id="features" className="py-20 md:py-32 bg-muted/50">
        <div className="container">
          <div className="text-center space-y-4 mb-16">
            <h2 className="font-display font-bold text-3xl md:text-5xl">Fitur Unggulan</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Semua yang Anda butuhkan untuk mengelola keuangan dengan lebih cerdas dan efisien
            </p>
          </div>

          {/* Feature Cards Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: Send,
                title: "Transfer Mudah",
                description: "Kirim uang tanpa nomor rekening dengan fitur Send It yang revolusioner",
              },
              {
                icon: PiggyBank,
                title: "Tabungan Fleksibel",
                description: "Pilih dari berbagai jenis tabungan sesuai dengan tujuan finansial Anda",
              },
              {
                icon: TrendingUp,
                title: "Investasi Cerdas",
                description: "Mulai investasi dengan mudah melalui Reksa Dana, Obligasi, dan SBN",
              },
              {
                icon: Zap,
                title: "Pembayaran Instan",
                description: "Bayar tagihan, top up e-wallet, dan transaksi lainnya dalam sekejap",
              },
              {
                icon: Smartphone,
                title: "Multi-Kartu Debit",
                description: "Dapatkan hingga 3 kartu debit dengan fitur dan keuntungan berbeda",
              },
              {
                icon: Check,
                title: "Rewards & Benefit",
                description: "Nikmati Green Club, Yay Points, dan berbagai promosi menarik setiap hari",
              },
            ].map((feature, index) => {
              const Icon = feature.icon;
              const isVisible = visibleCards.includes(index);
              return (
                <div
                  key={index}
                  data-index={index}
                  className={`group bg-background rounded-2xl p-6 md:p-8 border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:scale-105 cursor-pointer ${
                    isVisible ? "animate-in fade-in slide-in-from-bottom-4" : "opacity-0"
                  }`}
                  style={{
                    transitionDelay: isVisible ? `${index * 100}ms` : "0ms",
                  }}
                >
                  <div className="mb-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-primary to-primary/60 rounded-lg flex items-center justify-center">
                      <Icon className="w-6 h-6 text-primary-foreground" />
                    </div>
                  </div>
                  <h3 className="font-display font-bold text-xl mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Security Section */}
      <section id="security" className="py-20 md:py-32 relative overflow-hidden">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Right: Content */}
            <div className="space-y-8 order-1 md:order-2 animate-in fade-in slide-in-from-right-4 duration-700">
              <div className="space-y-4">
                <h2 className="font-display font-bold text-3xl md:text-5xl">
                  Keamanan <span className="text-primary">Terjamin</span>
                </h2>
                <p className="text-lg text-muted-foreground">
                  Data Anda adalah prioritas kami. Dengan enkripsi tingkat bank dan sistem keamanan
                  berlapis, transaksi Anda selalu aman dan terlindungi.
                </p>
              </div>

              <div className="space-y-4">
                {[
                  {
                    title: "Enkripsi End-to-End",
                    desc: "Semua data pribadi dan transaksi dienkripsi dengan standar internasional",
                  },
                  {
                    title: "Verifikasi Multi-Layer",
                    desc: "Autentikasi berlapis untuk memastikan hanya Anda yang bisa mengakses akun",
                  },
                  {
                    title: "Monitoring 24/7",
                    desc: "Sistem keamanan kami memantau setiap transaksi untuk mendeteksi aktivitas mencurigakan",
                  },
                  {
                    title: "Asuransi Perlindungan",
                    desc: "Perlindungan asuransi untuk setiap transaksi dan saldo Anda",
                  },
                ].map((item, index) => (
                  <div key={index} className="flex gap-4">
                    <div className="flex-shrink-0">
                      <div className="flex items-center justify-center h-8 w-8 rounded-lg bg-primary/20">
                        <Check className="h-5 w-5 text-primary" />
                      </div>
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground">{item.title}</h4>
                      <p className="text-sm text-muted-foreground">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Diagonal Divider */}
      <div className="relative h-20 md:h-32 bg-gradient-to-b from-background to-primary/10 overflow-hidden">
        <svg
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
          className="absolute w-full h-full"
        >
          <path d="M0,50 Q300,100 600,50 T1200,50 L1200,0 L0,0 Z" fill="currentColor" />
        </svg>
      </div>

      {/* CTA Section */}
      <section className="py-20 md:py-32 bg-gradient-to-br from-primary to-primary/80 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-40 h-40 bg-primary-foreground rounded-full blur-3xl" />
          <div className="absolute bottom-10 right-10 w-40 h-40 bg-primary-foreground rounded-full blur-3xl" />
        </div>

        <div className="container relative z-10">
          <div className="text-center space-y-8 max-w-2xl mx-auto">
            <div className="space-y-4">
              <h2 className="font-display font-bold text-4xl md:text-5xl text-primary-foreground">
                Siap Mengubah Hidup Finansial Anda?
              </h2>
              <p className="text-lg text-primary-foreground/90">
                Bergabunglah dengan jutaan pengguna Jenius yang telah merasakan kemudahan mengelola
                keuangan. Proses pendaftaran hanya membutuhkan beberapa menit.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold gap-2"
              >
                Download Aplikasi
                <ArrowRight className="w-5 h-5" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-2 border-primary-foreground text-primary-foreground hover:bg-primary-foreground/10"
              >
                Buka Website
              </Button>
            </div>

            <p className="text-sm text-primary-foreground/70">
              Tersedia di iOS dan Android. Gratis selamanya, tanpa biaya tersembunyi.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground text-primary-foreground py-12 md:py-16">
        <div className="container">
          <div className="grid md:grid-cols-4 gap-8 mb-12">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                  <span className="text-foreground font-bold">J</span>
                </div>
                <span className="font-display font-bold">Jenius</span>
              </div>
              <p className="text-sm text-primary-foreground/70">
                Solusi keuangan digital untuk kehidupan yang lebih baik.
              </p>
            </div>

            <div className="space-y-4">
              <h4 className="font-semibold">Produk</h4>
              <ul className="space-y-2 text-sm text-primary-foreground/70">
                <li>
                  <a href="#" className="hover:text-primary-foreground transition">
                    Tabungan
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary-foreground transition">
                    Investasi
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary-foreground transition">
                    Kartu Debit
                  </a>
                </li>
              </ul>
            </div>

            <div className="space-y-4">
              <h4 className="font-semibold">Perusahaan</h4>
              <ul className="space-y-2 text-sm text-primary-foreground/70">
                <li>
                  <a href="#" className="hover:text-primary-foreground transition">
                    Tentang Kami
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary-foreground transition">
                    Karir
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary-foreground transition">
                    Blog
                  </a>
                </li>
              </ul>
            </div>

            <div className="space-y-4">
              <h4 className="font-semibold">Dukungan</h4>
              <ul className="space-y-2 text-sm text-primary-foreground/70">
                <li>
                  <a href="#" className="hover:text-primary-foreground transition">
                    FAQ
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary-foreground transition">
                    Hubungi Kami
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary-foreground transition">
                    Kebijakan Privasi
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-primary-foreground/20 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-primary-foreground/70">
            <p>&copy; 2026 Jenius. Semua hak dilindungi.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-primary-foreground transition">
                Twitter
              </a>
              <a href="#" className="hover:text-primary-foreground transition">
                Instagram
              </a>
              <a href="#" className="hover:text-primary-foreground transition">
                LinkedIn
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
