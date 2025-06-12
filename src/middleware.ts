import { auth } from "@/auth";
import { NextResponse } from "next/server";

export default auth((req) => {
  const { pathname } = req.nextUrl;

  if (pathname === "/login") {
    return NextResponse.next();
  }

  type User = {
    role?: "admin" | "auditor" | string;
  };

  const user = req.auth?.user as User | undefined;
  const isLoggedIn = !!user;

  // Jika belum login, redirect ke login
  if (!isLoggedIn) {
    console.log("belum login");
    return NextResponse.redirect(new URL("/login", req.url));
  }

  return NextResponse.next();
});

export const config = {
  matcher: [
    "/reports",
    "/reports/:id",
    "/village/:name",
    "/admin",
    "/auditor",
    "/admin/village/:name",
  ],
};
