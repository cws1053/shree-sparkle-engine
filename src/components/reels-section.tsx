import { useRef, useState } from "react";
import { motion } from "motion/react";
import reels from "@/data/reels.json";

type Reel = { id: string; src: string };

const REELS = (reels as Reel[]).slice(0, 8);

export function ReelsSection() {
  const [playing, setPlaying] = useState<string | null>(null);
  const refs = useRef<Record<string, HTMLVideoElement | null>>({});

  const toggle = (id: string) => {
    const el = refs.current[id];
    if (!el) return;
    Object.entries(refs.current).forEach(([key, v]) => {
      if (key !== id && v) v.pause();
    });
    if (el.paused) {
      void el.play();
      setPlaying(id);
    } else {
      el.pause();
      setPlaying(null);
    }
  };

  if (REELS.length === 0) return null;

  return (
    <section id="reels" className="relative border-t border-gold/15 py-24">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="mb-2 text-xs uppercase tracking-[0.4em] text-gold">Live from the Studio</p>
          <h2 className="font-display text-4xl text-foreground md:text-5xl">
            Real <span className="text-gold-gradient">Gemstone Reels</span>
          </h2>
          <p className="mt-4 text-muted-foreground">
            Unedited close-ups of certified stones and rudraksha beads from our own collection.
          </p>
        </div>

        <div className="mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 md:grid md:grid-cols-4 md:overflow-visible">
          {REELS.map((r, i) => (
            <motion.div
              key={r.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: (i % 4) * 0.06 }}
              className="group relative min-w-[70%] snap-center overflow-hidden rounded-2xl border border-gold/20 bg-ink sm:min-w-[45%] md:min-w-0"
            >
              <video
                ref={(el) => {
                  refs.current[r.id] = el;
                }}
                src={r.src}
                muted
                loop
                playsInline
                preload="metadata"
                className="aspect-[9/16] h-full w-full object-cover"
                onClick={() => toggle(r.id)}
              />
              <button
                onClick={() => toggle(r.id)}
                aria-label={playing === r.id ? "Pause video" : "Play video"}
                className="absolute inset-0 grid place-items-center bg-gradient-to-t from-ink/60 via-transparent to-transparent transition group-hover:from-ink/40"
              >
                <span
                  className={`grid h-14 w-14 place-items-center rounded-full bg-[image:var(--gradient-gold)] text-ink shadow-2xl transition ${
                    playing === r.id ? "opacity-0 group-hover:opacity-100" : "opacity-100"
                  }`}
                >
                  {playing === r.id ? "❚❚" : "▶"}
                </span>
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
