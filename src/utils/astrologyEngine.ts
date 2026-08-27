/**
 * Shree Dev Ratna — AI Astrology, Numerology & Gemstone Engine
 * Pure, dependency-free calculations. Safe on server and client.
 */

import { resolveCity, type City } from "./cities";

/* ------------------------------------------------------------------ */
/* Types                                                               */
/* ------------------------------------------------------------------ */

export type Tier = "basic" | "advance" | "expert";

export const TIERS: Record<Tier, { label: string; price: number; pages: string; blurb: string }> = {
  basic: {
    label: "Basic Vedic & Gemstone Report",
    price: 199,
    pages: "5–7 pages",
    blurb: "Kundli essentials, numerology core, lucky gemstone prescription & beej mantras.",
  },
  advance: {
    label: "Advanced Life & Lo Shu Guide",
    price: 499,
    pages: "15–20 pages",
    blurb: "Everything in Basic + Lo Shu planes, Rudraksha mukhi, yantra & vastu alignment.",
  },
  expert: {
    label: "Expert Dossier with Complete Remedies",
    price: 999,
    pages: "30+ pages",
    blurb: "Everything in Advance + Lal Kitab, dosha parihar & custom energization rituals.",
  },
};

export type BirthInput = {
  name: string;
  gender?: string;
  /** ISO yyyy-mm-dd */
  dob: string;
  /** 24h HH:MM */
  tob: string;
  place: string;
  tier: Tier;
};

export type PlanetPosition = {
  key: string;
  name: string;
  hindi: string;
  longitude: number; // sidereal 0-360
  sign: string;
  signIndex: number;
  degreeInSign: number;
  nakshatra: string;
  house: number;
  retrograde: boolean;
};

export type LoShuGrid = {
  cells: { number: number; count: number }[]; // 9 cells in display order 4,9,2,3,5,7,8,1,6
  present: number[];
  missing: number[];
  planes: { name: string; numbers: number[]; complete: boolean; meaning: string }[];
};

export type Numerology = {
  mulank: number;
  bhagyank: number;
  nameNumber: number;
  kua: number;
  mulankMeaning: string;
  bhagyankMeaning: string;
  nameMeaning: string;
  rulingPlanet: string;
  luckyNumbers: number[];
  luckyDays: string[];
  luckyColors: string[];
  loShu: LoShuGrid;
};

export type Kundli = {
  lagna: string;
  lagnaDegree: number;
  rashi: string;
  rashiLord: string;
  nakshatra: string;
  nakshatraPada: number;
  nakshatraLord: string;
  sunSign: string;
  ayanamsa: number;
  planets: PlanetPosition[];
  dasha: { lord: string; start: string; end: string; years: number; current: boolean }[];
  yogas: string[];
};

export type GemstonePrescription = {
  primary: {
    gem: string;
    hindi: string;
    planet: string;
    ratti: number;
    carat: number;
    metal: string;
    finger: string;
    day: string;
    time: string;
    mantra: string;
    mantraCount: number;
    url: string;
    reason: string;
  };
  secondary: {
    gem: string;
    hindi: string;
    planet: string;
    ratti: number;
    metal: string;
    finger: string;
    day: string;
    mantra: string;
    url: string;
    reason: string;
  };
  avoid: string[];
};

export type Remedies = {
  mantras: { title: string; text: string; count: string }[];
  fasting: string[];
  charity: string[];
  rudraksha?: { mukhi: number; name: string; benefit: string; wear: string; url: string }[];
  yantra?: string[];
  vastu?: string[];
  lalKitab?: string[];
  doshas?: { name: string; present: boolean; detail: string; parihar: string }[];
  energization?: string[];
};

export type Report = {
  generatedAt: string;
  tier: Tier;
  tierLabel: string;
  price: number;
  input: BirthInput & { lat: number; lon: number; tz: number; resolvedPlace: string };
  kundli: Kundli;
  numerology: Numerology;
  gemstone: GemstonePrescription;
  remedies: Remedies;
  summary: string;
};

/* ------------------------------------------------------------------ */
/* Constants                                                           */
/* ------------------------------------------------------------------ */

export const SIGNS = [
  "Mesha (Aries)",
  "Vrishabha (Taurus)",
  "Mithuna (Gemini)",
  "Karka (Cancer)",
  "Simha (Leo)",
  "Kanya (Virgo)",
  "Tula (Libra)",
  "Vrischika (Scorpio)",
  "Dhanu (Sagittarius)",
  "Makara (Capricorn)",
  "Kumbha (Aquarius)",
  "Meena (Pisces)",
];

const SIGN_LORDS = [
  "Mars",
  "Venus",
  "Mercury",
  "Moon",
  "Sun",
  "Mercury",
  "Venus",
  "Mars",
  "Jupiter",
  "Saturn",
  "Saturn",
  "Jupiter",
];

export const NAKSHATRAS = [
  "Ashwini",
  "Bharani",
  "Krittika",
  "Rohini",
  "Mrigashira",
  "Ardra",
  "Punarvasu",
  "Pushya",
  "Ashlesha",
  "Magha",
  "Purva Phalguni",
  "Uttara Phalguni",
  "Hasta",
  "Chitra",
  "Swati",
  "Vishakha",
  "Anuradha",
  "Jyeshtha",
  "Mula",
  "Purva Ashadha",
  "Uttara Ashadha",
  "Shravana",
  "Dhanishta",
  "Shatabhisha",
  "Purva Bhadrapada",
  "Uttara Bhadrapada",
  "Revati",
];

const NAK_LORDS = [
  "Ketu",
  "Venus",
  "Sun",
  "Moon",
  "Mars",
  "Rahu",
  "Jupiter",
  "Saturn",
  "Mercury",
];

