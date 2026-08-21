import { motion } from "motion/react";

// Curated shorts / talks from Swami Yogeshwarananda Giri (channel referenced by the brand).
const VIDEOS = [
  { id: "T6Apddkdvi4", title: "Swami Yogeshwarananda on India's Astrological Chart" },
  { id: "bOCDVgZANpE", title: "Predictions for 2025 — Vedic Insights" },
  { id: "9xpalFNb2Yk", title: "A Yoga Master on Astrology's Power" },
];

export function YouTubeSection() {
  return (
    <section id="wisdom" className="relative border-t border-gold/15 py-24">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="mb-2 text-xs uppercase tracking-[0.4em] text-gold">Vedic Wisdom</p>
          <h2 className="font-display text-4xl md:text-5xl text-foreground">
            Talks from our <span className="text-gold-gradient">Acharya</span>
          </h2>
          <p className="mt-4 text-muted-foreground">
            Watch teachings on gemstones, planets, and Vedic living — curated from Swami
            Yogeshwarananda Giri.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {VIDEOS.map((v, i) => (
            <motion.a
              key={v.id}
              href={`https://www.youtube.com/watch?v=${v.id}`}
              target="_blank"
              rel="noreferrer"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              whileHover={{ y: -6 }}
              className="group block overflow-hidden rounded-2xl border border-gold/20 bg-card"
            >
              <div className="relative aspect-video overflow-hidden bg-ink">
                <img
                  src={`https://i.ytimg.com/vi/${v.id}/mqdefault.jpg`}
                  alt={v.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
                <div className="absolute inset-0 grid place-items-center">
                  <span className="grid h-16 w-16 place-items-center rounded-full bg-[image:var(--gradient-gold)] text-ink shadow-2xl transition group-hover:scale-110">
                    ▶
                  </span>
                </div>
              </div>
              <div className="p-4">
                <p className="font-display text-sm text-foreground line-clamp-2">{v.title}</p>
                <p className="mt-1 text-[10px] uppercase tracking-widest text-gold/70">
                  Watch on YouTube
                </p>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
