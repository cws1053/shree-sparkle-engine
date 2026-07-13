import { createFileRoute, Link } from "@tanstack/react-router";
import { motion, useMotionValue, useSpring } from "motion/react";
import { useEffect, useRef, useState } from "react";
import mandalaImg from "@/assets/mandala.png";

export const Route = createFileRoute("/emerald-panna-stone")({
  head: () => ({
    meta: [
      { title: "Emerald (Panna Stone) — Certified Natural Panna | Shree Dev Ratna" },
      {
        name: "description",
        content:
          "Certified natural Emerald (Panna) — the Gem of Mercury. Colombian, Zambian & Brazilian varieties for intellect, communication & business mastery. Free shipping across India.",
      },
      { property: "og:title", content: "Emerald (Panna Stone) — Gem of Mercury | Shree Dev Ratna" },
      { property: "og:description", content: "पन्ना — sharpen your mind, command every room. Lab-certified natural Emerald matched to your horoscope." },
      { property: "og:type", content: "product.group" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: EmeraldPage,
});

type Product = {
  title: string;
  carats: string;
  image: string;
  price: number;
  original?: number;
};

const PRODUCTS: Product[] = [
  { title: "Emerald (Panna Stone)", carats: "4.26 ct", image: "https://shreedevratna.com/wp-content/uploads/2026/06/4.webp", price: 13000, original: 14000 },
  { title: "Emerald (Panna Stone)", carats: "3.12 ct", image: "https://shreedevratna.com/wp-content/uploads/2026/06/5.webp", price: 10000, original: 11000 },
  { title: "Emerald (Panna Stone)", carats: "2.80 ct", image: "https://shreedevratna.com/wp-content/uploads/2026/06/ChatGPT-Image-Jun-16-2026-11_30_51-AM.webp", price: 7000, original: 8000 },
  { title: "Emerald (Panna Stone)", carats: "3.40 ct", image: "https://shreedevratna.com/wp-content/uploads/2026/06/ChatGPT-Image-Jun-16-2026-11_39_38-AM.webp", price: 10000, original: 11000 },
  { title: "Emerald (Panna Stone)", carats: "4.17 ct", image: "https://shreedevratna.com/wp-content/uploads/2026/06/ChatGPT-Image-Jun-16-2026-11_43_36-AM.webp", price: 12000, original: 13000 },
  { title: "Emerald (Panna Stone)", carats: "3.30 ct", image: "https://shreedevratna.com/wp-content/uploads/2026/06/2.webp", price: 10000, original: 11000 },
  { title: "Emerald (Panna Stone)", carats: "2.85 ct", image: "https://shreedevratna.com/wp-content/uploads/2026/06/Untitled-design-1.webp", price: 6000, original: 7000 },
  { title: "Emerald (Panna Stone)", carats: "3.54 ct", image: "https://shreedevratna.com/wp-content/uploads/2026/06/Untitled-design-2.webp", price: 8000, original: 9000 },
  { title: "Emerald (Panna Stone)", carats: "2.60 ct", image: "https://shreedevratna.com/wp-content/uploads/2026/06/Untitled-design-3.webp", price: 8000, original: 9000 },
  { title: "Emerald (Panna Stone)", carats: "4.09 ct", image: "https://shreedevratna.com/wp-content/uploads/2026/06/Untitled-design-5.webp", price: 13000, original: 14000 },
  { title: "Emerald (Panna Stone)", carats: "2.90 ct", image: "https://shreedevratna.com/wp-content/uploads/2026/06/Untitled-design-6.png", price: 11000, original: 12000 },
  { title: "Emerald (Panna Stone)", carats: "2.50 ct", image: "https://shreedevratna.com/wp-content/uploads/2026/06/Untitled-design-7-1.webp", price: 7000, original: 8000 },
  { title: "Emerald (Panna Stone)", carats: "4.46 ct", image: "https://shreedevratna.com/wp-content/uploads/2026/06/Untitled-design-8-1.webp", price: 12000, original: 13000 },
  { title: "Emerald Round", carats: "4 ct", image: "https://shreedevratna.com/wp-content/uploads/2026/05/Untitled-design-9.webp", price: 7900 },
  { title: "Emerald Round", carats: "4 ct", image: "https://shreedevratna.com/wp-content/uploads/2026/05/Untitled-design-10.webp", price: 9800 },
  { title: "Emerald Round", carats: "4 ct", image: "https://shreedevratna.com/wp-content/uploads/2026/05/Emerald-Panna-Stone%E2%80%8B-2.webp", price: 11999 },
  { title: "Emerald Square", carats: "4 ct", image: "https://shreedevratna.com/wp-content/uploads/2026/05/17.webp", price: 14999 },
  { title: "Emerald Square", carats: "4.3 ct", image: "https://shreedevratna.com/wp-content/uploads/2026/05/20.webp", price: 8999 },
  { title: "Emerald (Panna Stone)", carats: "premium", image: "https://shreedevratna.com/wp-content/uploads/2026/05/19.webp", price: 12900, original: 18000 },
];

const BENEFITS = [
  { title: "Business Success", desc: "Opens commercial opportunities.", icon: "◈" },
  { title: "Wealth", desc: "Attracts financial prosperity.", icon: "❖" },
  { title: "Intelligence", desc: "Sharpens analytical thinking.", icon: "☿" },
  { title: "Negotiations", desc: "Improves persuasion & speech.", icon: "☍" },
  { title: "Education", desc: "Academic excellence & memory.", icon: "✦" },
  { title: "Creativity", desc: "Unlocks artistic expression.", icon: "❋" },
];

function EmeraldPage() {
  return (
    <div className="min-h-screen overflow-x-hidden text-foreground">
      <Nav />
      <Hero />
      <Benefits />
      <ProductGrid />
      <ConsultCTA />
      <Footer />
    </div>
  );
}

function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", on);
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${scrolled ? "backdrop-blur-xl bg-ink/60 border-b border-gold/15" : ""}`}>
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-8">
        <Link to="/" className="flex items-center gap-2 font-display text-lg tracking-widest">
          <span className="grid h-9 w-9 place-items-center rounded-full border border-gold/40 text-gold shadow-[inset_0_0_20px_rgba(212,175,55,.25)]">॥</span>
          <span className="text-gold-gradient font-semibold">SHREE DEV RATNA</span>
        </Link>
        <nav className="hidden items-center gap-8 md:flex">
          <Link to="/" className="text-sm uppercase tracking-widest text-muted-foreground hover:text-gold">Home</Link>
          <Link to="/emerald-panna-stone" className="text-sm uppercase tracking-widest text-gold">Emerald</Link>
          <a href="/#planets" className="text-sm uppercase tracking-widest text-muted-foreground hover:text-gold">Planets</a>
          <a href="https://wa.me/919664593780" className="rounded-full border border-gold/50 px-4 py-2 text-xs uppercase tracking-widest text-gold hover:bg-gold hover:text-ink transition">Chat Now</a>
        </nav>
        <button aria-label="menu" onClick={() => setOpen((v) => !v)} className="md:hidden">
          <div className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-full border border-gold/40">
            <span className={`h-px w-4 bg-gold transition-transform ${open ? "translate-y-[3px] rotate-45" : ""}`} />
            <span className={`h-px w-4 bg-gold transition-transform ${open ? "-translate-y-[3px] -rotate-45" : ""}`} />
          </div>
        </button>
      </div>
      {open && (
        <div className="mx-4 mb-4 rounded-2xl border border-gold/20 bg-ink/95 p-6 backdrop-blur md:hidden">
          <div className="flex flex-col gap-4">
            <Link to="/" onClick={() => setOpen(false)} className="font-display text-lg text-gold-soft">Home</Link>
            <a href="/#collection" onClick={() => setOpen(false)} className="font-display text-lg text-gold-soft">Navratna</a>
            <a href="https://wa.me/919664593780" className="mt-2 rounded-full bg-gold px-5 py-3 text-center text-sm uppercase tracking-widest text-ink">Chat on WhatsApp</a>
          </div>
        </div>
      )}
    </header>
  );
}

function EmeraldGem({ size = 220 }: { size?: number }) {
  return (
    <div className="relative animate-float" style={{ width: size, height: size }}>
      {/* halo */}
      <div className="absolute inset-[-20%] rounded-full opacity-70 blur-3xl"
        style={{ background: "radial-gradient(circle, oklch(0.72 0.22 155 / .55), transparent 65%)" }} />
      {/* rotating rings */}
      <div className="absolute inset-[-8%] rounded-full border border-emerald-300/25 animate-spin-slow" />
      <div className="absolute inset-[-16%] rounded-full border border-dashed border-emerald-200/15" style={{ animation: "spin-slow 60s linear infinite reverse" }} />
      {/* emerald cut cushion */}
      <div
        className="relative h-full w-full"
        style={{
          clipPath: "polygon(20% 0, 80% 0, 100% 20%, 100% 80%, 80% 100%, 20% 100%, 0 80%, 0 20%)",
          background: "linear-gradient(135deg, oklch(0.82 0.2 155) 0%, oklch(0.55 0.2 158) 45%, oklch(0.35 0.14 160) 100%)",
          boxShadow: "0 30px 80px -20px oklch(0.5 0.2 155 / .6), inset -12px -14px 40px oklch(0 0 0 / .55), inset 10px 10px 30px oklch(1 0 0 / .35)",
        }}
      >
        {/* facet grid */}
        <div className="pointer-events-none absolute inset-0" style={{
          background:
            "repeating-linear-gradient(45deg, oklch(1 0 0 / .06) 0 2px, transparent 2px 22px), repeating-linear-gradient(-45deg, oklch(0 0 0 / .12) 0 2px, transparent 2px 22px)",
          clipPath: "polygon(20% 0, 80% 0, 100% 20%, 100% 80%, 80% 100%, 20% 100%, 0 80%, 0 20%)",
        }} />
        {/* table top highlight */}
        <div className="pointer-events-none absolute left-[18%] right-[18%] top-[15%] h-[25%] rounded-[30%]" style={{
          background: "radial-gradient(ellipse, oklch(1 0 0 / .55), transparent 70%)",
          filter: "blur(4px)",
        }} />
        {/* sparkle */}
        <div className="absolute right-[22%] top-[22%] h-3 w-3 rotate-45 bg-white/80 blur-[1px]" />
      </div>
    </div>
  );
}

function Hero() {
  return (
    <section className="relative flex min-h-[100svh] items-center pt-24 pb-16">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <img src={mandalaImg} alt="" className="absolute left-1/2 top-1/2 h-[130vmin] w-[130vmin] -translate-x-1/2 -translate-y-1/2 opacity-[0.06] animate-spin-slow" />
        <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse at 70% 20%, oklch(0.4 0.2 155 / .35), transparent 60%)" }} />
      </div>

      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-12 px-5 md:grid-cols-2 md:px-8">
        <div className="order-2 text-center md:order-1 md:text-left">
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-4 inline-flex items-center gap-2 rounded-full border border-emerald-300/30 px-4 py-1.5 text-xs uppercase tracking-[0.3em] text-emerald-200">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-300 animate-pulse-glow" />
            Budh Ratna · पन्ना
          </motion.p>
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15, duration: 0.9 }} className="font-display text-5xl leading-[1.05] sm:text-6xl md:text-7xl">
            The Gem of <span className="italic font-serif text-gold-gradient">Genius</span> — <span className="text-emerald-300">Emerald</span>.
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.9 }} className="mx-auto mt-6 max-w-lg text-lg leading-relaxed text-muted-foreground md:mx-0">
            Sharpen your mind. Command every room. Certified natural Emerald for intelligence, eloquence, business mastery & creative brilliance — matched to your Vedic horoscope.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45 }} className="mt-8 flex flex-wrap items-center justify-center gap-4 md:justify-start">
            <a href="#collection" className="group relative overflow-hidden rounded-full bg-[image:var(--gradient-gold)] px-8 py-4 text-sm font-medium uppercase tracking-widest text-ink shadow-[var(--shadow-gold)] transition hover:scale-[1.03]">
              <span className="relative z-10">Shop Emeralds</span>
            </a>
            <a href="https://wa.me/919664593780" className="rounded-full border border-emerald-300/40 px-8 py-4 text-sm uppercase tracking-widest text-emerald-100 transition hover:bg-emerald-400/10">
              Consult a Jyotish
            </a>
          </motion.div>
          <div className="mt-8 flex flex-wrap justify-center gap-6 text-[11px] uppercase tracking-[0.3em] text-muted-foreground md:justify-start">
            <span>✓ Lab Certified</span>
            <span>✓ Free Shipping</span>
            <span>✓ Colombian · Zambian · Brazilian</span>
          </div>
        </div>

        <div className="order-1 grid place-items-center md:order-2">
          <EmeraldGem size={340} />
        </div>
      </div>
    </section>
  );
}

function Benefits() {
  return (
    <section className="relative py-20 md:py-28">
      <div className="mx-auto max-w-3xl px-5 text-center md:px-8">
        <p className="inline-flex items-center gap-3 text-xs uppercase tracking-[0.4em] text-emerald-200/70">
          <span className="h-px w-8 bg-emerald-300/40" />Astrological & Health Benefits<span className="h-px w-8 bg-emerald-300/40" />
        </p>
        <h2 className="mt-4 font-display text-4xl leading-tight md:text-5xl">
          <span className="text-gold-gradient">Why wear Panna</span>
        </h2>
      </div>
      <div className="mx-auto mt-14 grid max-w-6xl gap-5 px-5 sm:grid-cols-2 md:grid-cols-3 md:px-8">
        {BENEFITS.map((b, i) => (
          <motion.div
            key={b.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ delay: (i % 3) * 0.08 }}
            className="glass group relative overflow-hidden rounded-3xl p-6 text-center transition hover:-translate-y-1"
          >
            <div className="pointer-events-none absolute -right-14 -top-14 h-40 w-40 rounded-full opacity-40 blur-3xl transition group-hover:opacity-80"
              style={{ background: "radial-gradient(circle, oklch(0.72 0.22 155), transparent 70%)" }} />
            <div className="relative mx-auto grid h-14 w-14 place-items-center rounded-full border border-emerald-300/40 text-2xl text-emerald-200">
              {b.icon}
            </div>
            <h3 className="relative mt-4 font-display text-xl text-gold-soft">{b.title}</h3>
            <p className="relative mt-2 text-sm text-muted-foreground">{b.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function ProductGrid() {
  return (
    <section id="collection" className="relative py-20 md:py-28">
      <div className="mx-auto max-w-3xl px-5 text-center md:px-8">
        <p className="inline-flex items-center gap-3 text-xs uppercase tracking-[0.4em] text-gold/70">
          <span className="h-px w-8 bg-gold/40" />Certified Collection<span className="h-px w-8 bg-gold/40" />
        </p>
        <h2 className="mt-4 font-display text-4xl leading-tight md:text-5xl">
          <span className="text-gold-gradient">Emerald · Panna Stones</span>
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
          Each stone lab-certified, energised as per scripture, and hand-selected for colour, clarity & cosmic resonance.
        </p>
      </div>

      <div className="mx-auto mt-14 grid max-w-7xl gap-5 px-5 sm:grid-cols-2 md:px-8 lg:grid-cols-3 xl:grid-cols-4">
        {PRODUCTS.map((p, i) => (
          <ProductCard key={i} product={p} index={i} />
        ))}
      </div>
    </section>
  );
}

function ProductCard({ product, index }: { product: Product; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const rx = useSpring(useMotionValue(0), { stiffness: 150, damping: 15 });
  const ry = useSpring(useMotionValue(0), { stiffness: 150, damping: 15 });

  function handleMove(e: React.MouseEvent) {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    ry.set(px * 12);
    rx.set(-py * 12);
  }
  function reset() { rx.set(0); ry.set(0); }

  const discount = product.original ? Math.round((1 - product.price / product.original) * 100) : 0;

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ delay: (index % 4) * 0.06 }}
      style={{ perspective: 1200 }}
      className="group relative"
    >
      <motion.div
        style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}
        className="glass relative overflow-hidden rounded-3xl p-4"
      >
        <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full opacity-30 blur-3xl transition group-hover:opacity-70"
          style={{ background: "radial-gradient(circle, oklch(0.72 0.22 155), transparent 70%)" }} />

        <div className="relative aspect-square overflow-hidden rounded-2xl border border-emerald-300/20 bg-black/30" style={{ transform: "translateZ(30px)" }}>
          <img
            src={product.image}
            alt={`${product.title} ${product.carats}`}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          {discount > 0 && (
            <span className="absolute left-3 top-3 rounded-full bg-emerald-400/90 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-widest text-ink">
              -{discount}%
            </span>
          )}
          <div className="absolute inset-x-3 bottom-3 flex translate-y-4 gap-2 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
            <button className="flex-1 rounded-full bg-[image:var(--gradient-gold)] px-3 py-2 text-[10px] uppercase tracking-widest text-ink shadow-[var(--shadow-gold)]">
              Add to Cart
            </button>
            <button className="rounded-full border border-gold/50 px-3 py-2 text-[10px] uppercase tracking-widest text-gold-soft backdrop-blur">
              Quick View
            </button>
          </div>
        </div>

        <div className="relative mt-4 flex items-start justify-between gap-3" style={{ transform: "translateZ(20px)" }}>
          <div className="min-w-0">
            <p className="text-[10px] uppercase tracking-[0.3em] text-emerald-200/70">Panna · {product.carats}</p>
            <h3 className="mt-1 truncate font-display text-lg text-gold-soft">{product.title}</h3>
          </div>
          <div className="text-right">
            {product.original && (
              <p className="text-[11px] text-muted-foreground line-through">₹{product.original.toLocaleString()}</p>
            )}
            <p className="font-display text-lg text-gold-gradient">₹{product.price.toLocaleString()}</p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

function ConsultCTA() {
  return (
    <section className="relative py-24 md:py-32">
      <div className="mx-auto max-w-5xl px-5 md:px-8">
        <div className="relative overflow-hidden rounded-[2rem] border border-emerald-300/25 p-8 md:p-14 text-center"
          style={{ background: "radial-gradient(ellipse at top, oklch(0.32 0.14 155) 0%, oklch(0.1 0.03 300) 70%)" }}>
          <img src={mandalaImg} alt="" className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 opacity-20 animate-spin-slow" />
          <p className="text-xs uppercase tracking-[0.4em] text-emerald-200/70">Personal Consultation</p>
          <h2 className="mx-auto mt-4 max-w-2xl font-display text-4xl leading-tight md:text-5xl">
            <span className="text-gold-gradient">Find your perfect Panna</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
            Share your birth chart with our Jyotish consultants and receive a horoscope-matched, energised Emerald hand-selected for you.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <a href="tel:919664593780" className="rounded-full bg-[image:var(--gradient-gold)] px-8 py-4 text-sm font-medium uppercase tracking-widest text-ink shadow-[var(--shadow-gold)]">☎ Call Now</a>
            <a href="https://wa.me/919664593780" className="rounded-full border border-emerald-300/40 px-8 py-4 text-sm uppercase tracking-widest text-emerald-100 hover:bg-emerald-400/10 transition">WhatsApp</a>
          </div>
          <div className="mt-10 grid grid-cols-2 gap-6 text-center md:grid-cols-4">
            {[
              { v: "10,000+", l: "Happy Customers" },
              { v: "9+", l: "Sacred Navratna Gems" },
              { v: "100%", l: "Lab Certified" },
              { v: "14+", l: "Years of Trust" },
            ].map((s) => (
              <div key={s.l}>
                <p className="font-display text-3xl text-gold-gradient">{s.v}</p>
                <p className="mt-1 text-[10px] uppercase tracking-[0.3em] text-muted-foreground">{s.l}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="relative border-t border-gold/15 py-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-4 px-5 text-center md:flex-row md:justify-between md:text-left md:px-8">
        <div className="flex items-center gap-2">
          <span className="grid h-8 w-8 place-items-center rounded-full border border-gold/40 text-gold">॥</span>
          <span className="font-display tracking-widest text-gold-soft">SHREE DEV RATNA</span>
        </div>
        <p className="text-xs text-muted-foreground">© {new Date().getFullYear()} Shree Dev Ratna · Sacred gems, honestly certified.</p>
        <div className="flex gap-4 text-xs uppercase tracking-widest text-muted-foreground">
          <Link to="/" className="hover:text-gold">Home</Link>
          <a href="https://wa.me/919664593780" className="hover:text-gold">Consult</a>
        </div>
      </div>
    </footer>
  );
}
