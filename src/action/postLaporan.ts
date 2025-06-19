"use server";

import { prisma } from "@/lib/db";
import { revalidatePath } from "next/cache";

export async function postLaporan({
  year,
  month,
  villageSlug,
  description,
  mainCategory,
  title,
  userId
}: {
  description: string;
  mainCategory: string;
  title: string;
  villageSlug: string;
  year: number;
  month: number;
  userId : string;
}) {
  try {
    const village = await prisma.village.findFirst({
        where:{
            slug: villageSlug
        },
        select:{
            id: true
        }
    })

    if(!village){
        throw new Error("village not found");
    }
    await prisma.laporan.create({
      data: {
        year,
        month,
        description,
        mainCategory: mainCategory,
        title,
        userId,
        villageId : village?.id
          
      },
    });
    console.log("Laporan created successfully for village:", villageSlug);
    revalidatePath(`/village/${villageSlug}`);

    return { success: true };
  } catch (err) {
    console.error(err);
    return { success: false, message: "Gagal menambahkan komentar." + err};
  }
}
