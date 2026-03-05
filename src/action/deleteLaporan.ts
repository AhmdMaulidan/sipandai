"use server";

import { prisma } from "@/lib/db";
import { revalidatePath } from "next/cache";

export const deleteLaporan = async (id: string) => {
  try {
    await prisma.laporan.delete({
      where: { id },
    });
    // Revalidation happens at the page level usually, but we can do a general revalidate
    revalidatePath("/laporan");
    revalidatePath("/reports");
    return { success: true };
  } catch (error) {
    console.error("Error deleting laporan:", error);
    return { success: false, error: "Failed to delete laporan" };
  }
};
