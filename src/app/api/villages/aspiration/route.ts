import { prisma } from "@/lib/db";
import { Aspiration } from "@prisma/client";
import { NextRequest, NextResponse } from "next/server";
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const villageId = searchParams.get("villageId");
    const status = searchParams.get("status");
    if (!villageId) {
      return NextResponse.json(
        { error: "villageId is required" },
        { status: 400 }
      );
    }
    const data = await prisma.aspiration.findMany({
      where: {
        villageId: villageId,
        ...(status ? { status: status } : {})
      },
      orderBy: {
        createdAt: 'desc',
      },
      include: {
        village: {
          select: {
            villageName: true,
          },
        },
        user: {
          select: {
            name: true,
          }
        }
      },
    });
    return NextResponse.json({
      data,
    });
  } catch (error) {
    console.error('Error fetching aspirasi:', error);
    return NextResponse.json(
      { error: 'Failed to fetch aspirasi data' },
      { status: 500 }
    );
  }
}


export async function POST(request: NextRequest) {
  try {
    const body: any = await request.json();
    let { villageId, location, title, recomendation, userId, slug } = body;
    if (!location || !title || !recomendation || !userId) {
      return NextResponse.json(
        { error: "Missing required fields: villageId, location, title, recomendation, userId" },
        { status: 400 }
      );
    }
    if (!villageId) {
      {
        if (!slug) {
          return NextResponse.json(
            { error: "Missing required field: villageId or slug" },
            { status: 400 }
          );
        }
        const village = await prisma.village.findUnique({
          where: {
            slug: slug,
          },
        });
        if (!village) {
          return NextResponse.json(
            { error: "Village not found" },
            { status: 404 }
          );
        }
        villageId = village.id;
      }
      const data = await prisma.aspiration.create({
        data: {
          villageId: villageId,
          location: location,
          title: title,
          recomendation: recomendation,
          userId: userId,
        },
      });
      return NextResponse.json({
        data,
      });
    }
  } catch (error) {
    console.error('Error creating aspirasi:', error);
    return NextResponse.json(
      { error: 'Failed to create aspirasi data' , errorMessage: error instanceof Error ? error.message : "Unknown error"},
      { status: 500 }
    );
  }
}
