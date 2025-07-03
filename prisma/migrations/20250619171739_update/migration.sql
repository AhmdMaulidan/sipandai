/*
  Warnings:

  - You are about to drop the `_LaporanToUser` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "_LaporanToUser" DROP CONSTRAINT "_LaporanToUser_A_fkey";

-- DropForeignKey
ALTER TABLE "_LaporanToUser" DROP CONSTRAINT "_LaporanToUser_B_fkey";

-- AlterTable
ALTER TABLE "Laporan" ADD COLUMN     "userId" TEXT;

-- DropTable
DROP TABLE "_LaporanToUser";

-- AddForeignKey
ALTER TABLE "Laporan" ADD CONSTRAINT "Laporan_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