const DASHA_ORDER = [
  "Ketu",
  "Venus",
  "Sun",
  "Moon",
  "Mars",
  "Rahu",
  "Jupiter",
  "Saturn",
  "Mercury",
];
const DASHA_YEARS: Record<string, number> = {
  Ketu: 7,
  Venus: 20,
  Sun: 6,
  Moon: 10,
  Mars: 7,
  Rahu: 18,
  Jupiter: 16,
  Saturn: 19,
  Mercury: 17,
};

const PLANET_HINDI: Record<string, string> = {
  Sun: "सूर्य",
  Moon: "चंद्र",
  Mars: "मंगल",
  Mercury: "बुध",
  Jupiter: "गुरु",
  Venus: "शुक्र",
  Saturn: "शनि",
  Rahu: "राहु",
  Ketu: "केतु",
};

/* ------------------------------------------------------------------ */
/* Math helpers                                                        */
/* ------------------------------------------------------------------ */

const D2R = Math.PI / 180;
const R2D = 180 / Math.PI;
const norm360 = (d: number) => ((d % 360) + 360) % 360;
const sin = (d: number) => Math.sin(d * D2R);
const cos = (d: number) => Math.cos(d * D2R);

function julianDay(y: number, m: number, d: number, hoursUT: number): number {
  let Y = y;
  let M = m;
  if (M <= 2) {
    Y -= 1;
    M += 12;
  }
  const A = Math.floor(Y / 100);
  const B = 2 - A + Math.floor(A / 4);
  return (
    Math.floor(365.25 * (Y + 4716)) +
    Math.floor(30.6001 * (M + 1)) +
    d +
    B -
    1524.5 +
    hoursUT / 24
  );
}

/** Lahiri ayanamsa (good to ~1 arc-min for modern dates). */
function lahiriAyanamsa(jd: number): number {
  const t = (jd - 2451545.0) / 36525;
  return 23.85300000 + 0.0139691 * (t * 100) - 0.0000009 * (t * 100) * (t * 100);
}

function solveKepler(M: number, e: number): number {
  let E = M + e * sin(M) * (1 + e * cos(M));
  for (let i = 0; i < 12; i++) {
    const dE = (E - e * R2D * Math.sin(E * D2R) - M) / (1 - e * Math.cos(E * D2R));
    E -= dE;
    if (Math.abs(dE) < 1e-9) break;
  }
  return E;
}

type Elem = { a: number; e: number; i: number; L: number; wbar: number; node: number };
type ElemRate = Elem;

// Keplerian elements at J2000 and per-century rates (JPL approximate).
const ELEMENTS: Record<string, { el: Elem; rate: ElemRate }> = {
  Earth: {
    el: { a: 1.00000261, e: 0.01671123, i: -0.00001531, L: 100.46457166, wbar: 102.93768193, node: 0 },
    rate: { a: 0.00000562, e: -0.00004392, i: -0.01294668, L: 35999.37244981, wbar: 0.32327364, node: 0 },
  },
  Mercury: {
    el: { a: 0.38709927, e: 0.20563593, i: 7.00497902, L: 252.2503235, wbar: 77.45779628, node: 48.33076593 },
    rate: { a: 0.00000037, e: 0.00001906, i: -0.00594749, L: 149472.67411175, wbar: 0.16047689, node: -0.12534081 },
  },
  Venus: {
    el: { a: 0.72333566, e: 0.00677672, i: 3.39467605, L: 181.9790995, wbar: 131.60246718, node: 76.67984255 },
    rate: { a: 0.0000039, e: -0.00004107, i: -0.0007889, L: 58517.81538729, wbar: 0.00268329, node: -0.27769418 },
  },
  Mars: {
    el: { a: 1.52371034, e: 0.0933941, i: 1.84969142, L: -4.55343205, wbar: -23.94362959, node: 49.55953891 },
    rate: { a: 0.00001847, e: 0.00007882, i: -0.00813131, L: 19140.30268499, wbar: 0.44441088, node: -0.29257343 },
  },
  Jupiter: {
    el: { a: 5.202887, e: 0.04838624, i: 1.30439695, L: 34.39644051, wbar: 14.72847983, node: 100.47390909 },
    rate: { a: -0.00011607, e: -0.00013253, i: -0.00183714, L: 3034.74612775, wbar: 0.21252668, node: 0.20469106 },
  },
  Saturn: {
    el: { a: 9.53667594, e: 0.05386179, i: 2.48599187, L: 49.95424423, wbar: 92.59887831, node: 113.66242448 },
    rate: { a: -0.0012506, e: -0.00050991, i: 0.00193609, L: 1222.49362201, wbar: -0.41897216, node: -0.28867794 },
  },
};

function heliocentric(name: string, T: number): { x: number; y: number; z: number } {
  const { el, rate } = ELEMENTS[name]!;
  const a = el.a + rate.a * T;
  const e = el.e + rate.e * T;
  const I = el.i + rate.i * T;
  const L = norm360(el.L + rate.L * T);
  const wbar = el.wbar + rate.wbar * T;
  const node = el.node + rate.node * T;
  const w = wbar - node;
  const M = norm360(L - wbar);
  const E = solveKepler(M > 180 ? M - 360 : M, e);
  const xv = a * (Math.cos(E * D2R) - e);
  const yv = a * Math.sqrt(1 - e * e) * Math.sin(E * D2R);
  const v = Math.atan2(yv, xv) * R2D;
  const r = Math.sqrt(xv * xv + yv * yv);
  const u = v + w;
  return {
    x: r * (cos(node) * cos(u) - sin(node) * sin(u) * cos(I)),
    y: r * (sin(node) * cos(u) + cos(node) * sin(u) * cos(I)),
    z: r * (sin(u) * sin(I)),
  };
}

function geoLongitude(name: string, T: number): number {
  const p = heliocentric(name, T);
  const e = heliocentric("Earth", T);
  return norm360(Math.atan2(p.y - e.y, p.x - e.x) * R2D);
}

function sunLongitude(T: number): number {
  const e = heliocentric("Earth", T);
  return norm360(Math.atan2(-e.y, -e.x) * R2D);
}

