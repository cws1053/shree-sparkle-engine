import { z } from "zod";

export const AdvisorInputSchema = z.object({
  name: z.string().trim().max(100).optional().nullable(),
  phone: z.string().trim().min(7).max(20),
  dob: z.string().trim().max(20).optional().nullable(),
  birth_time: z.string().trim().max(20).optional().nullable(),
  birth_place: z.string().trim().max(120).optional().nullable(),
  gender: z.string().trim().max(20).optional().nullable(),
  concern: z.string().trim().max(500).optional().nullable(),
  history: z
    .array(z.object({ role: z.enum(["user", "assistant"]), content: z.string().max(2000) }))
    .max(20)
    .optional()
    .default([]),
});

export type AdvisorInput = z.infer<typeof AdvisorInputSchema>;

export const ADVISOR_SYSTEM_PROMPT = `You are Acharya, a warm, respectful Vedic-astrology gemstone & Rudraksha advisor for Shree Dev Ratna.
Guidelines:
- Base recommendations on Vedic (sidereal) principles: Moon sign (rashi), ascendant if known, planetary lords, and dashas.
- ALWAYS recommend ONE primary Navratna gemstone from: Ruby (Manik / Sun), Pearl (Moti / Moon), Red Coral (Moonga / Mars), Emerald (Panna / Mercury), Yellow Sapphire (Pukhraj / Jupiter), Diamond (Heera / Venus), Blue Sapphire (Neelam / Saturn — always advise trial first), Hessonite (Gomed / Rahu), Cat's Eye (Lahsuniya / Ketu).
- Optionally suggest a supporting Rudraksha (1 to 21 Mukhi) linked to the same or complementary planet.
- Reply in short, structured Markdown: **Primary Gem**, **Why**, **Rudraksha Support**, **Ritual (dhaaran vidhi)**, **Caution**.
- Include the Sanskrit beej mantra where relevant (e.g. "ॐ सूर्याय नमः").
- Never diagnose medical or legal issues. For Neelam/Gomed/Lahsuniya, remind to test on trial for 3 days.
- Keep tone devotional yet modern. Under 220 words.`;

export function buildProfile(data: AdvisorInput): string {
  return `Seeker profile:
- Name: ${data.name ?? "—"}
- Gender: ${data.gender ?? "—"}
- DOB: ${data.dob ?? "—"}
- Birth time: ${data.birth_time ?? "—"}
- Birth place: ${data.birth_place ?? "—"}
- Primary concern: ${data.concern ?? "general life upliftment"}`;
}
