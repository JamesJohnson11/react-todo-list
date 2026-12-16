import { z } from "zod";

export const loginSchema = z.object({
  email: z
    .string()
    .trim()
    .max(254, "Email address is too long.")
    .pipe(
      z.email({
        error: "Please enter a valid email address.",
      }),
    ),

  password: z.string().min(1, "Please enter your password."),
});

export const authResponseSchema = z.object({
  email: z.email(),

  csrfToken: z.string().min(1, "Missing authentication token."),
});

export function validateLogin(credentials) {
  return loginSchema.safeParse(credentials);
}