/** Abridged ELP moon longitude (~0.1° accuracy). */
function moonLongitude(T: number): number {
  const Lp = 218.3164477 + 481267.88123421 * T;
  const D = 297.8501921 + 445267.1114034 * T;
  const M = 357.5291092 + 35999.0502909 * T;
  const Mp = 134.9633964 + 477198.8675055 * T;
  const F = 93.272095 + 483202.0175233 * T;
  const lon =
    Lp +
    6.288774 * sin(Mp) +
    1.274027 * sin(2 * D - Mp) +
    0.658314 * sin(2 * D) +
    0.213618 * sin(2 * Mp) -
    0.185116 * sin(M) -
    0.114332 * sin(2 * F) +
    0.058793 * sin(2 * D - 2 * Mp) +
    0.057066 * sin(2 * D - M - Mp) +
    0.05332 * sin(2 * D + Mp) +
    0.045758 * sin(2 * D - M) -
    0.040923 * sin(M - Mp) -
    0.034720 * sin(D) -
    0.030383 * sin(M + Mp);
  return norm360(lon);
}

function rahuLongitude(T: number): number {
  return norm360(125.0445479 - 1934.1362891 * T);
}

function gmst(jd: number): number {
  const T = (jd - 2451545.0) / 36525;
  return norm360(
    280.46061837 + 360.98564736629 * (jd - 2451545.0) + 0.000387933 * T * T,
  );
}

function ascendantTropical(jd: number, lat: number, lon: number): number {
  const lst = norm360(gmst(jd) + lon);
  const obl = 23.4392911;
  const ramc = lst;
  const y = -cos(ramc);
  const x = sin(ramc) * cos(obl) + Math.tan(lat * D2R) * sin(obl);
  return norm360(Math.atan2(y, x) * R2D + 180);
}

/* ------------------------------------------------------------------ */
/* Numerology                                                          */
/* ------------------------------------------------------------------ */

export function reduceToDigit(n: number): number {
  let v = Math.abs(n);
  while (v > 9) v = String(v).split("").reduce((a, c) => a + Number(c), 0);
  return v || 9;
}

const CHALDEAN: Record<string, number> = {
  a: 1, i: 1, j: 1, q: 1, y: 1,
  b: 2, k: 2, r: 2,
  c: 3, g: 3, l: 3, s: 3,
  d: 4, m: 4, t: 4,
  e: 5, h: 5, n: 5, x: 5,
  u: 6, v: 6, w: 6,
  o: 7, z: 7,
  f: 8, p: 8,
};

export function nameNumber(name: string): number {
  const total = name
    .toLowerCase()
    .replace(/[^a-z]/g, "")
    .split("")
    .reduce((a, c) => a + (CHALDEAN[c] ?? 0), 0);
  return reduceToDigit(total || 9);
}

const NUM_PLANET: Record<number, string> = {
  1: "Sun (Surya)",
  2: "Moon (Chandra)",
  3: "Jupiter (Guru)",
  4: "Rahu",
  5: "Mercury (Budh)",
  6: "Venus (Shukra)",
  7: "Ketu",
  8: "Saturn (Shani)",
  9: "Mars (Mangal)",
};

const MULANK_MEANING: Record<number, string> = {
  1: "Born leader with solar authority — independent, ambitious, and happiest when creating your own path.",
  2: "Lunar sensitivity — intuitive, diplomatic and deeply emotional; you thrive in partnership.",
  3: "Jupiterian wisdom — expressive, optimistic, teaching-oriented and blessed with guru-kripa.",
  4: "Rahu-driven innovator — unconventional, hardworking, with sudden rises and radical ideas.",
  5: "Mercurial communicator — quick, adaptable, commercially sharp and travel-blessed.",
  6: "Venusian charm — artistic, family-centred, luxury-loving and magnetically attractive.",
  7: "Ketu mysticism — spiritual, research-minded, detached and drawn to inner truth.",
  8: "Saturnine endurance — disciplined, karmic, slow but monumental success after 35.",
  9: "Martian courage — brave, energetic, protective and unstoppable once committed.",
};

const BHAGYANK_MEANING: Record<number, string> = {
  1: "Destiny rewards leadership, self-employment and pioneering initiatives.",
  2: "Destiny unfolds through collaboration, counselling and emotional intelligence.",
  3: "Destiny expands through knowledge, teaching, publishing and spiritual guidance.",
  4: "Destiny arrives through unconventional routes, technology and persistence.",
  5: "Destiny flows through communication, trade, media and mobility.",
  6: "Destiny blossoms through beauty, relationships, hospitality and creativity.",
  7: "Destiny deepens through research, spirituality, healing and solitude.",
  8: "Destiny is karmic: delayed but massive rewards through discipline and real assets.",
  9: "Destiny is achieved through courage, service, defence, land and leadership in crisis.",
};

const NAME_MEANING: Record<number, string> = {
  1: "Your name projects authority and originality to the world.",
  2: "Your name projects gentleness, trust and cooperation.",
  3: "Your name projects wisdom, learning and generosity.",
  4: "Your name projects uniqueness and disruptive intelligence.",
  5: "Your name projects charm, speech power and business acumen.",
  6: "Your name projects elegance, comfort and artistic taste.",
  7: "Your name projects depth, mystery and spiritual gravity.",
  8: "Your name projects seriousness, structure and long-term power.",
  9: "Your name projects strength, passion and fearlessness.",
};

