import { createFileRoute, Link } from "@tanstack/react-router";
import { motion, useScroll, useTransform, useSpring, useMotionValue } from "motion/react";
import { useEffect, useRef, useState } from "react";
import heroImg from "@/assets/hero-navratna-v2.jpg";
import mandalaImg from "@/assets/mandala.png";
import brandLogo from "@/assets/sdr-logo.webp";
import { useCart } from "@/lib/cart";
import { ThemeToggle } from "@/components/theme-toggle";
import { LanguageSwitcher } from "@/components/language-switcher";
import { RudrakshaSection } from "@/components/rudraksha-section";
import { YouTubeSection } from "@/components/youtube-section";
import { ReelsSection } from "@/components/reels-section";
import { getCategory } from "@/lib/catalog";
import { useIsMobile } from "@/hooks/use-mobile";

import { PlanetGlyph } from "@/components/planet-glyph";
import { getPlaceholder } from "@/lib/placeholders";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Shree Dev Ratna — Certified Navratna Gemstones & Rudraksha" },
      {
        name: "description",
        content:
          "Lab-certified, energised Navratna gemstones and Rudraksha matched to your Vedic horoscope. Free astrological guidance from Surat, India.",
      },
      {
        property: "og:title",
        content: "Shree Dev Ratna — Certified Navratna Gemstones & Rudraksha",
      },
      {
        property: "og:description",
        content:
          "Lab-certified, energised Navratna gemstones and Rudraksha matched to your Vedic horoscope. Free astrological guidance from Surat, India.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Home,
});

type Gem = {
  name: string;
  hindi: string;
  translit: string;
  tagline: string;
  planet: string;
  color: string;
  glow: string;
  slug: string;
  image: string;
};

const gemImg = (slug: string) => {
  const productImg = getCategory(slug)?.products?.find((p) => p.image)?.image;
  return productImg || getPlaceholder(slug);
};

const GEMS: Gem[] = [
  {
    name: "Ruby",
    hindi: "माणिक",
    translit: "Manik",
    tagline: "The King of Gems — authority, vitality & leadership.",
    planet: "Sun · Surya",
    color: "oklch(0.6 0.24 25)",
    glow: "oklch(0.72 0.28 22)",
    slug: "ruby-manik-stone",
    image: gemImg("ruby-manik-stone"),
  },
  {
    name: "Pearl",
    hindi: "मोती",
    translit: "Moti",
    tagline: "The Ocean's Teardrop — calm, intuition & emotional harmony.",
    planet: "Moon · Chandra",
    color: "oklch(0.94 0.02 90)",
    glow: "oklch(0.98 0.02 90)",
    slug: "pearl-moti-stone",
    image: gemImg("pearl-moti-stone"),
  },
  {
    name: "Red Coral",
    hindi: "मूंगा",
    translit: "Moonga",
    tagline: "Fire from the Sea — courage, strength & Mangal relief.",
    planet: "Mars · Mangal",
    color: "oklch(0.62 0.22 30)",
    glow: "oklch(0.72 0.24 30)",
    slug: "red-coral-moonga-stone",
    image: gemImg("red-coral-moonga-stone"),
  },
  {
    name: "Emerald",
    hindi: "पन्ना",
    translit: "Panna",
    tagline: "The Gem of Genius — intellect, speech & commerce mastery.",
    planet: "Mercury · Budh",
    color: "oklch(0.55 0.18 155)",
    glow: "oklch(0.72 0.22 155)",
    slug: "emerald-panna-stone",
    image: gemImg("emerald-panna-stone"),
  },
  {
    name: "Yellow Sapphire",
    hindi: "पुखराज",
    translit: "Pukhraj",
    tagline: "The Guru's Gift — wisdom, wealth, marriage & grace.",
    planet: "Jupiter · Guru",
    color: "oklch(0.82 0.18 90)",
    glow: "oklch(0.88 0.2 88)",
    slug: "yellow-sapphire-pukhraj-stone",
    image: gemImg("yellow-sapphire-pukhraj-stone"),
  },
  {
    name: "Diamond",
    hindi: "हीरा",
    translit: "Heera",
    tagline: "The Eternal Stone — love, luxury & artistic brilliance.",
    planet: "Venus · Shukra",
    color: "oklch(0.94 0.02 260)",
    glow: "oklch(0.98 0.04 240)",
    slug: "diamond-heera-stone",
    image: gemImg("diamond-heera-stone"),
  },
  {
    name: "Blue Sapphire",
    hindi: "नीलम",
    translit: "Neelam",
    tagline: "The Most Powerful Navratna — discipline & karmic justice.",
    planet: "Saturn · Shani",
    color: "oklch(0.35 0.18 265)",
    glow: "oklch(0.55 0.25 265)",
    slug: "blue-sapphire-neelam-stone",
    image: gemImg("blue-sapphire-neelam-stone"),
  },
  {
    name: "Hessonite",
    hindi: "गोमेद",
    translit: "Gomed",
    tagline: "Taming the Shadow — career, fame, foreign fortune.",
    planet: "Rahu · North Node",
    color: "oklch(0.55 0.16 55)",
    glow: "oklch(0.7 0.2 55)",
    slug: "hessonite-gomed-stone",
    image: gemImg("hessonite-gomed-stone"),
  },
  {
    name: "Cat's Eye",
    hindi: "लहसुनिया",
    translit: "Lahsuniya",
    tagline: "The Mystical Eye — protection, sudden wealth, mokṣa.",
    planet: "Ketu · South Node",
    color: "oklch(0.52 0.09 110)",
    glow: "oklch(0.7 0.14 110)",
    slug: "cats-eye-lahsuniya-stone",
    image: gemImg("cats-eye-lahsuniya-stone"),
  },
];

