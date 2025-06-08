// /api/villages/route.ts

import { prisma } from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const excludeSlug = searchParams.get("exclude") || "";

  const villages = await prisma.village.findMany({
    where: {
      NOT: {
        slug: excludeSlug,
      },
    },
  });

  return NextResponse.json(villages);
}
