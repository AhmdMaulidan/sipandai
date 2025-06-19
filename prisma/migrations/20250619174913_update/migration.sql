/*
  Warnings:

  - You are about to drop the `_LaporanToVillage` table. If the table is not empty, all the data it contains will be lost.
  - Added the required column `villageId` to the `Laporan` table without a default value. This is not possible if the table is not empty.
  - Made the column `userId` on table `Laporan` required. This step will fail if there are existing NULL values in that column.

*/
-- DropForeignKey
ALTER TABLE "_LaporanToVillage" DROP CONSTRAINT "_LaporanToVillage_A_fkey";

-- DropForeignKey
ALTER TABLE "_LaporanToVillage" DROP CONSTRAINT "_LaporanToVillage_B_fkey";

-- DropIndex
DROP INDEX "BudgetItem_budgetPeriodId_itemCode_mainCategoryId_subCatego_key";

-- DropIndex
DROP INDEX "Laporan_year_month_key";

-- AlterTable
ALTER TABLE "Laporan" ADD COLUMN     "villageId" TEXT NOT NULL,
ALTER COLUMN "userId" SET NOT NULL;

-- DropTable
DROP TABLE "_LaporanToVillage";

-- AddForeignKey
ALTER TABLE "Laporan" ADD CONSTRAINT "Laporan_villageId_fkey" FOREIGN KEY ("villageId") REFERENCES "Village"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
