/*
  Warnings:

  - You are about to drop the column `isActive` on the `Laporan` table. All the data in the column will be lost.
  - You are about to drop the column `periodName` on the `Laporan` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[villageId,year,month]` on the table `Laporan` will be added. If there are existing duplicate values, this will fail.

*/
-- DropIndex
DROP INDEX "Laporan_villageId_periodName_key";

-- AlterTable
ALTER TABLE "Laporan" DROP COLUMN "isActive",
DROP COLUMN "periodName",
ADD COLUMN     "status" TEXT NOT NULL DEFAULT 'sedang diproses';

-- CreateIndex
CREATE UNIQUE INDEX "Laporan_villageId_year_month_key" ON "Laporan"("villageId", "year", "month");
