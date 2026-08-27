import { z } from "zod";

export const TierSchema = z.enum(["basic", "advance", "expert"]);

export const BirthSchema = z.object({
  name: z.string().trim().min(2).max(80),
  gender: z.string().trim().max(20).optional().default(""),
  dob: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Invalid date of birth"),
  tob: z.string().regex(/^\d{2}:\d{2}$/, "Invalid time of birth"),
  place: z.string().trim().min(2).max(120),
  phone: z
    .string()
    .trim()
    .min(7)
    .max(20)
    .regex(/^[+0-9 ()-]+$/, "Invalid phone number"),
  email: z.string().trim().email().max(120).optional().or(z.literal("")).default(""),
  tier: TierSchema,
});

export type BirthForm = z.infer<typeof BirthSchema>;

export const StoreEntrySchema = BirthSchema.extend({
  pin: z.string().trim().min(4).max(12),
  storeId: z.string().trim().min(1).max(40),
  operator: z.string().trim().min(2).max(60),
  paymentMode: z.enum(["cash", "qr", "card"]),
});

export const PIN_ERROR = "Invalid PIN. Access denied.";
