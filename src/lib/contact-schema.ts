import { z } from "zod";

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "name_short")
    .max(80, "name_long"),
  email: z
    .string()
    .trim()
    .email("email_invalid"),
  projectType: z
    .string()
    .trim()
    .min(1, "type_required"),
  message: z
    .string()
    .trim()
    .min(10, "message_short")
    .max(2000, "message_long"),
  // Honeypot anti-spam field — must remain empty
  website: z.string().max(0, "spam_detected").optional().default(""),
});

export type ContactFormValues = z.infer<typeof contactSchema>;
