import { prisma } from "@/lib/db";
import { NextRequest, NextResponse } from "next/server";
import { date } from "zod/v4";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const slug = searchParams.get("slug");
    if (!slug) {
      return NextResponse.json(
        { error: "Slug is required" },
        { status: 400 }
      );
    }
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    const data = await prisma.sentiment.findFirst({
      where: {
        village: {
          slug: slug,
        },
      },
      orderBy: {
        createdAt: "desc",
      },
    });
    return NextResponse.json({
      data,
    });
  } catch (error) {
    console.error('Error fetching sentiment:', error);
    return NextResponse.json(
      { error: 'Failed to fetch sentiment data' },
      { status: 500 }
    );
  }
}