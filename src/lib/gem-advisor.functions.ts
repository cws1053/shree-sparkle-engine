import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const InputSchema = z.object({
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

export type AdvisorInput = z.infer<typeof InputSchema>;

const SYSTEM = `You are Acharya, a warm, respectful Vedic-astrology gemstone & Rudraksha advisor for Shree Dev Ratna.
Guidelines:
- Base recommendations on Vedic (sidereal) principles: Moon sign (rashi), ascendant if known, planetary lords, and dashas.
- ALWAYS recommend ONE primary Navratna gemstone from: Ruby (Manik / Sun), Pearl (Moti / Moon), Red Coral (Moonga / Mars), Emerald (Panna / Mercury), Yellow Sapphire (Pukhraj / Jupiter), Diamond (Heera / Venus), Blue Sapphire (Neelam / Saturn — always advise trial first), Hessonite (Gomed / Rahu), Cat's Eye (Lahsuniya / Ketu).
- Optionally suggest a supporting Rudraksha (1 to 21 Mukhi) linked to the same or complementary planet.
- Reply in short, structured Markdown: **Primary Gem**, **Why**, **Rudraksha Support**, **Ritual (dhaaran vidhi)**, **Caution**.
- Include the Sanskrit beej mantra where relevant (e.g. "ॐ सूर्याय नमः").
- Never diagnose medical or legal issues. For Neelam/Gomed/Lahsuniya, remind to test on trial for 3 days.
- Keep tone devotional yet modern. Under 220 words.`;

export const askAdvisor = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => InputSchema.parse(data))
  .handler(async ({ data }) => {
    const apiKey = process.env.LOVABLE_API_KEY;
    if (!apiKey) throw new Error("LOVABLE_API_KEY missing");

    const profile = `Seeker profile:
- Name: ${data.name ?? "—"}
- Gender: ${data.gender ?? "—"}
- DOB: ${data.dob ?? "—"}
- Birth time: ${data.birth_time ?? "—"}
- Birth place: ${data.birth_place ?? "—"}
- Primary concern: ${data.concern ?? "general life upliftment"}`;

    const messages = [
      { role: "system", content: SYSTEM },
      { role: "user", content: profile },
      ...(data.history ?? []),
    ];

    const res = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({ model: "google/gemini-2.5-flash", messages }),
    });

    if (res.status === 429) throw new Error("Advisor is busy — please retry in a moment.");
    if (res.status === 402) throw new Error("AI credits exhausted. Please contact support.");
    if (!res.ok) {
      const t = await res.text();
      throw new Error(`AI error ${res.status}: ${t.slice(0, 200)}`);
    }
    const json = (await res.json()) as { choices?: Array<{ message?: { content?: string } }> };
    const reply = json.choices?.[0]?.message?.content ?? "I couldn't form a recommendation just now.";

    // Persist lead (best-effort) via server client
    try {
      const { createClient } = await import("@supabase/supabase-js");
      const url = process.env.SUPABASE_URL;
      const key = process.env.SUPABASE_PUBLISHABLE_KEY;
      if (url && key) {
        const supa = createClient(url, key, { auth: { persistSession: false } });
        await supa.from("gem_leads").insert({
          phone: data.phone,
          name: data.name,
          dob: data.dob || null,
          birth_time: data.birth_time,
          birth_place: data.birth_place,
          gender: data.gender,
          concern: data.concern,
          recommendation: { reply },
          chat: data.history,
        });
      }
    } catch (e) {
      console.error("lead save failed", e);
    }

    return { reply };
  });
