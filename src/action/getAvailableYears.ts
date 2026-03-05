"use server";

import { prisma } from "@/lib/db";

export async function getAvailableYears(villageId: string): Promise<number[]> {
  try {
    const periods = await prisma.budgetPeriod.findMany({
      where: { villageId },
      select: { year: true },
      distinct: ["year"],
      orderBy: { year: "asc" },
    });

    return periods.map((p) => p.year);
  } catch (error) {
    console.error("Error fetching available years:", error);
    return [];
  }
}
