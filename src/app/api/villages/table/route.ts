import { prisma } from "@/lib/db";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);

    const month = parseInt(searchParams.get("month") ?? "0");
    const year = parseInt(searchParams.get("year") ?? "0");
    const id = searchParams.get("id") ?? "";

    const data = await prisma.budgetPeriod.findFirst({
      where: {  
        villageId: id,
        year: year,
        month: month,
      },
      include: {
        budgetItems: {
          include: {
            mainCategory: true,
            subCategory: true,
          },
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
