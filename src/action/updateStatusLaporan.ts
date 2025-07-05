"use server";

import { prisma } from "@/lib/db";

export const updateStatusLaporan = async (laporanItems: any[]) => {
  try {

    const result = await prisma.$transaction(
      laporanItems.map(item => 
        prisma.laporan.update({
          where: { id: item.id },
          data: {
            status: item.status
          }
        })
      )
    );
    
    return {
      success: true,
      data: result
    };
  } catch (error) {
    console.error("Error updating laporan items:", error);
    return {
      success: false,
      error: "Failed to update laporan items"
    };
  }
}
