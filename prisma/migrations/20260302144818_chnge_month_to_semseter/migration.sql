/*
  Warnings:

  - You are about to drop the column `month` on the `BudgetPeriod` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "BudgetPeriod" DROP COLUMN "month",
ADD COLUMN     "semester" INTEGER;