function Home() {
  return (
    <div className="min-h-screen overflow-x-hidden text-foreground">
      <Nav />
      <Hero />
      <NavratnaOrbit />
      <GemGrid />
      <RudrakshaSection />
      <Difference />
      <PlanetCorrespondence />
      <ReelsSection />
      <YouTubeSection />
      <Stats />
      <CTA />
      <Footer />
    </div>
  );
}

function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { count } = useCart();
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", on);
    return () => window.removeEventListener("scroll", on);
  }, []);
  const links = [
    { href: "#collection", label: "Navratna" },
    { href: "#planets", label: "Planets" },
    { href: "#difference", label: "Why Us" },
  ];
  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${scrolled ? "backdrop-blur-xl bg-background/70 border-b border-gold/15" : ""}`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-5 py-3 md:px-8">
        <a
          href="#"
          className="flex min-w-0 items-center gap-2 font-display text-lg tracking-widest"
        >
          <img src={brandLogo} alt="Shree Dev Ratna" className="h-8 w-auto md:h-10" />
          <span className="text-gold-gradient hidden truncate font-semibold sm:inline">
            SHREE DEV RATNA
          </span>
        </a>
        <nav className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="group relative text-sm uppercase tracking-widest text-muted-foreground transition-colors hover:text-gold"
            >
              {l.label}
              <span className="absolute -bottom-1 left-0 h-px w-0 bg-gradient-to-r from-gold to-transparent transition-all duration-500 group-hover:w-full" />
            </a>
          ))}
          <Link
            to="/shop"
            className="text-sm uppercase tracking-widest text-muted-foreground transition-colors hover:text-gold"
          >
            Shop
          </Link>
        </nav>
        <div className="flex items-center gap-2">
          <LanguageSwitcher />
          <ThemeToggle />
          <Link
            to="/cart"
            aria-label="Cart"
            className="relative grid h-10 w-10 place-items-center rounded-full border border-gold/40 text-gold transition hover:bg-gold/10"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
            >
              <path d="M3 4h2l2.4 12.5a2 2 0 0 0 2 1.5h8.5a2 2 0 0 0 2-1.6L21 8H6" />
              <circle cx="10" cy="21" r="1.4" />
              <circle cx="17" cy="21" r="1.4" />
            </svg>
            {count > 0 && (
              <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-gold px-1 text-[10px] font-bold text-ink">
                {count}
              </span>
            )}
          </Link>
          <a
            href="https://wa.me/919664593780"
            className="hidden rounded-full border border-gold/50 px-4 py-2 text-xs uppercase tracking-widest text-gold transition hover:bg-gold hover:text-ink md:inline-block"
          >
            Chat
          </a>
          <button aria-label="menu" onClick={() => setOpen((v) => !v)} className="md:hidden">
            <div className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-full border border-gold/40 text-gold">
              <span
                className={`h-px w-4 bg-gold transition-transform ${open ? "translate-y-[3px] rotate-45" : ""}`}
              />
              <span
                className={`h-px w-4 bg-gold transition-transform ${open ? "-translate-y-[3px] -rotate-45" : ""}`}
              />
            </div>
          </button>
        </div>
      </div>
      {open && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mx-4 mb-4 rounded-2xl border border-gold/20 bg-ink/95 p-6 backdrop-blur md:hidden"
        >
          <div className="flex flex-col gap-4">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="text-lg font-display text-gold-soft"
              >
                {l.label}
              </a>
            ))}
            <Link
              to="/shop"
              onClick={() => setOpen(false)}
              className="text-lg font-display text-gold-soft"
            >
              Shop All Gems
            </Link>
            <Link
              to="/cart"
              onClick={() => setOpen(false)}
              className="text-lg font-display text-gold-soft"
            >
              Cart {count > 0 && <span className="text-sm text-gold">({count})</span>}
            </Link>
            <a
              href="https://wa.me/919664593780"
              className="mt-2 rounded-full bg-gold px-5 py-3 text-center text-sm uppercase tracking-widest text-ink"
            >
              Chat on WhatsApp
            </a>
          </div>
        </motion.div>
      )}
    </header>
  );
}

function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const isMobile = useIsMobile();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  // Lighter parallax on mobile — big transforms on huge images make phones stutter.
  const y = useTransform(scrollYProgress, [0, 1], [0, isMobile ? 110 : 200]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, isMobile ? 1.08 : 1.15]);
  const rotate = useTransform(scrollYProgress, [0, 1], [0, isMobile ? 25 : 45]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section
      ref={ref}
      className="relative flex min-h-[100svh] items-center justify-center pt-24 pb-16"
    >
      {/* cosmic bg */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <motion.img
          src={mandalaImg}
          alt=""
          style={{ rotate, willChange: "transform" }}
          className="absolute left-1/2 top-1/2 h-[110vmin] w-[110vmin] -translate-x-1/2 -translate-y-1/2 animate-spin-slow opacity-[0.08] md:h-[140vmin] md:w-[140vmin]"
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,oklch(0.4_0.15_320/.35),transparent_60%)]" />
        <Sparkles count={isMobile ? 16 : 40} />
      </div>

      <motion.div
        style={{ opacity }}
        className="relative z-10 mx-auto grid max-w-7xl items-center gap-10 px-5 md:grid-cols-2 md:gap-12 md:px-8"
      >
        <div className="order-2 text-center md:order-1 md:text-left">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mb-4 inline-flex items-center gap-2 rounded-full border border-gold/30 px-4 py-1.5 text-xs uppercase tracking-[0.3em] text-gold"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-gold animate-pulse-glow text-gold" />
            Vedic Astrology · Since 2011
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.9 }}
            className="font-display text-5xl leading-[1.05] sm:text-6xl md:text-7xl"
          >
            The right <span className="text-gold-gradient italic font-serif">gemstone</span> will
            change your <span className="text-gold-gradient">luck</span>.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55, duration: 0.9 }}
            className="mx-auto mt-6 max-w-lg text-lg leading-relaxed text-muted-foreground md:mx-0"
          >
            Selected as per Vedic astrology, energised as per scriptures, and lab-certified — each
            gemstone is matched to your horoscope. Trusted by{" "}
            <span className="text-gold-soft">10,000+</span> seekers.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.75 }}
            className="mt-8 flex flex-wrap items-center justify-center gap-4 md:justify-start"
          >
            <a
              href="#collection"
              className="group relative overflow-hidden rounded-full bg-[image:var(--gradient-gold)] px-8 py-4 text-sm font-medium uppercase tracking-widest text-ink shadow-[var(--shadow-gold)] transition hover:scale-[1.03]"
            >
              <span className="relative z-10">Explore Navratna</span>
              <span className="pointer-events-none absolute inset-y-0 -left-1/3 w-1/3 animate-sweep bg-gradient-to-r from-transparent via-white/45 to-transparent" />
            </a>
            <a
              href="https://wa.me/919664593780"
              className="rounded-full border border-gold/40 px-8 py-4 text-sm uppercase tracking-widest text-gold-soft transition hover:border-gold hover:bg-gold/10"
            >
              Consult Now
            </a>
          </motion.div>
        </div>

        <motion.div style={{ y, scale }} className="order-1 md:order-2">
          <div className="relative mx-auto aspect-square w-full max-w-[560px]">
            <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle,oklch(0.82_0.15_82/.35),transparent_60%)] blur-2xl" />
            <motion.img
              src={heroImg}
              alt="Shree Dev Ratna Navratna gemstones"
              width={1600}
              height={1600}
              animate={{ y: [0, isMobile ? -10 : -18, 0] }}
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
              style={{ willChange: "transform" }}
              className="relative z-10 h-full w-full rounded-full object-cover shadow-[var(--shadow-deep)] ring-1 ring-gold/20"
            />
            {/* Orbit rings — continuous spin on all sizes (transform-only, GPU cheap) */}
            <div className="absolute inset-[-8%] animate-spin-slow rounded-full border border-gold/20" />
            <div
              className="absolute inset-[-16%] rounded-full border border-dashed border-gold/10"
              style={{ animation: "spin-slow 60s linear infinite reverse" }}
            />
          </div>
        </motion.div>
      </motion.div>

      <div className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 text-xs uppercase tracking-[0.4em] text-gold/60">
        <span className="inline-block animate-bounce">↓ scroll</span>
      </div>
    </section>
  );
}

function Sparkles({ count = 40 }: { count?: number }) {
  const dots = Array.from({ length: count });
  return (
    <div className="absolute inset-0">
      {dots.map((_, i) => {
        const s = (i * 97) % 100;
        const t = (i * 53) % 100;
        const d = 3 + ((i * 7) % 6);
        return (
          <span
            key={i}
            className="absolute h-[3px] w-[3px] rounded-full bg-gold-soft"
            style={{
              left: `${s}%`,
              top: `${t}%`,
              opacity: 0.35 + (i % 4) * 0.15,
              animation: `float-y ${d}s ease-in-out ${(i % 5) * 0.4}s infinite`,
              filter: "drop-shadow(0 0 6px oklch(0.82 0.15 82 / 0.8))",
            }}
          />
        );
      })}
    </div>
  );
}

function NavratnaOrbit() {
  return (
    <section id="collection" className="relative py-24 md:py-36">
      <SectionHeader
        eyebrow="The Sacred Nine"
        title="The Navratna Collection"
        subtitle="Nine celestial gemstones — each a conduit between a planet's cosmic energy and your earthly destiny."
      />
      <div className="relative mx-auto mt-16 grid aspect-square w-[92vw] max-w-[560px] place-items-center md:hidden">
        <OrbitVisual />
      </div>
      <div className="relative mx-auto mt-16 hidden aspect-square w-full max-w-[720px] place-items-center md:grid">
        <OrbitVisual large />
      </div>
    </section>
  );
}

function OrbitVisual({ large = false }: { large?: boolean }) {
  const radius = large ? 280 : 40; // percent of half
  return (
    <div className="relative h-full w-full">
      <div className="absolute inset-[10%] rounded-full border border-gold/15 animate-spin-slow" />
      <div className="absolute inset-[22%] rounded-full border border-dashed border-gold/10" />
      <img
        src={mandalaImg}
        alt=""
        width={512}
        height={512}
        loading="lazy"
        className="absolute left-1/2 top-1/2 h-[70%] w-[70%] -translate-x-1/2 -translate-y-1/2 opacity-20 animate-spin-slow"
      />
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
        <p className="font-devanagari text-3xl text-gold-soft md:text-5xl">नवरत्न</p>
        <p className="mt-1 text-[10px] uppercase tracking-[0.4em] text-gold/70">
          nine gems · one destiny
        </p>
      </div>
      {GEMS.map((g, i) => {
        const angle = (i / GEMS.length) * 2 * Math.PI - Math.PI / 2;
        const x = Math.cos(angle) * (large ? 44 : 42);
        const y = Math.sin(angle) * (large ? 44 : 42);
        const inner = (
          <>
            <Gem3D color={g.color} glow={g.glow} size={large ? 80 : 58} image={g.image} />
            <span className="pointer-events-none absolute top-full mt-2 whitespace-nowrap rounded-full border border-gold/30 bg-ink/80 px-2 py-1 text-[10px] uppercase tracking-widest text-gold opacity-0 backdrop-blur transition group-hover:opacity-100">
              {g.name}
            </span>
          </>
        );
        const posStyle = { left: `${50 + x}%`, top: `${50 + y}%` };
        return (
          <div key={g.name} className="absolute -translate-x-1/2 -translate-y-1/2" style={posStyle}>
            <motion.div
              initial={{ opacity: 0, scale: 0.4 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, type: "spring" }}
              whileHover={{ scale: 1.2 }}
              className="group grid place-items-center"
            >
              <Link
                to="/category/$slug"
                params={{ slug: g.slug }}
                className="grid place-items-center"
              >
                {inner}
              </Link>
            </motion.div>
          </div>
        );
      })}
    </div>
  );
}

function Gem3D({
  color,
  glow,
  size = 60,
  image,
}: {
  color: string;
  glow: string;
  size?: number;
  image?: string;
}) {
  if (image) {
    return (
      <div
        className="relative rounded-full animate-float overflow-hidden"
        style={{
          width: size,
          height: size,
          boxShadow: `0 0 ${size * 0.6}px ${glow}, inset 0 0 0 2px oklch(0.82 0.15 82 / .6)`,
        }}
      >
        <div
          className="absolute inset-0"
          style={{ background: `radial-gradient(circle at 50% 50%, ${glow}55, transparent 70%)` }}
        />
        <img
          src={image}
          alt=""
          loading="lazy"
          className="relative h-full w-full rounded-full object-cover"
        />
        <div
          className="pointer-events-none absolute rounded-full"
          style={{
            left: "16%",
            top: "10%",
            width: "35%",
            height: "26%",
            background: "radial-gradient(ellipse, oklch(1 0 0 / .55), transparent 70%)",
            filter: "blur(3px)",
          }}
        />
      </div>
    );
  }
  return (
    <div
      className="relative rounded-full animate-float"
      style={{
        width: size,
        height: size,
        background: `radial-gradient(circle at 30% 25%, oklch(1 0 0 / .9), ${color} 40%, ${color} 60%, oklch(0.15 0.03 300) 100%)`,
        boxShadow: `0 0 30px ${glow}, inset -6px -8px 20px oklch(0 0 0 / .55), inset 4px 4px 12px oklch(1 0 0 / .35)`,
      }}
    />
  );
}

function GemGrid() {
  return (
    <section className="relative py-20 md:py-28">
      <div className="mx-auto grid max-w-7xl gap-5 px-5 sm:grid-cols-2 md:px-8 lg:grid-cols-3">
        {GEMS.map((g, i) => (
          <GemCard key={g.name} gem={g} index={i} />
        ))}
      </div>
    </section>
  );
}

function GemCard({ gem, index }: { gem: Gem; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const rx = useSpring(useMotionValue(0), { stiffness: 150, damping: 15 });
  const ry = useSpring(useMotionValue(0), { stiffness: 150, damping: 15 });
  const cat = getCategory(gem.slug);
  const prices = (cat?.products ?? []).map((p) => p.price ?? 0).filter((n) => n > 0);
  const priceMin = prices.length ? Math.min(...prices) : 0;

  function handleMove(e: React.MouseEvent) {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    ry.set(px * 12);
    rx.set(-py * 12);
  }
  function reset() {
    rx.set(0);
    ry.set(0);
  }

  return (
    <motion.div
      id={`gem-${index}`}
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ delay: (index % 3) * 0.1 }}
      style={{ perspective: 1200 }}
      className="group relative"
    >
      <Link to="/category/$slug" params={{ slug: gem.slug }} className="block h-full">
        <motion.div
          style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}
          className="glass relative flex h-full flex-col overflow-hidden rounded-3xl p-7"
        >
          <div
            className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 animate-drift rounded-full opacity-40 blur-3xl transition group-hover:opacity-70"
            style={{ background: `radial-gradient(circle, ${gem.glow}, transparent 70%)` }}
          />
          <div
            className="relative flex items-start justify-between"
            style={{ transform: "translateZ(40px)" }}
          >
            <div className="min-w-0">
              <p className="text-[10px] uppercase tracking-[0.35em] text-gold/70">{gem.planet}</p>
              <h3 className="mt-2 font-display text-3xl text-gold-soft">{gem.name}</h3>
              <p className="mt-1 font-devanagari text-xl text-foreground/90">
                {gem.hindi} <span className="text-sm text-muted-foreground">· {gem.translit}</span>
              </p>
            </div>
            <Gem3D color={gem.color} glow={gem.glow} size={72} image={gem.image} />
          </div>

          <p
            className="relative mt-5 text-sm leading-relaxed text-muted-foreground"
            style={{ transform: "translateZ(20px)" }}
          >
            {gem.tagline}
          </p>

          <div
            className="relative mt-6 flex items-center justify-between border-t border-gold/10 pt-4"
            style={{ transform: "translateZ(30px)" }}
          >
            <div className="min-w-0">
              <p className="text-[9px] uppercase tracking-[0.3em] text-gold/60">From</p>
              <p className="font-display text-lg text-gold-soft">
                {priceMin ? `₹${priceMin.toLocaleString("en-IN")}` : "On request"}
              </p>
            </div>
            <span className="text-xs uppercase tracking-[0.3em] text-gold transition-all group-hover:tracking-[0.4em]">
              Explore →
            </span>
          </div>
        </motion.div>
      </Link>
    </motion.div>
  );
}

function SectionHeader({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="mx-auto max-w-3xl px-5 text-center md:px-8">
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="inline-flex items-center gap-3 text-xs uppercase tracking-[0.4em] text-gold/70"
      >
        <span className="h-px w-8 bg-gold/40" />
        {eyebrow}
        <span className="h-px w-8 bg-gold/40" />
      </motion.p>
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1 }}
        className="mt-4 font-display text-4xl leading-tight md:text-6xl"
      >
        <span className="text-gold-gradient">{title}</span>
      </motion.h2>
      {subtitle && (
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="mx-auto mt-5 max-w-xl text-base text-muted-foreground md:text-lg"
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
}

function Difference() {
  const items = [
    {
      title: "Lab Certified",
      desc: "Every gemstone certified by GIA, GRS, IGI, or Gübelin. Complete treatment disclosure. No exceptions.",
      icon: "◈",
    },
    {
      title: "Expert Astrology",
      desc: "Our Jyotish consultants analyse your birth chart before recommending any gemstone. Science meets tradition.",
      icon: "☉",
    },
    {
      title: "Finest Origins",
      desc: "Kashmir Blue Sapphires. Colombian Emeralds. Burmese Rubies. Ceylon Yellow Sapphires. Only the best.",
      icon: "❖",
    },
  ];
  return (
    <section id="difference" className="relative py-24 md:py-36">
      <SectionHeader eyebrow="Why Choose Us" title="The Shreedevratna Difference" />
      <div className="mx-auto mt-16 grid max-w-6xl gap-6 px-5 md:grid-cols-3 md:px-8">
        {items.map((it, i) => (
          <motion.div
            key={it.title}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.15 }}
            className="glass group relative overflow-hidden rounded-3xl p-8 text-center transition hover:-translate-y-2"
          >
            <div
              className="mx-auto grid h-16 w-16 place-items-center rounded-full border border-gold/40 text-3xl text-gold transition group-hover:rotate-180 group-hover:bg-gold/10"
              style={{ transitionDuration: "800ms" }}
            >
              {it.icon}
            </div>
            <h3 className="mt-5 font-display text-2xl text-gold-soft">{it.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{it.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function PlanetCorrespondence() {
  return (
    <section id="planets" className="relative py-24 md:py-36">
      <SectionHeader
        eyebrow="Cosmic Correspondence"
        title="Every Planet Has Its Gem"
        subtitle="A living map between the graha, its presiding deva, and the ratna they command."
      />
      <div className="mx-auto mt-16 max-w-6xl px-5 md:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-gold/20 bg-surface/50 p-4 md:p-8 backdrop-blur">
          <div className="pointer-events-none absolute -top-40 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-gold/10 blur-3xl" />
          <div className="relative grid gap-3 md:grid-cols-2">
            {GEMS.map((g, i) => {
              const body = (
                <>
                  <div className="relative shrink-0">
                    <div className="grid h-14 w-14 place-items-center rounded-full border border-gold/30 bg-ink/60 backdrop-blur">
                      <PlanetGlyph planet={g.planet} size={40} />
                    </div>
                  </div>
                  <Gem3D color={g.color} glow={g.glow} size={52} image={g.image} />
                  <div className="min-w-0 flex-1">
                    <p className="text-[10px] uppercase tracking-[0.3em] text-gold/70">
                      {g.planet}
                    </p>
                    <p className="truncate font-display text-lg text-gold-soft">
                      {g.name} · <span className="font-devanagari">{g.hindi}</span>
                    </p>
                    <p className="mt-0.5 truncate text-[11px] text-muted-foreground">{g.tagline}</p>
                  </div>
                  <span className="hidden shrink-0 text-gold/40 transition group-hover:translate-x-1 group-hover:text-gold md:block">
                    →
                  </span>
                </>
              );
              return (
                <motion.div
                  key={g.name}
                  initial={{ opacity: 0, x: i % 2 ? 30 : -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: (i % 4) * 0.08 }}
                  whileHover={{ y: -2 }}
                  className="group flex items-center gap-4 rounded-2xl border border-transparent p-4 transition hover:border-gold/30 hover:bg-gold/5"
                >
                  <Link
                    to="/category/$slug"
                    params={{ slug: g.slug }}
                    className="flex items-center gap-4 flex-1 min-w-0"
                  >
                    {body}
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

function Stats() {
  const stats = [
    { value: 10000, suffix: "+", label: "Happy Seekers" },
    { value: 9, suffix: "", label: "Sacred Navratna Gems" },
    { value: 100, suffix: "%", label: "Lab Certified" },
    { value: 14, suffix: "+", label: "Years of Trust" },
  ];
  return (
    <section className="relative py-20 md:py-28">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-4 px-5 md:grid-cols-4 md:px-8">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="glass rounded-3xl p-6 text-center"
          >
            <Counter to={s.value} suffix={s.suffix} />
            <p className="mt-2 text-xs uppercase tracking-[0.3em] text-muted-foreground">
              {s.label}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const [n, setN] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          const start = performance.now();
          const dur = 1800;
          const step = (t: number) => {
            const p = Math.min(1, (t - start) / dur);
            setN(Math.floor(p * to));
            if (p < 1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
          io.disconnect();
        }
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [to]);
  return (
    <span ref={ref} className="font-display text-4xl md:text-5xl text-gold-gradient">
      {n.toLocaleString()}
      {suffix}
    </span>
  );
}

function CTA() {
  return (
    <section id="contact" className="relative py-24 md:py-36">
      <div className="mx-auto max-w-5xl px-5 md:px-8">
        <div
          className="relative overflow-hidden rounded-[2rem] border border-gold/25 p-8 md:p-16 text-center"
          style={{
            background:
              "radial-gradient(ellipse at top, oklch(0.28 0.08 320) 0%, oklch(0.1 0.03 310) 70%)",
          }}
        >
          <img
            src={mandalaImg}
            alt=""
            width={600}
            height={600}
            loading="lazy"
            className="pointer-events-none absolute -right-20 -top-20 h-80 w-80 opacity-20 animate-spin-slow"
          />
          <img
            src={mandalaImg}
            alt=""
            width={600}
            height={600}
            loading="lazy"
            className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 opacity-10"
            style={{ animation: "spin-slow 80s linear infinite reverse" }}
          />
          <p className="text-xs uppercase tracking-[0.4em] text-gold/70">Personal Consultation</p>
          <h2 className="mx-auto mt-4 max-w-2xl font-display text-4xl leading-tight md:text-6xl">
            <span className="text-gold-gradient">Find your perfect gemstone</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
            Share your birth chart with our Jyotish consultants. Receive a horoscope-matched,
            certified Navratna — hand-picked for your path.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <a
              href="tel:919664593780"
              className="rounded-full bg-[image:var(--gradient-gold)] px-8 py-4 text-sm font-medium uppercase tracking-widest text-ink shadow-[var(--shadow-gold)] transition hover:scale-[1.03]"
            >
              ☎ Call Now
            </a>
            <a
              href="https://wa.me/919664593780"
              className="rounded-full border border-gold/40 px-8 py-4 text-sm uppercase tracking-widest text-gold-soft transition hover:bg-gold/10"
            >
              WhatsApp
            </a>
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
          <span className="grid h-8 w-8 place-items-center rounded-full border border-gold/40 text-gold">
            ॥
          </span>
          <span className="font-display tracking-widest text-gold-soft">SHREE DEV RATNA</span>
        </div>
        <p className="text-xs text-muted-foreground">
          © {new Date().getFullYear()} Shree Dev Ratna · Sacred gems, honestly certified.
        </p>
        <div className="flex gap-4 text-xs uppercase tracking-widest text-muted-foreground">
          <a href="#collection" className="hover:text-gold">
            Collection
          </a>
          <a href="#contact" className="hover:text-gold">
            Consult
          </a>
        </div>
      </div>
    </footer>
  );
}
