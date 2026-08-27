import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { categories, type Category } from "@/lib/catalog";
import { useCart } from "@/lib/cart";
import { ThemeToggle } from "@/components/theme-toggle";
import { LanguageSwitcher } from "@/components/language-switcher";
import brandLogo from "@/assets/sdr-logo.webp";

export function SiteNav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [shopOpen, setShopOpen] = useState(false);
  const { count } = useCart();

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on);
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? "backdrop-blur-xl bg-background/70 border-b border-gold/15" : ""
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 md:px-8 md:py-4">
        <Link to="/" className="flex min-w-0 items-center gap-2 font-display tracking-widest">
          <img src={brandLogo} alt="Shree Dev Ratna" className="h-8 w-auto md:h-10" />
          <span className="text-gold-gradient hidden truncate text-sm font-semibold sm:inline md:text-base">
            SHREE DEV RATNA
          </span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          <div
            className="relative"
            onMouseEnter={() => setShopOpen(true)}
            onMouseLeave={() => setShopOpen(false)}
          >
            <Link
              to="/shop"
              className="text-sm uppercase tracking-widest text-muted-foreground transition hover:text-gold"
            >
              Shop ▾
            </Link>
            <AnimatePresence>
              {shopOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  className="absolute left-1/2 top-full mt-3 w-72 -translate-x-1/2 rounded-2xl border border-gold/20 bg-ink/95 p-3 backdrop-blur-xl shadow-[var(--shadow-deep)]"
                >
                  <div className="grid gap-1">
                    {categories.map((c) => (
                      <Link
                        key={c.slug}
                        to="/category/$slug"
                        params={{ slug: c.slug }}
                        className="flex items-center justify-between rounded-lg px-3 py-2 text-sm text-foreground/85 hover:bg-gold/10 hover:text-gold"
                      >
                        <span className="flex items-center gap-3">
                          <span
                            className="h-3 w-3 rounded-full ring-1 ring-white/20"
                            style={{
                              background: `radial-gradient(circle at 30% 25%, #fff, ${c.gemColor})`,
                            }}
                          />
                          {c.name}
                        </span>
                        <span className="text-[10px] uppercase tracking-widest text-muted-foreground">
                          {c.products.length}
                        </span>
                      </Link>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          <Link
            to="/kundli-report"
            className="text-sm uppercase tracking-widest text-gold transition hover:text-gold-soft"
          >
            Kundli Report
          </Link>
          <a
            href="https://wa.me/919664593780"
            className="text-sm uppercase tracking-widest text-muted-foreground transition hover:text-gold"
          >
            Consult
          </a>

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

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="mx-3 mb-3 overflow-hidden rounded-2xl border border-gold/20 bg-ink/95 backdrop-blur-xl md:hidden"
          >
            <div className="flex flex-col p-4">
              <Link
                to="/shop"
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-3 font-display text-lg text-gold-soft hover:bg-gold/10"
              >
                All Gems
              </Link>
              <Link
                to="/kundli-report"
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-3 font-display text-lg text-gold hover:bg-gold/10"
              >
                AI Kundli & Gemstone Report
              </Link>

              <div className="mt-1 border-t border-gold/10 pt-2">
                <p className="px-3 pb-2 text-[10px] uppercase tracking-[0.3em] text-gold/60">
                  Categories & Products
                </p>
                <div className="max-h-[60vh] overflow-y-auto pr-1">
                  {categories.map((c) => (
                    <MobileCategoryAccordion
                      key={c.slug}
                      category={c}
                      onNavigate={() => setOpen(false)}
                    />
                  ))}
                </div>
              </div>
              <a
                href="https://wa.me/919664593780"
                className="mt-3 rounded-full bg-[image:var(--gradient-gold)] px-5 py-3 text-center text-sm uppercase tracking-widest text-ink"
              >
                Chat on WhatsApp
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

export function SiteFooter() {
  const a = {
    line1: "Shop-9, 3rd Floor, Yogi Arced",
    line2: "Opp. Gruham Empayar, Kosad",
    city: "Amroli, Surat 394107",
  };
  return (
    <footer className="relative mt-24 border-t border-gold/15 py-12">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 md:grid-cols-4 md:px-8">
        <div>
          <div className="flex items-center gap-2">
            <span className="grid h-8 w-8 place-items-center rounded-full border border-gold/40 text-gold">
              ॥
            </span>
            <span className="font-display tracking-widest text-gold-soft">SHREE DEV RATNA</span>
          </div>
          <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
            Certified navratna & rudraksha from Surat — matched to your horoscope, energised,
            dispatched worldwide.
          </p>
        </div>

        <div>
          <p className="text-[10px] uppercase tracking-[0.3em] text-gold/70">Visit</p>
          <address className="mt-3 not-italic text-xs leading-relaxed text-muted-foreground">
            {a.line1}
            <br />
            {a.line2}
            <br />
            {a.city}
            <br />
            Gujarat, India
          </address>
        </div>

        <div>
          <p className="text-[10px] uppercase tracking-[0.3em] text-gold/70">Reach us</p>
          <ul className="mt-3 space-y-1.5 text-xs text-muted-foreground">
            <li>
              <a href="tel:919664593780" className="hover:text-gold">
                ☎ +91 96645 93780
              </a>
            </li>
            <li>
              <a
                href="https://wa.me/919664593780"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-gold"
              >
                ✆ WhatsApp
              </a>
            </li>
            <li>
              <a href="mailto:support@shreedevratna.com" className="hover:text-gold">
                ✉ support@shreedevratna.com
              </a>
            </li>
            <li>
              <a
                href="https://instagram.com/shreedevratna"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-gold"
              >
                Instagram
              </a>
            </li>
          </ul>
        </div>

        <div>
          <p className="text-[10px] uppercase tracking-[0.3em] text-gold/70">Company</p>
          <ul className="mt-3 space-y-1.5 text-xs text-muted-foreground">
            <li>
              <Link to="/shop" className="hover:text-gold">
                Shop
              </Link>
            </li>
            <li>
              <Link to="/cart" className="hover:text-gold">
                Cart
              </Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-gold">
                Contact Us
              </Link>
            </li>
            <li>
              <Link to="/refund-returns" className="hover:text-gold">
                Refund & Returns
              </Link>
            </li>
            <li>
              <Link to="/privacy-policy" className="hover:text-gold">
                Privacy Policy
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="mx-auto mt-10 max-w-7xl border-t border-gold/10 px-5 pt-5 text-center text-[11px] text-muted-foreground md:px-8">
        © {new Date().getFullYear()} Shree Dev Ratna · Sacred gems, honestly certified · GIA · IGI ·
        GRS · Gübelin
      </div>
    </footer>
  );
}

function MobileCategoryAccordion({
  category,
  onNavigate,
}: {
  category: Category;
  onNavigate: () => void;
}) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-gold/5 last:border-b-0">
      <div className="flex items-center gap-1">
        <Link
          to="/category/$slug"
          params={{ slug: category.slug }}
          onClick={onNavigate}
          className="flex flex-1 items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-foreground/90 hover:bg-gold/10"
        >
          <span
            className="h-3 w-3 shrink-0 rounded-full ring-1 ring-white/20"
            style={{
              background: `radial-gradient(circle at 30% 25%, #fff, ${category.gemColor})`,
            }}
          />
          <span className="truncate">{category.name.split(" (")[0]}</span>
          <span className="ml-auto text-[10px] text-gold/60">{category.products.length}</span>
        </Link>
        <button
          aria-label={`Toggle ${category.name} products`}
          onClick={() => setOpen((v) => !v)}
          className="grid h-9 w-9 shrink-0 place-items-center rounded-lg text-gold/70 hover:bg-gold/10 hover:text-gold"
        >
          <span className={`transition-transform ${open ? "rotate-180" : ""}`}>▾</span>
        </button>
      </div>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div className="ml-6 mr-2 mb-2 grid gap-0.5 border-l border-gold/15 pl-3">
              {category.products.slice(0, 12).map((p) => (
                <Link
                  key={p.id}
                  to="/product/$id"
                  params={{ id: p.id }}
                  onClick={onNavigate}
                  className="flex items-center gap-2 rounded-md px-2 py-1.5 text-[12px] text-muted-foreground hover:bg-gold/5 hover:text-gold"
                >
                  <img
                    src={p.image}
                    alt=""
                    loading="lazy"
                    className="h-6 w-6 shrink-0 rounded-full object-cover ring-1 ring-gold/20"
                  />
                  <span className="truncate">{p.title}</span>
                </Link>
              ))}
              {category.products.length > 12 && (
                <Link
                  to="/category/$slug"
                  params={{ slug: category.slug }}
                  onClick={onNavigate}
                  className="rounded-md px-2 py-1.5 text-[11px] uppercase tracking-widest text-gold/80 hover:text-gold"
                >
                  View all {category.products.length} →
                </Link>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
