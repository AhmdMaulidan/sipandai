/*
  Warnings:

  - You are about to drop the column `orderNumber` on the `BudgetItem` table. All the data in the column will be lost.
  - You are about to alter the column `budgetAmount` on the `BudgetItem` table. The data in that column could be lost. The data in that column will be cast from `Decimal(15,2)` to `Integer`.
  - You are about to alter the column `realization` on the `BudgetItem` table. The data in that column could be lost. The data in that column will be cast from `Decimal(15,2)` to `Integer`.
  - You are about to drop the column `orderNumber` on the `MainCategory` table. All the data in the column will be lost.
  - You are about to drop the column `orderNumber` on the `SubCategory` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[budgetPeriodId,itemCode,mainCategoryId,subCategoryId]` on the table `BudgetItem` will be added. If there are existing duplicate values, this will fail.

*/
-- DropIndex
DROP INDEX "BudgetItem_budgetPeriodId_orderNumber_key";

-- AlterTable
ALTER TABLE "BudgetItem" DROP COLUMN "orderNumber",
ALTER COLUMN "budgetAmount" SET DEFAULT 0,
ALTER COLUMN "budgetAmount" SET DATA TYPE INTEGER,
ALTER COLUMN "realization" SET DEFAULT 0,
ALTER COLUMN "realization" SET DATA TYPE INTEGER;

-- AlterTable
ALTER TABLE "MainCategory" DROP COLUMN "orderNumber";

-- AlterTable
ALTER TABLE "SubCategory" DROP COLUMN "orderNumber";

-- CreateTable
CREATE TABLE "Laporan" (
    "id" TEXT NOT NULL,
    "villageId" TEXT NOT NULL,
    "periodName" TEXT NOT NULL,
    "year" INTEGER NOT NULL,
    "month" INTEGER,
    "title" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "isActive" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Laporan_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "_LaporanToUser" (
    "A" TEXT NOT NULL,
    "B" TEXT NOT NULL,

    CONSTRAINT "_LaporanToUser_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateIndex
CREATE UNIQUE INDEX "Laporan_villageId_periodName_key" ON "Laporan"("villageId", "periodName");

-- CreateIndex
CREATE INDEX "_LaporanToUser_B_index" ON "_LaporanToUser"("B");

-- CreateIndex
CREATE UNIQUE INDEX "BudgetItem_budgetPeriodId_itemCode_mainCategoryId_subCatego_key" ON "BudgetItem"("budgetPeriodId", "itemCode", "mainCategoryId", "subCategoryId");

-- AddForeignKey
ALTER TABLE "Laporan" ADD CONSTRAINT "Laporan_villageId_fkey" FOREIGN KEY ("villageId") REFERENCES "Village"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_LaporanToUser" ADD CONSTRAINT "_LaporanToUser_A_fkey" FOREIGN KEY ("A") REFERENCES "Laporan"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_LaporanToUser" ADD CONSTRAINT "_LaporanToUser_B_fkey" FOREIGN KEY ("B") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
