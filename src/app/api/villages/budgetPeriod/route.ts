import { prisma } from "@/lib/db";
import { NextRequest, NextResponse } from "next/server";
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);

    const slug = searchParams.get("slug");
    const year = Number(searchParams.get("year"));
    if (!slug || isNaN(year)) {
      return NextResponse.json(
        { error: 'Missing required field: slug or year' },
        { status: 400 }
      );
    }
    const data = await prisma.budgetPeriod.findMany({
      where: {
        year: year,
        village: {
          slug: slug,
        },
      },
    });
    return NextResponse.json({
      data,
    });
  } catch (error) {
    console.error('Error fetching budget period:', error);
    return NextResponse.json(
      { error: 'Failed to fetch budget data' },
      { status: 500 }
    );
  }
}

