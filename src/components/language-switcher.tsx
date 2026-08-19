import { useEffect, useState } from "react";

// Google Website Translator — custom UI. English is the default; on first
// visit we detect region and show a soft "Translate to {local}?" prompt.
// Nothing changes until the user clicks.

const LANGS: { code: string; label: string; native: string }[] = [
  { code: "en", label: "English", native: "English" },
  { code: "hi", label: "Hindi", native: "हिन्दी" },
  { code: "gu", label: "Gujarati", native: "ગુજરાતી" },
  { code: "mr", label: "Marathi", native: "मराठी" },
  { code: "bn", label: "Bengali", native: "বাংলা" },
  { code: "ta", label: "Tamil", native: "தமிழ்" },
  { code: "te", label: "Telugu", native: "తెలుగు" },
  { code: "kn", label: "Kannada", native: "ಕನ್ನಡ" },
  { code: "ml", label: "Malayalam", native: "മലയാളം" },
  { code: "pa", label: "Punjabi", native: "ਪੰਜਾਬੀ" },
  { code: "ur", label: "Urdu", native: "اُردُو" },
  { code: "ne", label: "Nepali", native: "नेपाली" },
  { code: "ar", label: "Arabic", native: "العربية" },
  { code: "es", label: "Spanish", native: "Español" },
  { code: "fr", label: "French", native: "Français" },
  { code: "de", label: "German", native: "Deutsch" },
  { code: "zh-CN", label: "Chinese", native: "中文" },
];

const REGION_LANG: Record<string, string> = {
  IN: "hi",
  NP: "ne",
  PK: "ur",
  BD: "bn",
  LK: "ta",
  AE: "ar",
  SA: "ar",
  QA: "ar",
  KW: "ar",
  OM: "ar",
  CN: "zh-CN",
  TW: "zh-CN",
  HK: "zh-CN",
  ES: "es",
  MX: "es",
  AR: "es",
  FR: "fr",
  BE: "fr",
  DE: "de",
  AT: "de",
};

const STATE_LANG: Record<string, string> = {
  GJ: "gu",
  MH: "mr",
  TN: "ta",
  KA: "kn",
  KL: "ml",
  AP: "te",
  TG: "te",
  WB: "bn",
  PB: "pa",
  RJ: "hi",
  UP: "hi",
  MP: "hi",
  BR: "hi",
  HR: "hi",
  DL: "hi",
};

function getCookie(name: string): string | null {
  if (typeof document === "undefined") return null;
  const m = document.cookie.match(new RegExp("(^| )" + name + "=([^;]+)"));
  return m ? decodeURIComponent(m[2]) : null;
}

function setGoogTrans(lang: string) {
  const value = lang === "en" ? "/en/en" : `/en/${lang}`;
  const host = window.location.hostname;
  document.cookie = `googtrans=${value};path=/`;
  document.cookie = `googtrans=${value};path=/;domain=${host}`;
  const parts = host.split(".");
  if (parts.length >= 2) {
    const parent = "." + parts.slice(-2).join(".");
    document.cookie = `googtrans=${value};path=/;domain=${parent}`;
  }
}

function currentLang(): string {
  const c = getCookie("googtrans");
  if (c) {
    const m = c.match(/\/en\/([\w-]+)/);
    if (m) return m[1];
  }
  return "en";
}

type GoogleTranslateNS = {
  translate?: {
    TranslateElement?: (new (opts: Record<string, unknown>, el: string) => unknown) & {
      InlineLayout: { SIMPLE: unknown };
    };
  };
};