const LUCKY: Record<number, { days: string[]; colors: string[]; nums: number[] }> = {
  1: { days: ["Sunday", "Monday"], colors: ["Golden", "Saffron", "Ruby Red"], nums: [1, 2, 4] },
  2: { days: ["Monday", "Friday"], colors: ["Pearl White", "Silver", "Cream"], nums: [2, 1, 7] },
  3: { days: ["Thursday", "Tuesday"], colors: ["Yellow", "Gold", "Orange"], nums: [3, 9, 6] },
  4: { days: ["Saturday", "Sunday"], colors: ["Grey", "Electric Blue", "Khaki"], nums: [4, 8, 1] },
  5: { days: ["Wednesday", "Friday"], colors: ["Emerald Green", "Turquoise"], nums: [5, 6, 3] },
  6: { days: ["Friday", "Wednesday"], colors: ["White", "Rose Pink", "Sky Blue"], nums: [6, 5, 8] },
  7: { days: ["Monday", "Sunday"], colors: ["Smoke Grey", "Sea Green"], nums: [7, 2, 1] },
  8: { days: ["Saturday", "Friday"], colors: ["Deep Blue", "Black", "Indigo"], nums: [8, 4, 6] },
  9: { days: ["Tuesday", "Thursday"], colors: ["Coral Red", "Maroon", "Crimson"], nums: [9, 3, 1] },
};

const PLANES = [
  { name: "Mental Plane", numbers: [4, 9, 2], meaning: "Sharp intellect, planning power and analytical clarity." },
  { name: "Emotional Plane", numbers: [3, 5, 7], meaning: "Balanced emotions, artistic feeling and resilience." },
  { name: "Practical Plane", numbers: [8, 1, 6], meaning: "Execution power, material grounding and organisation." },
  { name: "Thought Plane", numbers: [4, 3, 8], meaning: "Deep thinking, memory and strategic imagination." },
  { name: "Will Plane", numbers: [9, 5, 1], meaning: "Iron determination, focus and self-drive." },
  { name: "Action Plane", numbers: [2, 7, 6], meaning: "Ability to convert plans into visible results." },
  { name: "Golden Yoga (4-5-6)", numbers: [4, 5, 6], meaning: "Great success yoga — fame, wealth and recognition." },
  { name: "Raj Yoga (2-5-8)", numbers: [2, 5, 8], meaning: "Royal yoga — leadership, prosperity and social status." },
];

const LOSHU_ORDER = [4, 9, 2, 3, 5, 7, 8, 1, 6];

export function loShuGrid(dob: string): LoShuGrid {
  const digits = dob.replace(/[^0-9]/g, "").split("").map(Number).filter((d) => d > 0);
  const counts = new Map<number, number>();
  for (const d of digits) counts.set(d, (counts.get(d) ?? 0) + 1);
  const cells = LOSHU_ORDER.map((n) => ({ number: n, count: counts.get(n) ?? 0 }));
  const present = LOSHU_ORDER.filter((n) => (counts.get(n) ?? 0) > 0).sort((a, b) => a - b);
  const missing = LOSHU_ORDER.filter((n) => !(counts.get(n) ?? 0)).sort((a, b) => a - b);
  const planes = PLANES.map((p) => ({
    ...p,
    complete: p.numbers.every((n) => (counts.get(n) ?? 0) > 0),
  }));
  return { cells, present, missing, planes };
}

function kuaNumber(year: number, gender?: string): number {
  const sum = reduceToDigit(year);
  const male = (gender ?? "").toLowerCase().startsWith("f") ? false : true;
  let k = male ? 11 - sum : 4 + sum;
  k = reduceToDigit(k);
  if (k === 5) k = male ? 2 : 8;
  return k;
}

export function computeNumerology(input: BirthInput): Numerology {
  const [y, , d] = input.dob.split("-").map(Number) as [number, number, number];
  const mulank = reduceToDigit(d);
  const bhagyank = reduceToDigit(
    input.dob.replace(/[^0-9]/g, "").split("").reduce((a, c) => a + Number(c), 0),
  );

  const nn = nameNumber(input.name);
  return {
    mulank,
    bhagyank,
    nameNumber: nn,
    kua: kuaNumber(y, input.gender),
    mulankMeaning: MULANK_MEANING[mulank]!,
    bhagyankMeaning: BHAGYANK_MEANING[bhagyank]!,
    nameMeaning: NAME_MEANING[nn]!,
    rulingPlanet: NUM_PLANET[mulank]!,
    luckyNumbers: LUCKY[mulank]!.nums,
    luckyDays: LUCKY[mulank]!.days,
    luckyColors: LUCKY[mulank]!.colors,
    loShu: loShuGrid(input.dob),
  };
}

/* ------------------------------------------------------------------ */
/* Kundli                                                              */
/* ------------------------------------------------------------------ */

function nakshatraOf(lon: number): { name: string; index: number; pada: number; lord: string } {
  const span = 360 / 27;
  const idx = Math.floor(lon / span) % 27;
  const pada = Math.floor((lon % span) / (span / 4)) + 1;
  return { name: NAKSHATRAS[idx]!, index: idx, pada, lord: NAK_LORDS[idx % 9]! };
}

function fmtDate(d: Date): string {
  return d.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
}

function vimshottari(moonLon: number, birth: Date) {
  const span = 360 / 27;
  const nak = nakshatraOf(moonLon);
  const elapsedFrac = (moonLon % span) / span;
  const startLordIdx = DASHA_ORDER.indexOf(nak.lord);
  const out: Kundli["dasha"] = [];
  const first = DASHA_YEARS[nak.lord]!;
  let cursor = new Date(birth.getTime() - elapsedFrac * first * 365.2425 * 86400000);
  const now = new Date();
  for (let i = 0; i < 9; i++) {
    const lord = DASHA_ORDER[(startLordIdx + i) % 9]!;
    const yrs = DASHA_YEARS[lord]!;
    const end = new Date(cursor.getTime() + yrs * 365.2425 * 86400000);
    out.push({
      lord,
      years: yrs,
      start: fmtDate(cursor),
      end: fmtDate(end),
      current: now >= cursor && now < end,
    });
    cursor = end;
  }
  return out;
}

