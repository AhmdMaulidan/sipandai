import { prisma } from "@/lib/db";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const semester = parseInt(searchParams.get("semester") ?? "0");
    const year = parseInt(searchParams.get("year") ?? "0");
    const id = searchParams.get("id") ?? "";
    const tableId = searchParams.get("tableId") ?? "";

    if (id || year || semester) {
      const data = await prisma.budgetPeriod.findFirst({
        where: {
          villageId: id,
          year: year,
          semester: semester
        },
        include: {
          budgetItems: {
            orderBy: {
              itemCode: 'asc',
            },
            include: {
              mainCategory: true,
              subCategory: true,
            },
          },
        },
        orderBy: {}
      });
      const safeData = JSON.parse(
        JSON.stringify(data, (key, value) =>
          typeof value === "bigint" ? value.toString() : value
        )
      );
      return NextResponse.json({
        data: safeData,
      });
    }

    if (tableId) {
      const data = await prisma.budgetPeriod.findFirst({
        where: {
          id: tableId,
        },
        include: {
          budgetItems: {
            orderBy: {
              itemCode: 'asc',
            },
            include: {
              mainCategory: true,
              subCategory: true,
            },
          },
        },
      });
      const safeData = JSON.parse(
        JSON.stringify(data, (key, value) =>
          typeof value === "bigint" ? value.toString() : value
        )
      );
      return NextResponse.json({
        data: safeData,
      });
    }
  } catch (error) {
    console.error("Error fetching budget period:", error);
    return NextResponse.json(
      { error: "Failed to fetch budget data" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { villageId, year, semester, budgetItems = [], periodName } = body;
    if (!villageId || !year || !semester) {
      return NextResponse.json(
        { error: "Missing required fields: villageId, year, semester" },
        { status: 400 }
      );
    }
    const data = await prisma.budgetPeriod.create({
      data: {
        year,
        semester,
        periodName,
        village: {
          connect: {
            id: villageId,
          },
        },
        budgetItems: {
          create: budgetItems.map((item: any) => ({
            budgetAmount: item.budgetAmount || 0,
            realization: item.realization || 0,
            mainCategoryId: item.mainCategoryId,
            subCategoryId: item.subCategoryId,
            description: item.description,
            orderNumber: item.orderNumber,
            actionCode: item.actionCode,
            itemCode: item.itemCode,
          })),
        },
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
    return NextResponse.json({ data });
  } catch (error) {
    console.error("Error creating budget period:", error);
    return NextResponse.json(
      { error: "Failed to create budget data" },
      { status: 500 }
    );
  }
}
