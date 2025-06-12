// /api/villages/route.ts

import { prisma } from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const excludeSlug = searchParams.get("exclude") || "";
  const includeSlug = searchParams.get("include") || "";

  if (excludeSlug) {
    const villages = await prisma.village.findMany({
      where: {
        NOT: {
          slug: excludeSlug,
        },
      },
    });
    return NextResponse.json(villages);
  }

  const villages = await prisma.village.findUnique({
    where: {
      slug: includeSlug,
    },
  });
  return NextResponse.json(villages);
}
