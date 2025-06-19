import { prisma } from "@/lib/db";
import { NextRequest, NextResponse } from "next/server";
export async function GET(request: NextRequest) {
  try {
      const data = await prisma.mainCategory.findMany({});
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