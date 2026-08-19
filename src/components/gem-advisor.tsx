import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useServerFn } from "@tanstack/react-start";
import { askAdvisor } from "@/lib/gem-advisor.functions";

type Msg = { role: "user" | "assistant"; content: string };
type Profile = {
  name: string;
  gender: string;
  dob: string;
  birth_time: string;
  birth_place: string;
  concern: string;
};
type Step = "intro" | "profile" | "phone" | "chat";

const empty: Profile = {
  name: "",
  gender: "",
  dob: "",
  birth_time: "",
  birth_place: "",
  concern: "",
};

export function GemAdvisor() {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState<Step>("intro");
  const [profile, setProfile] = useState<Profile>(empty);
  const [phone, setPhone] = useState("");
  const [busy, setBusy] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [error, setError] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const ask = useServerFn(askAdvisor);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 99999, behavior: "smooth" });
  }, [messages, step, busy]);

  async function submit(userMessage?: string) {
    setBusy(true);
    setError(null);
    const history: Msg[] = userMessage
      ? [...messages, { role: "user", content: userMessage }]
      : messages;
    if (userMessage) setMessages(history);
    try {
      const res = await ask({
        data: {
          ...profile,
          phone,
          history,
        },
      });
      setMessages([...history, { role: "assistant", content: res.reply }]);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong");
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <button
        aria-label="Open Gemstone Advisor"
        onClick={() => setOpen(true)}
        className="fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[image:var(--gradient-gold)] text-ink shadow-[0_20px_50px_-15px_rgba(0,0,0,.5)] transition hover:scale-105 md:h-16 md:w-16"
      >
        <span className="font-display text-xl">॥</span>
        <span className="absolute -top-1 -right-1 h-3 w-3 animate-ping rounded-full bg-accent" />
        <span className="absolute -top-1 -right-1 h-3 w-3 rounded-full bg-accent" />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-end justify-end bg-black/40 backdrop-blur-sm md:items-end md:p-4"
            onClick={() => setOpen(false)}
          >
            <motion.div
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 40, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="flex h-[92dvh] w-full flex-col overflow-hidden border-t border-gold/30 bg-card text-card-foreground shadow-2xl md:h-[640px] md:max-w-md md:rounded-2xl md:border"
            >
              {/* Header */}
              <div className="flex items-center gap-3 border-b border-gold/20 bg-[image:var(--gradient-gold)] px-4 py-3 text-ink">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-ink/10 font-display text-lg">
                  ॥
                </span>
                <div className="flex-1">
                  <p className="font-display text-sm font-bold tracking-widest">ACHARYA</p>
                  <p className="text-[11px] opacity-80">Your Vedic Gemstone Advisor</p>
                </div>
                <button
                  onClick={() => setOpen(false)}
                  aria-label="Close"
                  className="grid h-8 w-8 place-items-center rounded-full hover:bg-black/10"
                >
                  ✕
                </button>
              </div>

              {/* Body */}
              <div ref={scrollRef} className="flex-1 overflow-y-auto bg-background px-4 py-4">
                {step === "intro" && <IntroScreen onStart={() => setStep("profile")} />}

                {step === "profile" && (
                  <ProfileForm
                    profile={profile}
                    setProfile={setProfile}
                    onNext={() => setStep("phone")}
                  />
                )}

                {step === "phone" && (
                  <PhoneGate
                    phone={phone}
                    setPhone={setPhone}
                    busy={busy}
                    error={error}
                    onSubmit={async () => {
                      if (!/^\+?[0-9 ()-]{7,20}$/.test(phone.trim())) {
                        setError("Please enter a valid phone number.");
                        return;
                      }
                      setStep("chat");
                      await submit();
                    }}
                  />
                )}

                {step === "chat" && <ChatThread messages={messages} busy={busy} error={error} />}
              </div>

              {/* Composer (only in chat step) */}
              {step === "chat" && (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    const v = input.trim();
                    if (!v || busy) return;
                    setInput("");
                    submit(v);
                  }}
                  className="flex items-center gap-2 border-t border-gold/20 bg-surface px-3 py-3"
                >
                  <input
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Ask about a gem, mantra, muhurta…"
                    className="flex-1 rounded-full border border-gold/30 bg-background px-4 py-2 text-sm outline-none focus:border-gold"
                  />
                  <button
                    type="submit"
                    disabled={busy || !input.trim()}
                    className="grid h-10 w-10 place-items-center rounded-full bg-[image:var(--gradient-gold)] text-ink disabled:opacity-50"
                    aria-label="Send"
                  >
                    ➤
                  </button>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function IntroScreen({ onStart }: { onStart: () => void }) {
  return (
    <div className="mx-auto flex max-w-sm flex-col items-center gap-4 py-8 text-center">
      <div className="relative">
        <div className="absolute inset-0 animate-pulse-glow rounded-full text-gold/40" />
        <div className="grid h-24 w-24 place-items-center rounded-full border border-gold/40 bg-[image:var(--gradient-gold)] font-display text-3xl text-ink">
          ॐ
        </div>
      </div>
      <h3 className="font-display text-2xl text-foreground">Namaste 🙏</h3>
      <p className="text-sm text-muted-foreground">
        I'm Acharya — I match you with the perfect{" "}
        <span className="text-gold-gradient font-semibold">Navratna gemstone</span> and Rudraksha
        based on your Vedic birth chart.
      </p>
      <ul className="w-full space-y-2 text-left text-xs text-muted-foreground">
        <li className="flex gap-2">
          <span className="text-gold">◈</span> Share your birth details
        </li>
        <li className="flex gap-2">
          <span className="text-gold">◈</span> Add your phone for a certified quote
        </li>
        <li className="flex gap-2">
          <span className="text-gold">◈</span> Get your personalised recommendation
        </li>
      </ul>
      <button
        onClick={onStart}
        className="mt-2 w-full rounded-full bg-[image:var(--gradient-gold)] px-6 py-3 font-display text-sm tracking-widest text-ink shadow-lg"
      >
        Begin Consultation
      </button>
    </div>
  );
}

function ProfileForm({
  profile,
  setProfile,
  onNext,
}: {
  profile: Profile;
  setProfile: (p: Profile) => void;
  onNext: () => void;
}) {
  return (
    <form
      className="flex flex-col gap-3"
      onSubmit={(e) => {
        e.preventDefault();
        onNext();
      }}
    >
      <h3 className="font-display text-lg text-foreground">Your Birth Details</h3>
      <p className="text-xs text-muted-foreground">
        All fields optional except name — more detail means a sharper reading.
      </p>
      <Field label="Full name">
        <input
          required
          maxLength={80}
          value={profile.name}
          onChange={(e) => setProfile({ ...profile, name: e.target.value })}
          className="input"
          placeholder="Your name"
        />
      </Field>
      <div className="grid grid-cols-2 gap-2">
        <Field label="Gender">
          <select
            value={profile.gender}
            onChange={(e) => setProfile({ ...profile, gender: e.target.value })}
            className="input"
          >
            <option value="">—</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </select>
        </Field>
        <Field label="Date of birth">
          <input
            type="date"
            value={profile.dob}
            onChange={(e) => setProfile({ ...profile, dob: e.target.value })}
            className="input"
          />
        </Field>
      </div>
      <Field label="Time of birth">
        <input
          type="time"
          value={profile.birth_time}
          onChange={(e) => setProfile({ ...profile, birth_time: e.target.value })}
          className="input"
        />
      </Field>
      <Field label="Place of birth">
        <input
          maxLength={100}
          value={profile.birth_place}
          onChange={(e) => setProfile({ ...profile, birth_place: e.target.value })}
          className="input"
          placeholder="City, Country"
        />
      </Field>
      <Field label="Primary concern">
        <textarea
          maxLength={400}
          rows={2}
          value={profile.concern}
          onChange={(e) => setProfile({ ...profile, concern: e.target.value })}
          className="input"
          placeholder="Career, marriage, health, wealth…"
        />
      </Field>
      <button
        type="submit"
        className="mt-1 w-full rounded-full bg-[image:var(--gradient-gold)] py-3 font-display text-sm tracking-widest text-ink"
      >
        Next →
      </button>
      <style>{`.input{width:100%;border-radius:.75rem;border:1px solid color-mix(in oklab, var(--gold) 25%, transparent);background:var(--background);padding:.55rem .75rem;font-size:.875rem;color:var(--foreground);outline:none}.input:focus{border-color:var(--gold)}`}</style>
    </form>
  );
}

function PhoneGate({
  phone,
  setPhone,
  busy,
  error,
  onSubmit,
}: {
  phone: string;
  setPhone: (v: string) => void;
  busy: boolean;
  error: string | null;
  onSubmit: () => void;
}) {
  return (
    <form
      className="mx-auto flex max-w-sm flex-col items-center gap-4 py-4 text-center"
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit();
      }}
    >
      <div className="grid h-16 w-16 place-items-center rounded-full border border-gold/40 bg-surface text-2xl">
        📿
      </div>
      <h3 className="font-display text-xl text-foreground">One last step</h3>
      <p className="text-sm text-muted-foreground">
        Enter your phone number so our Vedic acharya can share your certified gemstone quote &
        muhurta on WhatsApp.
      </p>
      <input
        required
        type="tel"
        inputMode="tel"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
        placeholder="+91 98765 43210"
        className="w-full rounded-full border border-gold/40 bg-background px-5 py-3 text-center text-base outline-none focus:border-gold"
      />
      {error && <p className="text-xs text-accent">{error}</p>}
      <button
        disabled={busy}
        type="submit"
        className="w-full rounded-full bg-[image:var(--gradient-gold)] py-3 font-display text-sm tracking-widest text-ink disabled:opacity-60"
      >
        {busy ? "Consulting the stars…" : "Reveal my Gemstone"}
      </button>
      <p className="text-[10px] text-muted-foreground">
        🔒 We never share your number. Used only for your consultation.
      </p>
    </form>
  );
}

