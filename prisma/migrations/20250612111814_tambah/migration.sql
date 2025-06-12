/*
  Warnings:

  - Added the required column `VillageSlug` to the `VillageComment` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "VillageComment" ADD COLUMN     "VillageSlug" TEXT NOT NULL;

-- AddForeignKey
ALTER TABLE "VillageComment" ADD CONSTRAINT "VillageComment_VillageSlug_fkey" FOREIGN KEY ("VillageSlug") REFERENCES "Village"("slug") ON DELETE CASCADE ON UPDATE CASCADE;
