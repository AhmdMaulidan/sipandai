"use server";

import { prisma } from "@/lib/db";
import { revalidatePath } from "next/cache";

export const deleteBudgetPeriod = async (id: string, villageSlug: string) => {
  try {
    const budgetPeriod = await prisma.budgetPeriod.delete({
      where: { id },
    });
    revalidatePath(`/village/${villageSlug}`);
    return { success: true, data: budgetPeriod };
  } catch (error) {
    console.error("Error deleting budget period:", error);
    return { success: false, error: "Failed to delete budget period" };
  }
};