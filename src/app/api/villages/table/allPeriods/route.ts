import { prisma } from "@/lib/db";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const villageId = searchParams.get("id") ?? "";

    if (!villageId) {
      return NextResponse.json(
        { error: "Missing required field: id" },
        { status: 400 },
      );
    }

    const data = await prisma.budgetPeriod.findMany({
      where: { villageId },
      include: {
        budgetItems: {
          select: {
            budgetAmount: true,
            realization: true,
          },
        },
      },
      orderBy: [{ year: "asc" }, { semester: "asc" }],
    });

    // Aggregate totals per period
    const summary = data.map((period) => {
      const totalAnggaran = period.budgetItems.reduce(
        (sum, item) => sum + Number(item.budgetAmount),
        0,
      );
      const totalRealisasi = period.budgetItems.reduce(
        (sum, item) => sum + Number(item.realization),
        0,
      );
      return {
        id: period.id,
        year: period.year,
        semester: period.semester,
        periodName: period.periodName,
        totalAnggaran,
        totalRealisasi,
      };
    });

    return NextResponse.json({ data: summary });
  } catch (error) {
    console.error("Error fetching all budget periods:", error);
    return NextResponse.json(
      { error: "Failed to fetch all budget periods" },
      { status: 500 },
    );
  }
}