export function computeKundli(input: BirthInput, city: City): Kundli {
  const [y, m, d] = input.dob.split("-").map(Number) as [number, number, number];
  const [hh, mm] = (input.tob || "12:00").split(":").map(Number) as [number, number];
  const hoursLocal = hh + mm / 60;
  const hoursUT = hoursLocal - city.tz;
  const jd = julianDay(y, m, d, hoursUT);
  const T = (jd - 2451545.0) / 36525;
  const ay = lahiriAyanamsa(jd);

  const tropical: Record<string, number> = {
    Sun: sunLongitude(T),
    Moon: moonLongitude(T),
    Mercury: geoLongitude("Mercury", T),
    Venus: geoLongitude("Venus", T),
    Mars: geoLongitude("Mars", T),
    Jupiter: geoLongitude("Jupiter", T),
    Saturn: geoLongitude("Saturn", T),
    Rahu: rahuLongitude(T),
  };
  tropical["Ketu"] = norm360(tropical["Rahu"]! + 180);

  const ascT = ascendantTropical(jd, city.lat, city.lon);
  const ascS = norm360(ascT - ay);
  const lagnaIdx = Math.floor(ascS / 30);

  // retrograde check via 1-day delta
  const T2 = (jd + 1 - 2451545.0) / 36525;
  const nextLon: Record<string, number> = {
    Mercury: geoLongitude("Mercury", T2),
    Venus: geoLongitude("Venus", T2),
    Mars: geoLongitude("Mars", T2),
    Jupiter: geoLongitude("Jupiter", T2),
    Saturn: geoLongitude("Saturn", T2),
  };

  const planets: PlanetPosition[] = Object.entries(tropical).map(([key, tl]) => {
    const sl = norm360(tl - ay);
    const signIndex = Math.floor(sl / 30);
    const delta = nextLon[key] != null ? norm360(nextLon[key]! - tl + 180) - 180 : 1;
    return {
      key,
      name: key,
      hindi: PLANET_HINDI[key] ?? key,
      longitude: Number(sl.toFixed(2)),
      sign: SIGNS[signIndex]!,
      signIndex,
      degreeInSign: Number((sl % 30).toFixed(2)),
      nakshatra: nakshatraOf(sl).name,
      house: ((signIndex - lagnaIdx + 12) % 12) + 1,
      retrograde: key === "Rahu" || key === "Ketu" ? true : delta < 0,
    };
  });

  const moonLon = norm360(tropical["Moon"]! - ay);
  const nak = nakshatraOf(moonLon);
  const moonSignIdx = Math.floor(moonLon / 30);
  const sunSignIdx = Math.floor(norm360(tropical["Sun"]! - ay) / 30);

  // Simple yoga detection
  const yogas: string[] = [];
  const byKey = Object.fromEntries(planets.map((p) => [p.key, p]));
  const kendra = [1, 4, 7, 10];
  if (kendra.includes(byKey["Jupiter"]!.house)) yogas.push("Gajakesari-type Jupiter in Kendra — wisdom & respect.");
  if (byKey["Moon"]!.house === byKey["Jupiter"]!.house) yogas.push("Gajakesari Yoga — fame, wealth and virtuous character.");
  if (byKey["Sun"]!.house === 10) yogas.push("Digbala Sun in 10th — strong career authority.");
  if (byKey["Venus"]!.signIndex === 11) yogas.push("Exalted Venus (Pisces) — Malavya Yoga blessings of luxury.");
  if (byKey["Saturn"]!.signIndex === 6) yogas.push("Exalted Saturn (Libra) — Sasha Yoga, karmic discipline rewards.");
  if (!yogas.length) yogas.push("Balanced chart — steady progress through consistent effort and remedies.");

  return {
    lagna: SIGNS[lagnaIdx]!,
    lagnaDegree: Number((ascS % 30).toFixed(2)),
    rashi: SIGNS[moonSignIdx]!,
    rashiLord: SIGN_LORDS[moonSignIdx]!,
    nakshatra: nak.name,
    nakshatraPada: nak.pada,
    nakshatraLord: nak.lord,
    sunSign: SIGNS[sunSignIdx]!,
    ayanamsa: Number(ay.toFixed(3)),
    planets,
    dasha: vimshottari(moonLon, new Date(Date.UTC(y, m - 1, d, Math.floor(hoursUT), 0))),
    yogas,
  };
}

/* ------------------------------------------------------------------ */
/* Gemstone engine                                                     */
/* ------------------------------------------------------------------ */

type GemDef = {
  gem: string;
  hindi: string;
  planet: string;
  upratna: string;
  metal: string;
  finger: string;
  day: string;
  time: string;
  mantra: string;
  mantraCount: number;
  slug: string;
  baseRatti: number;
};

