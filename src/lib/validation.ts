import { z } from "zod";

/** Error messages are keys under `forms.errors` in messages/*.json. */
export const budgets = ["undecided", "under2k", "2to5k", "5to15k", "over15k"] as const;
export const timeSlots = ["08:00-10:00", "10:00-12:00", "13:00-15:00", "15:00-17:00"] as const;

const text = (min: number, max: number) =>
  z.string().trim().min(min, "required").max(max, "tooLong");
const optionalText = (max: number) => z.string().trim().max(max, "tooLong");

const phone = z.string().trim().min(1, "required").regex(/^\+?[0-9\s().-]{8,20}$/, "phone");
const email = z.string().trim().min(1, "required").max(120, "tooLong").pipe(z.email("email"));
const telegram = z.string().trim().regex(/^(@?[A-Za-z0-9_]{5,32})?$/, "telegram");

/** Today's date (YYYY-MM-DD) in Cambodia, which is UTC+7 all year. */
export const todayInCambodia = (now = Date.now()) =>
  new Date(now + 7 * 3_600_000).toISOString().slice(0, 10);

export const contactSchema = z.object({
  fullName: text(2, 80),
  companyName: optionalText(120),
  phone,
  email,
  telegram,
  solution: z.string().min(1, "required").max(60),
  budget: z.enum(budgets, "required"),
  message: z.string().trim().min(10, "messageShort").max(2000, "tooLong"),
});

export const demoSchema = z.object({
  fullName: text(2, 80),
  companyName: optionalText(120),
  phone,
  telegram,
  email,
  solution: z.string().min(1, "required").max(60),
  date: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "required")
    .refine((v) => v >= todayInCambodia(), "pastDate"),
  time: z.enum(timeSlots, "required"),
  requirements: optionalText(2000),
});

export type ContactValues = z.infer<typeof contactSchema>;
export type DemoValues = z.infer<typeof demoSchema>;
