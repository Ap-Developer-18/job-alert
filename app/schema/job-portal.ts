import { z } from "zod";

export const jobSchema = z.object({
  fullName: z
    .string()
    .min(3, "Full name must be at least 3 characters")
    .regex(/^[a-zA-Z\s]+$/, "Name should contain letters only"),
  email: z.string().email("Please enter a valid email address"),
  pinCode: z.string().min(1, "Enter your pin code"),
  higherQualification: z.string().min(1, "Enter your highest qualifications"),
  phone: z
    .string()
    .regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit Indian mobile number"),
  address: z.string().min(1, "Please enter your full address"),
  city: z.string().min(1, "Enter your city"),
  state: z.string().min(1, "Enter your state"),
  resume: z.any().optional(),
  status: z.enum(["pending", "paid"]).default("pending").optional(),
  declaration: z
    .boolean()
    .refine((v) => v === true, "You must accept the declaration to proceed"),
});

export type FormValues = z.infer<typeof jobSchema>;