const GEMS: Record<string, GemDef> = {
  Sun: { gem: "Ruby", hindi: "माणिक (Manik)", planet: "Sun", upratna: "Red Garnet / Sunstone", metal: "Gold or Panchdhatu", finger: "Ring finger", day: "Sunday", time: "Sunrise, Shukla Paksha", mantra: "ॐ ह्रां ह्रीं ह्रौं सः सूर्याय नमः", mantraCount: 7000, slug: "ruby-manik-stone", baseRatti: 5 },
  Moon: { gem: "Pearl", hindi: "मोती (Moti)", planet: "Moon", upratna: "Moonstone / Opal", metal: "Silver", finger: "Little finger", day: "Monday", time: "Evening, Shukla Paksha", mantra: "ॐ श्रां श्रीं श्रौं सः चन्द्रमसे नमः", mantraCount: 11000, slug: "pearl-moti-stone", baseRatti: 6 },
  Mars: { gem: "Red Coral", hindi: "मूंगा (Moonga)", planet: "Mars", upratna: "Carnelian / Red Jasper", metal: "Gold or Copper", finger: "Ring finger", day: "Tuesday", time: "Sunrise", mantra: "ॐ क्रां क्रीं क्रौं सः भौमाय नमः", mantraCount: 10000, slug: "red-coral-moonga-stone", baseRatti: 6 },
  Mercury: { gem: "Emerald", hindi: "पन्ना (Panna)", planet: "Mercury", upratna: "Green Onyx / Peridot", metal: "Gold or Panchdhatu", finger: "Little finger", day: "Wednesday", time: "Morning", mantra: "ॐ ब्रां ब्रीं ब्रौं सः बुधाय नमः", mantraCount: 9000, slug: "emerald-panna-stone", baseRatti: 4 },
  Jupiter: { gem: "Yellow Sapphire", hindi: "पुखराज (Pukhraj)", planet: "Jupiter", upratna: "Citrine / Yellow Topaz", metal: "Gold", finger: "Index finger", day: "Thursday", time: "Sunrise", mantra: "ॐ ग्रां ग्रीं ग्रौं सः गुरवे नमः", mantraCount: 19000, slug: "yellow-sapphire-pukhraj-stone", baseRatti: 5 },
  Venus: { gem: "Diamond", hindi: "हीरा (Heera)", planet: "Venus", upratna: "White Sapphire / Zircon", metal: "Silver or Platinum", finger: "Middle finger", day: "Friday", time: "Sunrise", mantra: "ॐ द्रां द्रीं द्रौं सः शुक्राय नमः", mantraCount: 16000, slug: "diamond-heera-stone", baseRatti: 1 },
  Saturn: { gem: "Blue Sapphire", hindi: "नीलम (Neelam)", planet: "Saturn", upratna: "Amethyst / Blue Topaz", metal: "Silver or Panchdhatu", finger: "Middle finger", day: "Saturday", time: "Evening (after sunset)", mantra: "ॐ प्रां प्रीं प्रौं सः शनैश्चराय नमः", mantraCount: 23000, slug: "blue-sapphire-neelam-stone", baseRatti: 5 },
  Rahu: { gem: "Hessonite", hindi: "गोमेद (Gomed)", planet: "Rahu", upratna: "Orange Zircon", metal: "Silver or Panchdhatu", finger: "Middle finger", day: "Saturday", time: "Night (Rahu kaal free)", mantra: "ॐ भ्रां भ्रीं भ्रौं सः राहवे नमः", mantraCount: 18000, slug: "hessonite-gomed-stone", baseRatti: 6 },
  Ketu: { gem: "Cat's Eye", hindi: "लहसुनिया (Lahsuniya)", planet: "Ketu", upratna: "Chrysoberyl / Tiger Eye", metal: "Silver or Panchdhatu", finger: "Middle finger", day: "Tuesday", time: "Night", mantra: "ॐ स्रां स्रीं स्रौं सः केतवे नमः", mantraCount: 17000, slug: "cats-eye-lahsuniya-stone", baseRatti: 5 },
};

const LORD_OF_SIGN = SIGN_LORDS;

export function computeGemstone(kundli: Kundli, num: Numerology, weightKg = 60): GemstonePrescription {
  const lagnaIdx = SIGNS.indexOf(kundli.lagna);
  const lagnaLord = LORD_OF_SIGN[lagnaIdx]!;
  const fifthLord = LORD_OF_SIGN[(lagnaIdx + 4) % 12]!;
  const ninthLord = LORD_OF_SIGN[(lagnaIdx + 8) % 12]!;

  // Primary = lagna lord (life-force). If lagna lord is a shadow planet fallback to nakshatra lord.
  const primaryPlanet = GEMS[lagnaLord] ? lagnaLord : kundli.nakshatraLord;
  // Secondary = 5th/9th (trikona) lord, different from primary.
  const secondaryPlanet =
    fifthLord !== primaryPlanet ? fifthLord : ninthLord !== primaryPlanet ? ninthLord : "Jupiter";

  const P = GEMS[primaryPlanet]!;
  const S = GEMS[secondaryPlanet] ?? GEMS["Jupiter"]!;

  // Classical rule of thumb: ratti ≈ body weight (kg) / 10, tuned per stone density.
  const base = Math.max(2, Math.round(weightKg / 10));
  const ratti = Math.min(11, Math.max(3, Math.round((base + P.baseRatti) / 2)));
  const carat = Number((ratti * 0.9146).toFixed(2));

  // Malefic-for-lagna stones to avoid (6th, 8th, 11th lords)
  const avoidLords = [6, 8, 11].map((h) => LORD_OF_SIGN[(lagnaIdx + h - 1) % 12]!);
  const avoid = [...new Set(avoidLords)]
    .filter((l) => l !== primaryPlanet && l !== secondaryPlanet && GEMS[l])
    .map((l) => `${GEMS[l]!.gem} (${GEMS[l]!.hindi}) — ${l} rules a dushtana house for your lagna.`);

  const url = (slug: string) => `https://shreedevratna.com/${slug}`;

  return {
    primary: {
      gem: P.gem,
      hindi: P.hindi,
      planet: P.planet,
      ratti,
      carat,
      metal: P.metal,
      finger: P.finger,
      day: P.day,
      time: P.time,
      mantra: P.mantra,
      mantraCount: P.mantraCount,
      url: url(P.slug),
      reason: `${P.planet} rules your ${kundli.lagna} ascendant, making ${P.gem} your life-stone. It strengthens vitality, confidence and the karaka significations of your 1st house. Your Mulank ${num.mulank} (${num.rulingPlanet}) further supports this energy.`,
    },
    secondary: {
      gem: S.gem,
      hindi: S.hindi,
      planet: S.planet,
      ratti: Math.max(3, ratti - 1),
      metal: S.metal,
      finger: S.finger,
      day: S.day,
      mantra: S.mantra,
      url: url(S.slug),
      reason: `${S.planet} governs a trikona (fortune) house in your chart. ${S.gem} — or its uparatna ${S.upratna} — acts as a supporting stone for luck, education and dharma.`,
    },
    avoid,
  };
}

/* ------------------------------------------------------------------ */
/* Remedies                                                            */
/* ------------------------------------------------------------------ */

