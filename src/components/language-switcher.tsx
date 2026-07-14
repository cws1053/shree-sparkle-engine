import { useEffect, useState } from "react";

// Google Website Translator — shows Google's native translate dropdown
// (the standard "Select Language ▾" widget), with region-aware auto-suggestion.

const INCLUDED =
  "en,hi,gu,mr,bn,ta,te,kn,ml,pa,ur,ne,ar,es,fr,de,zh-CN,ja,ru,pt,it,nl,tr,id,vi,th";

const REGION_LANG: Record<string, string> = {
  IN: "hi", NP: "ne", PK: "ur", BD: "bn", LK: "ta",
  AE: "ar", SA: "ar", QA: "ar", KW: "ar", OM: "ar",
  CN: "zh-CN", TW: "zh-CN", HK: "zh-CN",
  ES: "es", MX: "es", AR: "es",
  FR: "fr", BE: "fr",
  DE: "de", AT: "de",
  JP: "ja", RU: "ru", BR: "pt", PT: "pt",
  IT: "it", NL: "nl", TR: "tr", ID: "id", VN: "vi", TH: "th",
};

const STATE_LANG: Record<string, string> = {
  GJ: "gu", MH: "mr", TN: "ta", KA: "kn", KL: "ml",
  AP: "te", TG: "te", WB: "bn", PB: "pa",
  RJ: "hi", UP: "hi", MP: "hi", BR: "hi", HR: "hi", DL: "hi",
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

let scriptInjected = false;

export function LanguageSwitcher() {
  const [, setReady] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;

    if (!scriptInjected) {
      scriptInjected = true;
      (window as any).googleTranslateElementInit = function () {
        const G = (window as any).google;
        if (G?.translate?.TranslateElement) {
          new G.translate.TranslateElement(
            {
              pageLanguage: "en",
              includedLanguages: INCLUDED,
              autoDisplay: false,
              layout: G.translate.TranslateElement.InlineLayout.SIMPLE,
            },
            "google_translate_element",
          );
          setReady(true);
        }
      };
      const s = document.createElement("script");
      s.id = "google-translate-script";
      s.src =
        "//translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
      s.async = true;
      document.body.appendChild(s);
    } else {
      setReady(true);
    }

    // Auto-detect region → suggest language on first visit only.
    if (!localStorage.getItem("sdr-lang-picked") && !getCookie("googtrans")) {
      const nav = navigator.language || "en";
      const short = nav.split("-")[0];
      const supported = INCLUDED.split(",");
      if (supported.includes(short) && short !== "en") {
        setGoogTrans(short);
        localStorage.setItem("sdr-lang-picked", "1");
        window.location.reload();
        return;
      }
      fetch("https://ipapi.co/json/")
        .then((r) => r.json())
        .then((d) => {
          const code =
            (d.region_code && STATE_LANG[d.region_code]) ||
            (d.country_code && REGION_LANG[d.country_code]);
          if (code) {
            setGoogTrans(code);
            localStorage.setItem("sdr-lang-picked", "1");
            window.location.reload();
          }
        })
        .catch(() => {});
    }
  }, []);

  return (
    <>
      {/* Native Google Translate widget mount */}
      <div
        id="google_translate_element"
        className="sdr-gt notranslate"
        translate="no"
      />
      <style>{`
        /* Hide Google's top banner + tooltip; keep the dropdown itself visible */
        .goog-te-banner-frame, .goog-tooltip, .goog-tooltip:hover,
        .goog-te-balloon-frame { display: none !important; }
        body { top: 0 !important; }
        font { background: transparent !important; box-shadow: none !important; }

        /* Style the native "Select Language" dropdown to match the site */
        .sdr-gt { line-height: 1; }
        .sdr-gt .goog-te-gadget {
          font-family: inherit !important;
          font-size: 0 !important;
          color: transparent !important;
        }
        .sdr-gt .goog-te-gadget > span,
        .sdr-gt .goog-te-gadget > div > span { display: none !important; }
        .sdr-gt .goog-te-gadget .goog-te-combo {
          margin: 0 !important;
          padding: 8px 28px 8px 12px !important;
          font-size: 12px !important;
          font-family: inherit !important;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: hsl(var(--foreground)) !important;
          background: transparent !important;
          border: 1px solid rgba(212, 175, 55, 0.4) !important;
          border-radius: 9999px !important;
          cursor: pointer;
          appearance: none;
          -webkit-appearance: none;
          background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='10' height='10' viewBox='0 0 24 24' fill='none' stroke='%23d4af37' stroke-width='2.5' stroke-linecap='round'><polyline points='6 9 12 15 18 9'/></svg>") !important;
          background-repeat: no-repeat !important;
          background-position: right 10px center !important;
          background-size: 10px 10px !important;
          max-width: 160px;
        }
        .sdr-gt .goog-te-gadget .goog-te-combo:hover { background-color: rgba(212, 175, 55, 0.08) !important; }
        .sdr-gt .goog-te-gadget .goog-te-combo option { color: #111; background: #fff; }
      `}</style>
    </>
  );
}
