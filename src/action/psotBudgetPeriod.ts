"use server";

import { prisma } from "@/lib/db";
import { revalidatePath } from "next/cache";

export async function postBudgetPeriod({
  periodName,
  year,
  month,
  villageSlug,
}: {
  periodName: string;
  villageSlug: string;
  year: number;
  month: number;
}) {
  try {
    await prisma.budgetPeriod.create({
      data: {
        periodName,
        year,
        month,
        village: {
          connect: {
            slug: villageSlug,
          },
        },
      },
    });
    revalidatePath(`/village/${villageSlug}`);

    return { success: true };
  } catch (err) {
    console.error(err);
    return { success: false, message: "Gagal menambahkan komentar." };
  }
}
