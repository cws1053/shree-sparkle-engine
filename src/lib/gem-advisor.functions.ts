import { createServerFn } from "@tanstack/react-start";
import {
  AdvisorInputSchema,
  ADVISOR_SYSTEM_PROMPT,
  buildProfile,
  type AdvisorInput,
} from "./gem-advisor.shared";

export type { AdvisorInput };

export const askAdvisor = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => AdvisorInputSchema.parse(data))
  .handler(async ({ data }) => {
    const apiKey = process.env.LOVABLE_API_KEY;
    if (!apiKey) throw new Error("LOVABLE_API_KEY missing");

    const messages = [
      { role: "system", content: ADVISOR_SYSTEM_PROMPT },
      { role: "user", content: buildProfile(data) },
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
    const reply =
      json.choices?.[0]?.message?.content ?? "I couldn't form a recommendation just now.";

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
