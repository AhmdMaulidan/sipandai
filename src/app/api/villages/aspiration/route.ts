import { prisma } from "@/lib/db";
import { Aspiration } from "@prisma/client";
import { NextRequest, NextResponse } from "next/server";
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const villageId = searchParams.get("villageId");
    const status = searchParams.get("status");
    if(!villageId) {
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
    const { searchParams } = new URL(request.url);
    const body : Aspiration = await request.json();
    const { villageId, location , title, recomendation, userId} = body;
    if (!villageId || !location || !title || !recomendation || !userId) {
      return NextResponse.json(
        { error: "Missing required fields: villageId, location, title, recomendation, userId" },
        { status: 400 }
      );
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
  } catch (error) {
    console.error('Error creating aspirasi:', error);
    return NextResponse.json(
      { error: 'Failed to create     aspirasi data' },
      { status: 500 }
    );
  }
}
