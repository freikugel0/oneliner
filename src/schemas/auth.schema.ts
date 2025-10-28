import z from "zod";

export const registerSchema = z
  .object({
    fullName: z.string().min(1, { error: "Full name can't be empty" }),
    email: z.email({ error: "Invalid email format" }),
    password: z.string().min(6, { error: "Minimum password is 6 characters" }),
    repeatPassword: z
      .string()
      .min(1, { error: "Please confirm your password" }),
  })
  .refine((data) => data.password === data.repeatPassword, {
    path: ["repeatPassword"],
    error: "Password doesn't match",
  });

export const loginSchema = z.object({
  email: z.email({ error: "Invalid email format" }),
  password: z.string().min(1, { error: "Password can't be empty" }),
});
