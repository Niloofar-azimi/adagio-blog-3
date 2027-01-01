import { z } from "zod";

export const loginSchema = z.object({
  phone: z
    .string()
    .min(1, "Phone number is required")
    .regex(/^09\d{9}$/, "Enter a valid phone number"),
});

export type LoginFormData = z.infer<typeof loginSchema>;