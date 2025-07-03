/*
  Warnings:

  - Added the required column `MainCategory` to the `Laporan` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Laporan" ADD COLUMN     "MainCategory" TEXT NOT NULL;
