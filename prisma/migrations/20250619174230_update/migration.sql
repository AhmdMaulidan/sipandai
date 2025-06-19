/*
  Warnings:

  - You are about to drop the column `villageId` on the `Laporan` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[year,month]` on the table `Laporan` will be added. If there are existing duplicate values, this will fail.

*/
-- DropForeignKey
ALTER TABLE "Laporan" DROP CONSTRAINT "Laporan_villageId_fkey";

-- DropIndex
DROP INDEX "Laporan_villageId_year_month_key";

-- AlterTable
ALTER TABLE "Laporan" DROP COLUMN "villageId";

-- CreateTable
CREATE TABLE "_LaporanToVillage" (
    "A" TEXT NOT NULL,
    "B" TEXT NOT NULL,

    CONSTRAINT "_LaporanToVillage_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateIndex
CREATE INDEX "_LaporanToVillage_B_index" ON "_LaporanToVillage"("B");

-- CreateIndex
CREATE UNIQUE INDEX "Laporan_year_month_key" ON "Laporan"("year", "month");

-- AddForeignKey
ALTER TABLE "_LaporanToVillage" ADD CONSTRAINT "_LaporanToVillage_A_fkey" FOREIGN KEY ("A") REFERENCES "Laporan"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_LaporanToVillage" ADD CONSTRAINT "_LaporanToVillage_B_fkey" FOREIGN KEY ("B") REFERENCES "Village"("id") ON DELETE CASCADE ON UPDATE CASCADE;