const RUDRAKSHA: Record<string, { mukhi: number; name: string; benefit: string }> = {
  Sun: { mukhi: 1, name: "1 Mukhi Rudraksha", benefit: "Shiva-consciousness, leadership and clarity of purpose." },
  Moon: { mukhi: 2, name: "2 Mukhi Rudraksha", benefit: "Emotional balance, harmony in relationships." },
  Mars: { mukhi: 3, name: "3 Mukhi Rudraksha", benefit: "Burns past karma, removes guilt, boosts courage." },
  Mercury: { mukhi: 4, name: "4 Mukhi Rudraksha", benefit: "Speech, memory, learning and communication." },
  Jupiter: { mukhi: 5, name: "5 Mukhi Rudraksha", benefit: "Health, peace and guru blessings." },
  Venus: { mukhi: 6, name: "6 Mukhi Rudraksha", benefit: "Charisma, artistic power and willpower." },
  Saturn: { mukhi: 7, name: "7 Mukhi Rudraksha", benefit: "Wealth flow, relief from Shani afflictions." },
  Rahu: { mukhi: 8, name: "8 Mukhi Rudraksha", benefit: "Ganesha's blessings, removes obstacles and Rahu dosha." },
  Ketu: { mukhi: 9, name: "9 Mukhi Rudraksha", benefit: "Durga shakti, fearlessness and Ketu balance." },
};

const CHARITY: Record<string, string> = {
  Sun: "Donate wheat, jaggery and copper on Sunday; offer Arghya to the Sun at sunrise.",
  Moon: "Donate rice, milk and white cloth on Monday; serve your mother.",
  Mars: "Donate red lentils (masoor), red cloth and jaggery on Tuesday.",
  Mercury: "Donate green moong, green cloth and books on Wednesday.",
  Jupiter: "Donate chana dal, turmeric and yellow cloth on Thursday; serve teachers.",
  Venus: "Donate white sweets, curd, silver and perfume on Friday.",
  Saturn: "Donate black sesame, mustard oil, iron and blankets on Saturday; serve labourers.",
  Rahu: "Donate coconut, black-and-blue cloth and urad dal on Saturday.",
  Ketu: "Donate blankets, sesame and food to dogs on Tuesday.",
};

const FASTING: Record<string, string> = {
  Sun: "Fast on Sundays — single meal without salt, before sunset.",
  Moon: "Fast on Mondays — fruits and milk; Shiva abhishek with water.",
  Mars: "Fast on Tuesdays — Hanuman Chalisa 11 times, jaggery meal.",
  Mercury: "Fast on Wednesdays — green moong meal, avoid meat and liquor.",
  Jupiter: "Fast on Thursdays — yellow food only, no salt, worship Guru/Vishnu.",
  Venus: "Fast on Fridays — white food, worship Devi Lakshmi.",
  Saturn: "Fast on Saturdays — one meal of black sesame khichdi, light mustard-oil lamp under Peepal.",
  Rahu: "Fast on Saturdays; avoid non-veg and alcohol completely.",
  Ketu: "Fast on Tuesdays; feed stray dogs daily.",
};

const VASTU_DIR: Record<number, string> = {
  1: "North — keep your work desk facing North; place a water element here.",
  2: "South-West — strengthen with heavy earthen decor and stability colours.",
  3: "East — sunrise light; place yellow/gold accents and a study corner.",
  4: "South-East — energise with a lamp; avoid clutter in this zone.",
  6: "West — good for creativity; keep metallic and white tones.",
  7: "North-West — supports movement and networking; keep it airy.",
  8: "North-East — sacred zone; keep it clean, light a ghee lamp daily.",
  9: "South — keep fire element and red accents; avoid water here.",
};

