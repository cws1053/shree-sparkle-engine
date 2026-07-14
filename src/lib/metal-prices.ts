// Approximate live-market rates (INR per gram). Update from goldapi / MCX feed as needed.
// These drive live jewellery cost when a user picks a Ring or Pendant setting.
export type MetalKey = "gold22" | "gold18" | "silver" | "panchdhatu";

export const METAL_RATES: Record<MetalKey, { label: string; pricePerGram: number; note: string }> = {
  gold22: { label: "22K Gold", pricePerGram: 7480, note: "Market rate today" },
  gold18: { label: "18K Gold", pricePerGram: 6120, note: "Market rate today" },
  silver: { label: "Silver 92.5", pricePerGram: 105, note: "Market rate today" },
  panchdhatu: { label: "Panchdhatu", pricePerGram: 480, note: "Vedic 5-metal alloy" },
};

export type SettingKey = "loose" | "ring" | "pendant";

// Typical setting weights (grams) — average shank / bezel.
export const SETTING_WEIGHTS: Record<SettingKey, number> = {
  loose: 0,
  ring: 4.5,
  pendant: 3.2,
};

export const SETTING_LABELS: Record<SettingKey, string> = {
  loose: "Loose Gemstone",
  ring: "Ring",
  pendant: "Pendant",
};

// Indian ring sizes (IS 1279) — inner diameter in mm.
export const RING_SIZES: { size: string; mmDiameter: number; mmCircumference: number }[] = [
  { size: "6",  mmDiameter: 14.1, mmCircumference: 44.2 },
  { size: "8",  mmDiameter: 14.8, mmCircumference: 46.5 },
  { size: "10", mmDiameter: 15.5, mmCircumference: 48.7 },
  { size: "12", mmDiameter: 16.1, mmCircumference: 50.6 },
  { size: "14", mmDiameter: 16.8, mmCircumference: 52.8 },
  { size: "16", mmDiameter: 17.5, mmCircumference: 55.0 },
  { size: "18", mmDiameter: 18.2, mmCircumference: 57.2 },
  { size: "20", mmDiameter: 18.9, mmCircumference: 59.4 },
  { size: "22", mmDiameter: 19.5, mmCircumference: 61.3 },
  { size: "24", mmDiameter: 20.2, mmCircumference: 63.5 },
  { size: "26", mmDiameter: 20.9, mmCircumference: 65.7 },
  { size: "28", mmDiameter: 21.6, mmCircumference: 67.9 },
];

export function metalCost(setting: SettingKey, metal: MetalKey, extraGrams = 0): number {
  if (setting === "loose") return 0;
  const grams = SETTING_WEIGHTS[setting] + extraGrams;
  return Math.round(grams * METAL_RATES[metal].pricePerGram);
}
