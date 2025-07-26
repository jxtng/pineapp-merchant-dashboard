import { z } from "zod/v4";

export interface Auth {
  id: string;
  type: string;
  merchant: string; // merchant-id
  phone_number: string;
  name: string;
  is_verified: string;
  staff_role: string;
  exp: number;
  isAuthenticated: boolean;
  isOnboardingCompleted: boolean;
}

export const loginFormSchema = z.union([
  z.object({
    phone_number: z
      .string()
      .regex(/^\+?[1-9][0-9]{7,14}$/, "Invalid phone number"),
    password: z.string().min(1, "Password is required"),
  }),
  z.object({
    email: z.string().email("Invalid email address"),
    password: z.string().min(1, "Password is required"),
  }),
]);

export type Login = z.infer<typeof loginFormSchema>;
