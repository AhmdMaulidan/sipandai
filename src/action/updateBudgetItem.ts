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

export const updateBudgetItemDetails = async (budgetItems: any[]) => {
  try {
    const result = await prisma.$transaction(
      budgetItems.map(item =>
        prisma.budgetItem.update({
          where: { id: item.id },
          data: {
            itemCode: item.itemCode,
            description: item.description,
            budgetAmount: item.budgetAmount,
            realization: item.realization,
          }
        })
      )
    );
    return { success: true, data: result };
  } catch (error) {
    console.error("Error updating budget item details:", error);
    return { success: false, error: "Failed to update budget item details" };
  }
}

export const addBudgetItem = async ({
  budgetPeriodId,
  mainCategoryId,
  subCategoryId,
  itemCode,
  description,
}: {
  budgetPeriodId: string;
  mainCategoryId: string;
  subCategoryId: string | null;
  itemCode: string;
  description: string;
}) => {
  try {
    const result = await prisma.budgetItem.create({
      data: {
        budgetPeriodId,
        mainCategoryId,
        subCategoryId,
        itemCode,
        description,
        budgetAmount: 0,
        realization: 0,
      },
      include: {
        mainCategory: true,
        subCategory: true,
      },
    });
    const safeResult = JSON.parse(
      JSON.stringify(result, (key, value) =>
        typeof value === "bigint" ? value.toString() : value
      )
    );
    return { success: true, data: safeResult };
  } catch (error) {
    console.error("Error adding budget item:", error);
    return { success: false, error: "Failed to add budget item" };
  }
}

export const deleteBudgetItem = async (itemId: string) => {
  try {
    await prisma.budgetItem.delete({
      where: { id: itemId },
    });
    return { success: true };
  } catch (error) {
    console.error("Error deleting budget item:", error);
    return { success: false, error: "Failed to delete budget item" };
  }
}

export const deleteSubCategoryItems = async ({
  budgetPeriodId,
  subCategoryId,
}: {
  budgetPeriodId: string;
  subCategoryId: string;
}) => {
  try {
    await prisma.budgetItem.deleteMany({
      where: {
        budgetPeriodId,
        subCategoryId,
      },
    });
    return { success: true };
  } catch (error) {
    console.error("Error deleting subcategory items:", error);
    return { success: false, error: "Failed to delete subcategory items" };
  }
}

export const addSubCategory = async ({
  code,
  name,
  mainCategoryId,
  budgetPeriodId,
}: {
  code: string;
  name: string;
  mainCategoryId: string;
  budgetPeriodId: string;
}) => {
  try {
    // Check if subcategory with this code already exists
    const existing = await prisma.subCategory.findUnique({ where: { code } });
    let subCategory;
    if (existing) {
      subCategory = existing;
    } else {
      subCategory = await prisma.subCategory.create({
        data: { code, name, mainCategoryId },
      });
    }

    // Create a first budget item under this subcategory
    const firstItemCode = `${code}.1`;
    const budgetItem = await prisma.budgetItem.create({
      data: {
        budgetPeriodId,
        mainCategoryId,
        subCategoryId: subCategory.id,
        itemCode: firstItemCode,
        description: "Uraian Baru",
        budgetAmount: 0,
        realization: 0,
      },
      include: {
        mainCategory: true,
        subCategory: true,
      },
    });

    const safeResult = JSON.parse(
      JSON.stringify(budgetItem, (key, value) =>
        typeof value === "bigint" ? value.toString() : value
      )
    );

    return { success: true, data: safeResult, subCategory };
  } catch (error) {
    console.error("Error creating subcategory:", error);
    return { success: false, error: "Failed to create subcategory" };
  }
}

export const updateSubCategoryName = async ({
  subCategoryId,
  name,
}: {
  subCategoryId: string;
  name: string;
}) => {
  try {
    await prisma.subCategory.update({
      where: { id: subCategoryId },
      data: { name },
    });
    return { success: true };
  } catch (error) {
    console.error("Error updating subcategory name:", error);
    return { success: false, error: "Failed to update subcategory name" };
  }
}