export function LanguageSwitcher() {
  const [lang, setLang] = useState("en");
  const [open, setOpen] = useState(false);
  const [suggested, setSuggested] = useState<string | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    setLang(currentLang());

    // Inject Google Translate script once.
    if (!document.getElementById("google-translate-script")) {
      (window as unknown as Record<string, unknown>).googleTranslateElementInit = function () {
        const G = (window as unknown as { google?: GoogleTranslateNS }).google;
        if (G?.translate?.TranslateElement) {
          new G.translate.TranslateElement(
            {
              pageLanguage: "en",
              includedLanguages: LANGS.map((l) => l.code).join(","),
              autoDisplay: false,
              layout: G.translate.TranslateElement.InlineLayout.SIMPLE,
            },
            "google_translate_element",
          );
        }
      };
      const s = document.createElement("script");
      s.id = "google-translate-script";
      s.src = "//translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
      s.async = true;
      document.body.appendChild(s);
    }

    // Detect region → SUGGEST only. English stays the default.
    if (
      !localStorage.getItem("sdr-lang-dismissed") &&
      !localStorage.getItem("sdr-lang-picked") &&
      !getCookie("googtrans")
    ) {
      const nav = navigator.language || "en";
      const short = nav.split("-")[0];
      if (LANGS.some((l) => l.code === short) && short !== "en") {
        setSuggested(short);
        return;
      }
      fetch("https://ipapi.co/json/")
        .then((r) => r.json())
        .then((d) => {
          const code =
            (d.region_code && STATE_LANG[d.region_code]) ||
            (d.country_code && REGION_LANG[d.country_code]);
          if (code && code !== "en") setSuggested(code);
        })
        .catch(() => {});
    }
  }, []);

  function applyLang(code: string) {
    setGoogTrans(code);
    localStorage.setItem("sdr-lang-picked", "1");
    setLang(code);
    window.location.reload();
  }

  function dismissSuggestion() {
    localStorage.setItem("sdr-lang-dismissed", "1");
    setSuggested(null);
  }

  const active = LANGS.find((l) => l.code === lang) ?? LANGS[0];
  const suggestedLang = suggested ? LANGS.find((l) => l.code === suggested) : null;

  return (
    <>
      <div
        id="google_translate_element"
        style={{ position: "absolute", left: -9999, top: -9999, height: 0, overflow: "hidden" }}
      />
      <style>{`
        .goog-te-banner-frame, .skiptranslate { display: none !important; }
        body { top: 0 !important; }
        font { background: transparent !important; box-shadow: none !important; }
      `}</style>

      <div className="relative">
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label="Change language"
          className="grid h-10 min-w-10 place-items-center gap-1 rounded-full border border-gold/40 px-2 text-[11px] font-medium uppercase tracking-widest text-gold transition hover:bg-gold/10"
        >
          <span className="notranslate flex items-center gap-1">
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
            >
              <circle cx="12" cy="12" r="9" />
              <path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" />
            </svg>
            {active.code.toUpperCase()}
          </span>
        </button>

        {open && (
          <div className="absolute right-0 top-full z-[60] mt-2 max-h-72 w-52 overflow-y-auto rounded-2xl border border-gold/30 bg-ink/95 p-1 shadow-xl backdrop-blur-xl notranslate">
            {LANGS.map((l) => (
              <button
                key={l.code}
                type="button"
                onClick={() => {
                  setOpen(false);
                  applyLang(l.code);
                }}
                className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm transition hover:bg-gold/10 ${
                  l.code === lang ? "bg-gold/10 text-gold" : "text-foreground/85"
                }`}
              >
                <span>{l.native}</span>
                <span className="text-[10px] uppercase tracking-widest text-gold/60">{l.code}</span>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Soft suggestion banner — click to translate, dismiss to keep English */}
      {suggestedLang && !open && (
        <div className="fixed inset-x-3 bottom-4 z-[70] mx-auto flex max-w-md items-center gap-3 rounded-2xl border border-gold/30 bg-ink/95 p-3 shadow-xl backdrop-blur-xl notranslate md:right-6 md:left-auto md:mx-0">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-gold/40 text-gold">
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
            >
              <circle cx="12" cy="12" r="9" />
              <path d="M3 12h18M12 3c3 3 3 15 0 18" />
            </svg>
          </span>
          <div className="min-w-0 flex-1 text-xs leading-snug text-foreground/85">
            Translate this site to{" "}
            <span className="font-semibold text-gold">{suggestedLang.native}</span>?
          </div>
          <button
            type="button"
            onClick={() => applyLang(suggestedLang.code)}
            className="shrink-0 rounded-full bg-[image:var(--gradient-gold)] px-3 py-1.5 text-[11px] font-semibold uppercase tracking-widest text-ink"
          >
            Translate
          </button>
          <button
            type="button"
            onClick={dismissSuggestion}
            aria-label="Keep English"
            className="shrink-0 rounded-full p-1 text-muted-foreground hover:text-gold"
          >
            ✕
          </button>
        </div>
      )}
    </>
  );
}