function ChatThread({
  messages,
  busy,
  error,
}: {
  messages: Msg[];
  busy: boolean;
  error: string | null;
}) {
  return (
    <div className="flex flex-col gap-3">
      {messages.map((m, i) => (
        <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
          <div
            className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
              m.role === "user"
                ? "bg-[image:var(--gradient-gold)] text-ink"
                : "border border-gold/20 bg-surface text-foreground"
            }`}
          >
            <MarkdownLite text={m.content} />
          </div>
        </div>
      ))}
      {busy && (
        <div className="flex justify-start">
          <div className="rounded-2xl border border-gold/20 bg-surface px-4 py-2.5 text-sm text-muted-foreground">
            <span className="inline-flex gap-1">
              <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-gold" />
              <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-gold [animation-delay:.15s]" />
              <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-gold [animation-delay:.3s]" />
            </span>
            <span className="ml-2">Consulting the shastra…</span>
          </div>
        </div>
      )}
      {error && <p className="text-xs text-accent">{error}</p>}
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="flex flex-col gap-1">
      <span className="text-[10px] uppercase tracking-widest text-muted-foreground">{label}</span>
      {children}
    </label>
  );
}

// Tiny markdown: bold, italic, headings, list, line breaks. Safe (no HTML injection).
function MarkdownLite({ text }: { text: string }) {
  const esc = (s: string) =>
    s.replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" })[c]!);
  const html = esc(text)
    .replace(/\*\*(.+?)\*\*/g, '<strong class="text-gold-gradient font-semibold">$1</strong>')
    .replace(/\*(.+?)\*/g, "<em>$1</em>")
    .replace(/^### (.+)$/gm, '<div class="mt-2 font-display text-sm">$1</div>')
    .replace(/^## (.+)$/gm, '<div class="mt-2 font-display text-base">$1</div>')
    .replace(/^- (.+)$/gm, '<div class="pl-3">• $1</div>')
    .replace(/\n/g, "<br/>");
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
