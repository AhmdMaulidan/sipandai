
"use server";

import { prisma } from "@/lib/db";
import { revalidatePath } from "next/cache";

export async function postComment({
  text,
  userId,
  villageSlug,
}: {
  text: string;
  userId: string;
  villageSlug: string;
}) {
  try {
    await prisma.villageComment.create({
      data: {
        text,
        userId,
        VillageSlug: villageSlug,
      },
    });

    // Revalidate path to show new comment
    revalidatePath(`/village/${villageSlug}`);

    return { success: true };
  } catch (err) {
    console.error(err);
    return { success: false, message: "Gagal menambahkan komentar." };
  }
}