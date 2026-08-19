export type CategoryInfo = {
  origins: string[];
  caratGuide: string;
  qualities: { tier: string; note: string }[];
  wearFinger: string;
  wearDay: string;
  mantra: string;
  intro: string;
};

const INFO: Record<string, CategoryInfo> = {
  "emerald-panna-stone": {
    origins: ["Colombia", "Zambia", "Brazil", "Russia"],
    caratGuide: "1/12th of body weight in ratti (e.g. 60 kg → ~5 ratti / 4.5 ct).",
    qualities: [
      { tier: "AAA — Colombian", note: "Deep grass-green, minimal jardin, highest astro potency." },
      { tier: "AA — Zambian", note: "Bluish-green, excellent clarity, most popular." },
      { tier: "A — Brazilian", note: "Lighter tone, budget-friendly, ideal for beginners." },
    ],
    wearFinger: "Little finger (Kanishtika)",
    wearDay: "Wednesday morning, Shukla Paksha",
    mantra: "ॐ बुं बुधाय नमः (108 times)",
    intro:
      "Panna strengthens Budh (Mercury) — governs intellect, speech, business, communication and nervous system.",
  },
  "ruby-manik-stone": {
    origins: ["Burma (Mogok)", "Mozambique", "Thailand", "Madagascar"],
    caratGuide: "1/10th of body weight in ratti (e.g. 60 kg → ~6 ratti / 5.4 ct).",
    qualities: [
      {
        tier: "AAA — Burmese Pigeon Blood",
        note: "Vivid red with slight blue, unheated, most powerful.",
      },
      { tier: "AA — Mozambique", note: "Rich red, excellent fire, most-worn today." },
      { tier: "A — African/Thai", note: "Darker tone, treated, affordable entry." },
    ],
    wearFinger: "Ring finger (Anamika)",
    wearDay: "Sunday sunrise, Shukla Paksha",
    mantra: "ॐ सूर्याय नमः (108 times)",
    intro:
      "Manik strengthens Surya (Sun) — governs authority, confidence, vitality, father and government favour.",
  },
  "blue-sapphire-neelam-stone": {
    origins: ["Kashmir", "Ceylon (Sri Lanka)", "Burma", "Madagascar"],
    caratGuide: "1/10th of body weight in ratti — always trial for 3 days first.",
    qualities: [
      { tier: "AAA — Kashmir Cornflower", note: "Velvety cornflower blue, extremely rare." },
      { tier: "AA — Ceylon Neelam", note: "Bright royal blue, best all-round grade." },
      { tier: "A — Bangkok", note: "Ink-blue, heated, budget option." },
    ],
    wearFinger: "Middle finger (Madhyama)",
    wearDay: "Saturday evening, Krishna Paksha",
    mantra: "ॐ शं शनैश्चराय नमः (108 times)",
    intro:
      "Neelam is the fastest-acting ratna — strengthens Shani (Saturn) for discipline, career and karmic balance.",
  },
  "yellow-sapphire-pukhraj-stone": {
    origins: ["Ceylon (Sri Lanka)", "Burma", "Bangkok"],
    caratGuide: "1/10th of body weight in ratti (5–7 ct typical).",
    qualities: [
      { tier: "AAA — Ceylon Pukhraj", note: "Lemon to golden yellow, eye-clean, most auspicious." },
      { tier: "AA — Burmese", note: "Deeper honey tone, natural." },
      { tier: "A — Bangkok", note: "Heated, uniform colour, entry price." },
    ],
    wearFinger: "Index finger (Tarjani)",
    wearDay: "Thursday sunrise, Shukla Paksha",
    mantra: "ॐ बृं बृहस्पतये नमः (108 times)",
    intro:
      "Pukhraj strengthens Guru (Jupiter) — governs wisdom, wealth, marriage (for women), children and dharma.",
  },
  "pearl-moti-stone": {
    origins: ["Basra (Persian Gulf)", "South Sea", "Venezuela", "Keshi"],
    caratGuide: "Body weight in ratti ÷ 10 — natural Moti only, not cultured.",
    qualities: [
      { tier: "AAA — Basra", note: "Natural saltwater, silvery lustre, extremely rare." },
      { tier: "AA — South Sea", note: "Large, warm creamy tone." },
      { tier: "A — Venezuelan", note: "Milky white, most common natural." },
    ],
    wearFinger: "Little finger (Kanishtika)",
    wearDay: "Monday evening, Shukla Paksha (Purnima best)",
    mantra: "ॐ सों सोमाय नमः (108 times)",
    intro: "Moti strengthens Chandra (Moon) — governs mind, mother, emotions and inner peace.",
  },
  "red-coral-moonga-stone": {
    origins: ["Italy (Mediterranean)", "Japan", "Taiwan"],
    caratGuide: "1/8th of body weight in ratti (6–10 ct typical).",
    qualities: [
      { tier: "AAA — Italian Ox-Blood", note: "Deep saturated red, untreated." },
      { tier: "AA — Japanese", note: "Bright red, excellent lustre." },
      { tier: "A — Taiwanese", note: "Lighter red-orange, budget." },
    ],
    wearFinger: "Ring finger (Anamika)",
    wearDay: "Tuesday sunrise, Shukla Paksha",
    mantra: "ॐ अं अंगारकाय नमः (108 times)",
    intro:
      "Moonga strengthens Mangal (Mars) — governs courage, energy, brothers, property and blood.",
  },
  "hessonite-gomed-stone": {
    origins: ["Ceylon (Sri Lanka)", "Africa", "Brazil"],
    caratGuide: "1/8th of body weight in ratti.",
    qualities: [
      { tier: "AAA — Ceylon Gomed", note: "Honey-cinnamon glow, transparent." },
      { tier: "AA — African", note: "Deeper brown-red, opaque body." },
    ],
    wearFinger: "Middle finger (Madhyama)",
    wearDay: "Saturday night, Krishna Paksha",
    mantra: "ॐ रां राहवे नमः (108 times)",
    intro: "Gomed pacifies Rahu — removes confusion, sudden losses, addictions and legal troubles.",
  },
  "cats-eye-lahsuniya-stone": {
    origins: ["Ceylon (Sri Lanka)", "India (Kerala)", "Brazil"],
    caratGuide: "1/10th of body weight in ratti — sharp chatoyant band a must.",
    qualities: [
      { tier: "AAA — Ceylon Chrysoberyl", note: "Milk-and-honey effect, razor-sharp eye." },
      { tier: "AA — Indian", note: "Yellow-green body, strong eye." },
    ],
    wearFinger: "Middle finger (Madhyama)",
    wearDay: "Saturday night / eclipse, Krishna Paksha",
    mantra: "ॐ कें केतवे नमः (108 times)",
    intro:
      "Lahsuniya pacifies Ketu — grants moksha, intuition, hidden knowledge and shields from evil eye.",
  },
  "diamond-heera-stone": {
    origins: ["South Africa", "Russia", "India (Golconda)", "Australia"],
    caratGuide: "0.25 ct onwards — clarity VS+ and colour G+ recommended.",
    qualities: [
      { tier: "AAA — D–F / IF–VVS", note: "Colourless, internally flawless, brilliant fire." },
      { tier: "AA — G–H / VS", note: "Near-colourless, eye-clean, best value." },
    ],
    wearFinger: "Middle or Ring finger",
    wearDay: "Friday sunrise, Shukla Paksha",
    mantra: "ॐ शुं शुक्राय नमः (108 times)",
    intro:
      "Heera strengthens Shukra (Venus) — governs love, luxury, arts, beauty and marital harmony.",
  },
  rudraksha: {
    origins: ["Nepal (Himalaya)", "Java (Indonesia)", "Haridwar"],
    caratGuide: "Sized in mm — Nepali beads 18–30 mm, Java beads 6–14 mm.",
    qualities: [
      { tier: "AAA — Nepali", note: "Large, deep mukhi lines, most potent." },
      { tier: "AA — Java", note: "Small, smooth, ideal for malas and daily wear." },
    ],
    wearFinger: "Worn as pendant / bracelet / mala — not on finger",
    wearDay: "Monday sunrise after Shiva puja",
    mantra: "ॐ नमः शिवाय (108 times) + bead-specific beej",
    intro:
      "Rudraksha is the tear of Lord Shiva — each mukhi (face) rules a planet and unlocks a specific siddhi.",
  },
};

export function getCategoryInfo(slug: string): CategoryInfo | undefined {
  return INFO[slug];
}
