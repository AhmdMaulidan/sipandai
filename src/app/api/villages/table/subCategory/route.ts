import { prisma } from "@/lib/db";
import { NextRequest, NextResponse } from "next/server";
export async function GET() {
  try {
      const data = await prisma.subCategory.findMany({});
      return NextResponse.json({
        data,
      });
    

  } catch (error) {
    console.error("Error fetching budget period:", error);
    return NextResponse.json(
      { error: "Failed to fetch budget data" },
      { status: 500 }
    );
  }
}