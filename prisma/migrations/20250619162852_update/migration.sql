/*
  Warnings:

  - You are about to drop the column `MainCategory` on the `Laporan` table. All the data in the column will be lost.
  - Added the required column `mainCategory` to the `Laporan` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Laporan" DROP COLUMN "MainCategory",
ADD COLUMN     "mainCategory" TEXT NOT NULL;