export function computeRemedies(
  tier: Tier,
  kundli: Kundli,
  num: Numerology,
  gem: GemstonePrescription,
): Remedies {
  const p = gem.primary.planet;
  const byKey = Object.fromEntries(kundli.planets.map((x) => [x.key, x]));

  const remedies: Remedies = {
    mantras: [
      { title: `${p} Beej Mantra (primary)`, text: gem.primary.mantra, count: `${gem.primary.mantraCount} japa before wearing, then 108 daily` },
      { title: `${gem.secondary.planet} Beej Mantra (support)`, text: gem.secondary.mantra, count: "108 times on its weekday" },
      { title: "Maha Mrityunjaya (universal shield)", text: "ॐ त्र्यम्बकं यजामहे सुगन्धिं पुष्टिवर्धनम् । उर्वारुकमिव बन्धनान् मृत्योर्मुक्षीय मामृतात् ॥", count: "11 or 108 daily" },
    ],
    fasting: [
      FASTING[p] ?? FASTING["Jupiter"]!,
      `Observe a light fast on ${num.luckyDays[0]} for enhanced results of your Mulank ${num.mulank}.`,
    ],
    charity: [
      CHARITY[p] ?? CHARITY["Jupiter"]!,
      CHARITY[gem.secondary.planet] ?? CHARITY["Venus"]!,
      "Feed cows on your birth-nakshatra day each month.",
    ],
  };

  if (tier === "advance" || tier === "expert") {
    const rp = RUDRAKSHA[p] ?? RUDRAKSHA["Jupiter"]!;
    const rs = RUDRAKSHA[gem.secondary.planet] ?? RUDRAKSHA["Sun"]!;
    remedies.rudraksha = [rp, rs].map((r) => ({
      mukhi: r.mukhi,
      name: r.name,
      benefit: r.benefit,
      wear: `Energise with 108 japa on ${gem.primary.day}, wear in red thread or silver capping.`,
      url: `https://shreedevratna.com/rudraksha`,
    }));
    remedies.yantra = [
      `Install the ${p} Yantra in copper, energised on ${gem.primary.day} at sunrise.`,
      "Shree Yantra in the North-East for wealth flow; offer kumkum every Friday.",
      `Keep the ${num.mulank}-number Numero Yantra in your wallet or workspace.`,
    ];
    remedies.vastu = [
      VASTU_DIR[num.kua] ?? VASTU_DIR[1]!,
      `Sleep with your head towards ${["South", "East"][num.mulank % 2]!} for restorative energy.`,
      "Keep the North-East corner free of storage, dustbins and shoe racks.",
      `Your Kua number is ${num.kua} — face this direction while doing important work or negotiations.`,
    ];
  }

  if (tier === "expert") {
    const saturn = byKey["Saturn"]!;
    const rahu = byKey["Rahu"]!;
    const mars = byKey["Mars"]!;
    const moonSign = SIGNS.indexOf(kundli.rashi);
    const sadeSati = [(moonSign + 11) % 12, moonSign, (moonSign + 1) % 12].includes(saturn.signIndex);
    const manglik = [1, 2, 4, 7, 8, 12].includes(mars.house);
    // Kaal Sarp: all planets between Rahu and Ketu
    const rl = rahu.longitude;
    const arc = (x: number) => ((x - rl) % 360 + 360) % 360;
    const others = kundli.planets.filter((x) => x.key !== "Rahu" && x.key !== "Ketu");
    const kaalSarp =
      others.every((x) => arc(x.longitude) < 180) || others.every((x) => arc(x.longitude) >= 180);

    remedies.doshas = [
      {
        name: "Manglik Dosha (Mangal Dosha)",
        present: manglik,
        detail: manglik
          ? `Mars occupies house ${mars.house} from lagna, forming Manglik dosha — friction in marriage timing and temperament.`
          : "Mars is well placed; no significant Manglik affliction found.",
        parihar: manglik
          ? "Recite Hanuman Chalisa daily, fast on Tuesdays, perform Kumbh Vivah if advised, donate red masoor for 21 Tuesdays."
          : "Maintain Tuesday Hanuman worship as a preventive measure.",
      },
      {
        name: "Kaal Sarp Dosha",
        present: kaalSarp,
        detail: kaalSarp
          ? "All seven planets fall on one side of the Rahu–Ketu axis, forming Kaal Sarp yoga — delays and sudden reversals."
          : "Planets fall on both sides of the Rahu–Ketu axis; Kaal Sarp yoga is not formed.",
        parihar: kaalSarp
          ? "Perform Kaal Sarp Shanti puja at Trimbakeshwar/Ujjain, daily Rudrabhishek, and offer silver naag-naagin in flowing water on Nag Panchami."
          : "Chant Om Namah Shivaya 108 times on Mondays for continued protection.",
      },
      {
        name: "Shani Sade Sati / Dhaiya",
        present: sadeSati,
        detail: sadeSati
          ? `Saturn is transiting ${saturn.sign}, within the Sade Sati window of your Moon sign ${kundli.rashi}.`
          : `Saturn transits ${saturn.sign} — outside your Sade Sati window. A supportive Shani period.`,
        parihar: sadeSati
          ? "Light a mustard-oil lamp under a Peepal on Saturdays, recite Shani Chalisa, donate black sesame and blankets, serve the elderly."
          : "Continue Saturday charity to keep Shani favourable.",
      },
    ];

    remedies.lalKitab = [
      `Lal Kitab: keep a solid silver square in your pocket to stabilise ${gem.secondary.planet}.`,
      "Bury a copper coin at the entrance of your home on a Sunday morning.",
      "Never accept free items of iron, oil or leather — they carry Shani debt (rin).",
      "Feed jaggery-and-chana to cows every Thursday to clear ancestral Pitra rin.",
      "Keep a square piece of silver or a sandalwood tilak for 43 continuous days — Lal Kitab remedies work in 43-day cycles.",
      `Flow ${gem.primary.day === "Saturday" ? "coal" : "coconut"} in running water on your birth-day of the week for 43 weeks.`,
      "Do not keep broken mirrors, dead clocks or dried plants inside the home.",
    ];

    remedies.energization = [
      `Soak the ${gem.primary.gem} overnight in raw cow's milk, then in Ganga jal.`,
      `Place it on a ${gem.primary.day} morning over a ${p} yantra with white flowers, dhoop and a ghee lamp.`,
      `Chant the beej mantra ${gem.primary.mantra} — ${gem.primary.mantraCount} times (or 108×21 in cycles).`,
      `Wear on the ${gem.primary.finger} of the right hand during ${gem.primary.time} in Shukla Paksha.`,
      "Re-energise with 108 japa on the same weekday every month; cleanse quarterly in Gangajal.",
      "Have the stone lab-certified and set in a fully open-back setting so it touches the skin.",
    ];
  }

  return remedies;
}

/* ------------------------------------------------------------------ */
/* Orchestration                                                       */
/* ------------------------------------------------------------------ */

export function generateReport(input: BirthInput): Report {
  const city = resolveCity(input.place);
  const kundli = computeKundli(input, city);
  const numerology = computeNumerology(input);
  const gemstone = computeGemstone(kundli, numerology);
  const remedies = computeRemedies(input.tier, kundli, numerology, gemstone);

  const current = kundli.dasha.find((d) => d.current);
  const summary = `${input.name}, born under ${kundli.nakshatra} nakshatra with ${kundli.rashi} Moon and ${kundli.lagna} ascendant, carries a Mulank ${numerology.mulank} / Bhagyank ${numerology.bhagyank} vibration. ${numerology.mulankMeaning} You are currently running the ${current?.lord ?? "—"} Mahadasha (${current?.start ?? ""} – ${current?.end ?? ""}). Your prescribed life-stone is ${gemstone.primary.gem} (${gemstone.primary.hindi}) of ${gemstone.primary.ratti} ratti in ${gemstone.primary.metal}, supported by ${gemstone.secondary.gem}.`;

  return {
    generatedAt: new Date().toISOString(),
    tier: input.tier,
    tierLabel: TIERS[input.tier].label,
    price: TIERS[input.tier].price,
    input: { ...input, lat: city.lat, lon: city.lon, tz: city.tz, resolvedPlace: city.name },
    kundli,
    numerology,
    gemstone,
    remedies,
    summary,
  };
}
