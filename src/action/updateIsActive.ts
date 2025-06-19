"use server";

import { prisma } from "@/lib/db";
import { revalidatePath } from "next/cache";

export const updateIsActive = async (item: any) => {
  await prisma.budgetPeriod.update({
    where: { id: item.id },
    data: { isActive: true   },
  });
  console.log("Updated isActive to true for budget period with ID:", item.villageSlug);
  revalidatePath(`/village/${item.villageSlug}`);
};
