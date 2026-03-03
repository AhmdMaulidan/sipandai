/*
  Warnings:

  - You are about to drop the column `status` on the `Sentiment` table. All the data in the column will be lost.
  - Made the column `semester` on table `BudgetPeriod` required. This step will fail if there are existing NULL values in that column.

*/
-- DropIndex
DROP INDEX "Sentiment_villageId_status_idx";

-- AlterTable
ALTER TABLE "BudgetPeriod" ALTER COLUMN "semester" SET NOT NULL;

-- AlterTable
ALTER TABLE "Sentiment" DROP COLUMN "status";
