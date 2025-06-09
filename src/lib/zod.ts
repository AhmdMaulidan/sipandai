import { object, string } from "zod";

// login schema
export const LoginSchema = object({
  email: string().email("invalid email"),
  password: string().min(6, "Password must be at least 6 characters"),
});

//register schema
export const RegisterSchema = object({
  email: string().email("invalid email"),
  password: string().min(6, "Password must be at least 6 characters"),
});
