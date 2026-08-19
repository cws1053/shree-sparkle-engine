import { createFileRoute } from "@tanstack/react-router";
import { SiteNav, SiteFooter } from "@/components/site-nav";
import { siteInfo } from "@/lib/site-info";

export const Route = createFileRoute("/refund-returns")({
  head: () => ({
    meta: [
      { title: "Refund & Returns Policy — Shree Dev Ratna" },
      {
        name: "description",
        content:
          "7-day return window, refund eligibility, exchange process and shipping terms for certified gemstones.",
      },
      { property: "og:title", content: "Refund & Returns Policy — Shree Dev Ratna" },
      {
        property: "og:description",
        content: "Fair 7-day return & refund policy for lab-certified gemstones.",
      },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: RefundPage,
});

function Section({
  n,
  title,
  children,
}: {
  n: string | number;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="border-t border-gold/10 pt-6">
      <h2 className="font-display text-2xl text-gold-soft">
        <span className="text-gold/60 mr-2">{n}.</span>
        {title}
      </h2>
      <div className="mt-3 space-y-2 text-sm leading-relaxed text-muted-foreground">{children}</div>
    </section>
  );
}

function RefundPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteNav />
      <section className="relative pt-28 pb-16 md:pt-36">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_10%,oklch(0.3_0.15_320/.3),transparent_60%)]" />
        <div className="relative mx-auto max-w-3xl px-4 md:px-8">
          <p className="text-[11px] uppercase tracking-[0.4em] text-gold/70">
            Effective {siteInfo.effectiveDate}
          </p>
          <h1 className="mt-2 font-display text-4xl leading-tight md:text-5xl">
            <span className="text-gold-gradient">Refund & Returns</span>
          </h1>
          <p className="mt-3 text-muted-foreground">
            Every gemstone is carefully selected, lab-certified and energised before dispatch.
            Please read this policy before purchase.
          </p>

          <div className="mt-4 grid gap-3 rounded-2xl border border-gold/20 bg-surface/40 p-5 sm:grid-cols-3">
            <div>
              <p className="text-[10px] uppercase tracking-widest text-gold/70">Return window</p>
              <p className="mt-1 font-display text-xl text-gold-soft">7 days</p>
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-widest text-gold/70">Refund time</p>
              <p className="mt-1 font-display text-xl text-gold-soft">7–10 days</p>
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-widest text-gold/70">Damage report</p>
              <p className="mt-1 font-display text-xl text-gold-soft">48 hrs</p>
            </div>
          </div>

          <div className="mt-10 space-y-8">
            <Section n={1} title="Eligibility for Refund">
              <ul className="list-disc space-y-1 pl-5">
                <li>Gemstone damaged or broken during transit.</li>
                <li>Product significantly different from order (wrong stone / weight).</li>
                <li>Lab certificate does not match the delivered gemstone.</li>
              </ul>
              <p>Requests must be raised within 7 days of delivery.</p>
            </Section>
            <Section n={2} title="Non-Refundable Situations">
              <ul className="list-disc space-y-1 pl-5">
                <li>Change of mind after purchase.</li>
                <li>Gemstone worn, used or altered.</li>
                <li>Damage caused by buyer after delivery.</li>
                <li>Requests after 7 days.</li>
                <li>Custom or special-order gemstones.</li>
                <li>Astrological consultation fees.</li>
                <li>Courier / customs delays beyond our control.</li>
              </ul>
            </Section>
            <Section n={3} title="Conditions for Return">
              <ul className="list-disc space-y-1 pl-5">
                <li>Original, unworn condition with original lab certificate.</li>
                <li>Original packaging (box, pouch, accessories) intact.</li>
                <li>Not resized, altered or set into jewellery.</li>
                <li>Proof of purchase (order number / invoice).</li>
              </ul>
            </Section>
            <Section n={4} title="How to Initiate">
              <ol className="list-decimal space-y-1 pl-5">
                <li>
                  Email{" "}
                  <a
                    className="text-gold-soft hover:text-gold"
                    href={`mailto:${siteInfo.emailSupport}`}
                  >
                    {siteInfo.emailSupport}
                  </a>{" "}
                  — subject <em>“Return Request – [Order #]”</em>.
                </li>
                <li>Attach clear photos/videos of product, packaging and lab certificate.</li>
                <li>Team reviews within 2–3 business days & issues an RMA number.</li>
                <li>Ship securely (trackable + insured) to the address we provide.</li>
                <li>We inspect within 3–5 business days and process refund / exchange.</li>
              </ol>
            </Section>
            <Section n={5} title="Shipping Costs">
              <p>
                If the return is due to our error we bear return shipping. Otherwise the customer
                pays return shipping — we recommend insuring the shipment. We are not liable for
                loss or damage in return transit.
              </p>
            </Section>
            <Section n={6} title="Exchanges">
              <p>
                Exchange for a gemstone of equal or higher value (top-up payable for higher). Must
                be requested within 7 days, in unworn condition with all documentation. Subject to
                availability.
              </p>
            </Section>
            <Section n={7} title="Damaged or Defective Items">
              <p>
                Contact us within 48 hours of delivery with an unboxing video and photos. We arrange
                a replacement or full refund at no extra cost. We strongly recommend recording an
                unboxing video for every order.
              </p>
            </Section>
            <Section n={8} title="Refund Timeline">
              <p>
                Approved refunds are credited to the original payment method within 7–10 business
                days. Shipping charges and any gateway fees may not be refundable.
              </p>
            </Section>
            <Section n={9} title="Certification & Authenticity">
              <p>
                All stones are certified by recognised laboratories (GIA, IGI, GRS, Gübelin). If an
                independent lab contradicts our certification, we issue a full refund on return of
                the unworn stone.
              </p>
            </Section>
            <Section n={10} title="Astrological Disclaimer">
              <p>
                Gemstones are recommended per Vedic astrology. Results are subjective;
                dissatisfaction with astrological outcomes is not a valid ground for return or
                refund.
              </p>
            </Section>
            <Section n={11} title="Contact">
              <p>
                {siteInfo.brand} · Email{" "}
                <a
                  className="text-gold-soft hover:text-gold"
                  href={`mailto:${siteInfo.emailSupport}`}
                >
                  {siteInfo.emailSupport}
                </a>{" "}
                · Phone{" "}
                <a className="text-gold-soft hover:text-gold" href={`tel:${siteInfo.phoneRaw}`}>
                  {siteInfo.phone}
                </a>
                .
              </p>
            </Section>
          </div>
        </div>
      </section>
      <SiteFooter />
    </div>
  );
}
