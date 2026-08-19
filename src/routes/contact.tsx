import { createFileRoute } from "@tanstack/react-router";
import { SiteNav, SiteFooter } from "@/components/site-nav";
import { siteInfo, addressLine } from "@/lib/site-info";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Shree Dev Ratna — Surat Gemstone Studio" },
      {
        name: "description",
        content:
          "Visit our Surat studio, call, WhatsApp or email us for certified gemstone & rudraksha guidance.",
      },
      { property: "og:title", content: "Contact Shree Dev Ratna" },
      {
        property: "og:description",
        content: "Reach our Surat studio for Vedic gemstone consultation.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: ContactPage,
});

function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-3xl border border-gold/20 bg-surface/40 p-6 backdrop-blur">
      <p className="text-[11px] uppercase tracking-[0.35em] text-gold/70">{title}</p>
      <div className="mt-3 text-sm leading-relaxed text-muted-foreground">{children}</div>
    </div>
  );
}

function ContactPage() {
  const a = siteInfo.address;
  const mapsQuery = encodeURIComponent(addressLine());
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteNav />
      <section className="relative pt-28 pb-16 md:pt-36">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_10%,oklch(0.3_0.15_320/.3),transparent_60%)]" />
        <div className="relative mx-auto max-w-5xl px-4 md:px-8">
          <p className="text-[11px] uppercase tracking-[0.4em] text-gold/70">Reach the studio</p>
          <h1 className="mt-2 font-display text-4xl leading-tight md:text-6xl">
            <span className="text-gold-gradient">Contact Us</span>
          </h1>
          <p className="mt-3 max-w-2xl text-muted-foreground">
            For gemstone consultation, custom orders, certification queries or a personal jyotish
            sitting — reach us any of these ways.
          </p>

          <div className="mt-10 grid gap-4 md:grid-cols-2">
            <Card title="Studio Address">
              <address className="not-italic text-gold-soft">
                {a.line1}
                <br />
                {a.line2}
                <br />
                {a.city} {a.pincode}
                <br />
                {a.state}, {a.country}
              </address>
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${mapsQuery}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-block rounded-full border border-gold/40 px-5 py-2 text-[11px] uppercase tracking-widest text-gold-soft hover:bg-gold/10"
              >
                Open in Google Maps
              </a>
            </Card>

            <Card title="Call / WhatsApp">
              <p>
                Phone / WhatsApp
                <br />
                <a
                  href={`tel:${siteInfo.phoneRaw}`}
                  className="font-display text-lg text-gold-soft hover:text-gold"
                >
                  {siteInfo.phone}
                </a>
              </p>
              <p className="mt-3">{siteInfo.hours}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                <a
                  href={siteInfo.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-[image:var(--gradient-gold)] px-5 py-2 text-[11px] uppercase tracking-widest text-ink"
                >
                  WhatsApp
                </a>
                <a
                  href={`tel:${siteInfo.phoneRaw}`}
                  className="rounded-full border border-gold/40 px-5 py-2 text-[11px] uppercase tracking-widest text-gold-soft hover:bg-gold/10"
                >
                  Call
                </a>
              </div>
            </Card>

            <Card title="Email">
              <p>
                Support & orders
                <br />
                <a
                  href={`mailto:${siteInfo.emailSupport}`}
                  className="text-gold-soft hover:text-gold"
                >
                  {siteInfo.emailSupport}
                </a>
              </p>
              <p className="mt-3">
                General help
                <br />
                <a href={`mailto:${siteInfo.emailHelp}`} className="text-gold-soft hover:text-gold">
                  {siteInfo.emailHelp}
                </a>
              </p>
            </Card>

            <Card title="Follow">
              <div className="flex flex-wrap gap-3">
                <a
                  href={siteInfo.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-gold/40 px-5 py-2 text-[11px] uppercase tracking-widest text-gold-soft hover:bg-gold/10"
                >
                  Instagram
                </a>
                <a
                  href={siteInfo.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-gold/40 px-5 py-2 text-[11px] uppercase tracking-widest text-gold-soft hover:bg-gold/10"
                >
                  Facebook
                </a>
              </div>
              <p className="mt-4 text-xs">
                Every gemstone we dispatch is lab-certified (GIA · IGI · GRS · Gübelin) and
                energised before delivery.
              </p>
            </Card>
          </div>
        </div>
      </section>
      <SiteFooter />
    </div>
  );
}
