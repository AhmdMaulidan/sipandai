"use server";

import { prisma } from "@/lib/db";

export const updateBudgetItem = async (budgetItems: any[]) => {
  try {

    const result = await prisma.$transaction(
      budgetItems.map(item => 
        prisma.budgetItem.update({
          where: { id: item.id },
          data: {
            budgetAmount: item.budgetAmount,
            realization: item.realization
          }
        })
      )
    );
    
    return {
      success: true,
      data: result
    };
  } catch (error) {
    console.error("Error updating budget items:", error);
    return {
      success: false,
      error: "Failed to update budget items"
    };
  }
}

export const finalizeBudget = async ({ budgetPeriodId }: { budgetPeriodId: string }) => {
  try {
    const result = await prisma.budgetPeriod.update({
      where: { id: budgetPeriodId },
      data: { isActive : true }
    });
    return {
      success: true,
      data: result
    };
  }catch (error) {
    console.error("Error updating budget items:", error);
    return {
      success: false,
      error: "Failed to update budget items"
    };
  }

}
