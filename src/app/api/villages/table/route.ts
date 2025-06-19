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

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // Extract data from request body
    const { villageId, year, month, budgetItems = [], periodName } = body;

    // Validate required fields
    if (!villageId || !year || !month) {
      return NextResponse.json(
        { error: 'Missing required fields: villageId, year, month' },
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
            id: villageId
          }
        },
        budgetItems: {
          create: budgetItems.map((item: any) => ({
            amount: item.amount,
            mainCategoryId: item.mainCategoryId,
            subCategoryId: item.subCategoryId,
            description: item.description
          }))
        }
      },
      include: {
        budgetItems: {
          include: {
            mainCategory: true,
            subCategory: true,
          }
        }
      }
    });
    
    return NextResponse.json({ data });
    
  } catch (error) {
    console.error('Error creating budget period:', error);
    return NextResponse.json(
      { error: 'Failed to create budget data' },
      { status: 500 }
    );
  }
}
