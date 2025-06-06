import { auth } from "@/auth";
import { NextResponse } from "next/server";

type User = {
  role?: "pemerintah" | "auditor" | string;
};

export default auth((req) => {
  const user = req.auth?.user as User | undefined;
  const isLoggedIn = !!user;
  const { pathname } = req.nextUrl;

  const authRoutes = ["/login", "/register"];
  const userRoutes = ["/profle"];
  const pemerintahRoutes = ["/add-table"]; 
  const auditorRoutes = ["/check-table", "/check-table/[id]"]; 

  
  if (!isLoggedIn && userRoutes.includes(pathname)) {
    return NextResponse.redirect(new URL("/login", req.url));
  }

  if (isLoggedIn && user.role) {
    if (user.role !== "pemerintah" && pemerintahRoutes.includes(pathname)) {
      return NextResponse.redirect(new URL("/", req.url));
    }
    if (user.role !== "auditor" && auditorRoutes.includes(pathname)) {
      return NextResponse.redirect(new URL("/", req.url));
    }
  }

  if (isLoggedIn && authRoutes.includes(pathname)) {
    return NextResponse.redirect(new URL("/", req.url));
  }

  return NextResponse.next();
});

export const config = {
  matcher: [
    "/login",
    "/register",
    //masukkan path path yang ingin di proteksi
  ],
};