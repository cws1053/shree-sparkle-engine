import { createFileRoute } from "@tanstack/react-router";
import { SiteNav, SiteFooter } from "@/components/site-nav";
import { siteInfo } from "@/lib/site-info";

export const Route = createFileRoute("/privacy-policy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy — Shree Dev Ratna" },
      {
        name: "description",
        content: "How Shree Dev Ratna collects, uses and safeguards your personal information.",
      },
      { property: "og:title", content: "Privacy Policy — Shree Dev Ratna" },
      { property: "og:description", content: "Data protection, cookies, rights & retention." },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: PrivacyPage,
});

function Section({ n, title, children }: { n: string; title: string; children: React.ReactNode }) {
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

function PrivacyPage() {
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
            <span className="text-gold-gradient">Privacy Policy</span>
          </h1>
          <p className="mt-3 text-muted-foreground">
            Shree Dev Ratna is committed to protecting your personal information and privacy. By
            using our website you agree to this policy.
          </p>

          <div className="mt-10 space-y-8">
            <Section n="1" title="Information We Collect">
              <p>
                <strong className="text-gold-soft">You provide:</strong> full name, email, phone,
                billing & shipping address, payment info (processed via secure gateways — card
                details are never stored), and birth-chart / horoscope details if provided for
                consultation.
              </p>
              <p>
                <strong className="text-gold-soft">Automatically:</strong> IP address, browser,
                pages visited, referral URLs, device & OS, cookies and tracking pixels (including
                Facebook Pixel).
              </p>
            </Section>
            <Section n="2" title="How We Use It">
              <ul className="list-disc space-y-1 pl-5">
                <li>
                  Process & fulfil your orders and send confirmations, invoices, shipping updates.
                </li>
                <li>Provide astrological consultation and gemstone recommendations.</li>
                <li>Respond to customer-service queries.</li>
                <li>Send promotional offers (opt out anytime).</li>
                <li>Improve the website, comply with law, detect fraud.</li>
              </ul>
            </Section>
            <Section n="3" title="Sharing">
              <p>
                We never sell or rent your data. We share only with: payment gateways (Razorpay,
                PayU) for transactions; courier partners for delivery; gemological labs (GIA, IGI,
                GRS, Gübelin) for certification; marketing platforms (Meta) for retargeting; legal
                authorities where required.
              </p>
            </Section>
            <Section n="4" title="Cookies">
              <p>
                Essential, analytics and marketing cookies (incl. Facebook Pixel). Control via
                browser settings; disabling may affect functionality.
              </p>
            </Section>
            <Section n="5" title="Data Security">
              <p>
                Industry-standard SSL encryption, secure servers, restricted internal access. No
                online transmission can be 100% guaranteed.
              </p>
            </Section>
            <Section n="6" title="Retention">
              <p>
                Data is retained as long as needed to fulfil orders, meet legal duties and resolve
                disputes. Order records are typically kept for 7 years.
              </p>
            </Section>
            <Section n="7" title="Your Rights">
              <ul className="list-disc space-y-1 pl-5">
                <li>Access personal data we hold about you.</li>
                <li>Correct inaccurate data.</li>
                <li>Request deletion (subject to legal duties).</li>
                <li>Withdraw marketing consent anytime.</li>
                <li>Lodge a complaint with the relevant authority.</li>
              </ul>
              <p>
                Exercise these by emailing{" "}
                <a
                  className="text-gold-soft hover:text-gold"
                  href={`mailto:${siteInfo.emailSupport}`}
                >
                  {siteInfo.emailSupport}
                </a>
                .
              </p>
            </Section>
            <Section n="8" title="Third-Party Links">
              <p>
                External sites linked from ours are governed by their own privacy policies. Review
                them before sharing information.
              </p>
            </Section>
            <Section n="9" title="Contact">
              <p>
                {siteInfo.brand} · {siteInfo.address.line1}, {siteInfo.address.line2},{" "}
                {siteInfo.address.city} {siteInfo.address.pincode}.<br />
                Email{" "}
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
