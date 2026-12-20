import { z } from "zod";

export const COURSES = [
  "IELTS Preparation",
  "PTE Preparation",
  "Study Visa Guidance",
  "Not sure yet",
] as const;

export const CONTACT_TIMES = ["Morning", "Afternoon", "Evening", "Any time"] as const;

/** Removes spaces, dashes, dots and brackets so "+91 98765-33888" becomes "+919876533888". */
export function normalisePhone(value: string) {
  return value.replace(/[\s\-().]/g, "");
}

export const enquirySchema = z.object({
  studentName: z
    .string()
    .trim()
    .min(2, "Please enter the student's full name")
    .max(100, "Name must be under 100 characters")
    .regex(/^[\p{L}\p{M} .'-]+$/u, "Name can only contain letters and spaces"),
  phone: z
    .string()
    .trim()
    .max(20, "Phone number is too long")
    .refine((v) => /^\+?\d{10,13}$/.test(normalisePhone(v)), "Enter a valid phone number with 10 to 13 digits"),
  course: z
    .string()
    .refine((v) => (COURSES as readonly string[]).includes(v), "Please choose a course"),
  preferredContactTime: z
    .string()
    .refine((v) => (CONTACT_TIMES as readonly string[]).includes(v), "Please choose a contact time"),
  message: z.string().trim().max(1000, "Message must be under 1000 characters"),
  // Hidden field a person leaves empty; filled in by bots.
  website: z.string().max(200),
});

export type EnquiryInput = z.infer<typeof enquirySchema>;
