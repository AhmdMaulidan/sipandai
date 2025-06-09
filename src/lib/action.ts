"use server";
import { hashSync } from "bcrypt-ts";
import { LoginSchema, RegisterSchema } from "./zod";
import { redirect } from "next/navigation";
import { signIn } from "@/auth";
import { prisma } from "./db";
import { AuthError } from "next-auth";

export const signUpCredentials = async (
  prevState: unknown,
  formData: FormData
) => {
  const data = Object.fromEntries(formData.entries());
  const result = RegisterSchema.safeParse(data);

  if (!result.success) {
    return {
      error: result.error.flatten().fieldErrors,
    };
  }

  const { email, password } = result.data;
  const hashedPassword = hashSync(password, 10);

  try {
    await prisma.user.create({
      data: {
        email,
        password: hashedPassword,
      },
    });
  } catch (err) {
    return { message: "Failed to register user." };
  }
  redirect("/login");
};

export const signInCredentials = async (
  prevState: unknown,
  formData: FormData
) => {
  const validatedData = LoginSchema.safeParse(
    Object.fromEntries(formData.entries())
  );

  if (!validatedData.success) {
    return {
      error: validatedData.error.flatten().fieldErrors,
    };
  }

  const { email, password } = validatedData.data;

  try {
    await signIn("credentials", {
      email,
      password,
      redirect: false,
    });
  } catch (err) {
    if (err instanceof AuthError) {
      switch (err.type) {
        case "CredentialsSignin":
          return { message: "Invalid email or password." };
        default:
          return { message: "An unknown error occurred." };
      }
    }
  }

  const user = await prisma.user.findUnique({
    where: { email },
    select: { role: true },
  });

  // Redirect berdasarkan role (di luar try-catch)
  if (user?.role === "admin") {
    redirect("/admin");
  } else if (user?.role === "auditor") {
    redirect("/auditor");
  } else {
    redirect("/");
  }
};
