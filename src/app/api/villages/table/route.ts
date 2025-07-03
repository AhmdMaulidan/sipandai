import { prisma } from "@/lib/db";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const month = parseInt(searchParams.get("month") ?? "0");
    const year = parseInt(searchParams.get("year") ?? "0");
    const id = searchParams.get("id") ?? "";
    const tableId = searchParams.get("tableId") ?? "";
    
    if (id || year || month) {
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
    }
    
    if (tableId) {
      const data = await prisma.budgetPeriod.findFirst({
        where: {
          id: tableId,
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
    // Extract data from request body
    const { villageId, year, month, budgetItems = [], periodName } = body;
    // Validate required fields
    if (!villageId || !year || !month) {
      return NextResponse.json(
        { error: "Missing required fields: villageId, year, month" },
        { status: 400 }
      );
    }
    const data = await prisma.budgetPeriod.create({
      data: {
        year,
        month,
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

//update budget period
export async function UPDATE(request: NextRequest) {
  try {
    const body = await request.json();
    const { id, budgetItems = [] } = body;

    if (!id) {
      return NextResponse.json(
        { error: "Missing required field: id" },
        { status: 400 }
      );
      
    }

    const data = await prisma.budgetPeriod.update({
      where: { id },
      data: {
        budgetItems: {
          upsert: budgetItems.map((item: any) => ({
            where: { id: item.id || undefined },
            create: {
              budgetAmount: item.budgetAmount || 0,
              realization: item.realization || 0,
              mainCategoryId: item.mainCategoryId,
              subCategoryId: item.subCategoryId,
              description: item.description,
              orderNumber: item.orderNumber,
              actionCode: item.actionCode,
              itemCode: item.itemCode,
            },
            update: {
              budgetAmount: item.budgetAmount || 0,
              realization: item.realization || 0,
              mainCategoryId: item.mainCategoryId,
              subCategoryId: item.subCategoryId,
              description: item.description,
              orderNumber: item.orderNumber,
              actionCode: item.actionCode,
              itemCode: item.itemCode,
            },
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
    console.error("Error updating budget period:", error);
    return NextResponse.json(
      { error: "Failed to update budget data" },
      { status: 500 }
    );
  }
} 