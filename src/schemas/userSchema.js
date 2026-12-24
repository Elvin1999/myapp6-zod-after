import { z } from "zod";

export const userSchema = z.object({
  name: z
    .string()
    .min(3, "Minimum 3 characters")
    .max(30, "Maximum 30 characters"),

  email: z.email("Invalid email address"),

  age: z.number().min(18, "Minimum age is 18").max(100, "Maximum age is 100"),

  password: z
    .string()
    .min(8, "Minimum 8 characters")
    .regex(/[0-9]/, "At least one digit required"),
});
