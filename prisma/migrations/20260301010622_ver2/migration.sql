-- CreateEnum
CREATE TYPE "ReportStatus" AS ENUM ('PENDING', 'APPROVED', 'REJECTED');

-- AlterTable
ALTER TABLE "BudgetItem" ALTER COLUMN "budgetAmount" SET DATA TYPE BIGINT,
ALTER COLUMN "realization" SET DATA TYPE BIGINT;

-- AlterTable
ALTER TABLE "Laporan" ADD COLUMN     "target" TEXT NOT NULL DEFAULT 'all';

-- AlterTable
ALTER TABLE "Village" ADD COLUMN     "aiRecomendation" TEXT;

-- CreateTable
CREATE TABLE "Aspiration" (
    "id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "recomendation" TEXT NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'sedang diproses',
    "location" TEXT NOT NULL,
    "villageId" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Aspiration_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Sentiment" (
    "id" TEXT NOT NULL,
    "topic" TEXT NOT NULL,
    "score" DOUBLE PRECISION NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "status" BOOLEAN NOT NULL DEFAULT true,
    "villageId" TEXT NOT NULL,

    CONSTRAINT "Sentiment_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "FileMetadata" (
    "id" TEXT NOT NULL,
    "file_name" TEXT NOT NULL,
    "file_size" BIGINT NOT NULL,
    "file_type" TEXT NOT NULL,
    "file_url" TEXT NOT NULL,
    "uploaded_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "laporanId" TEXT,

    CONSTRAINT "FileMetadata_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "Aspiration_villageId_status_idx" ON "Aspiration"("villageId", "status");

-- CreateIndex
CREATE INDEX "Sentiment_villageId_status_idx" ON "Sentiment"("villageId", "status");

-- CreateIndex
CREATE INDEX "FileMetadata_laporanId_idx" ON "FileMetadata"("laporanId");

-- CreateIndex
CREATE INDEX "BudgetItem_budgetPeriodId_idx" ON "BudgetItem"("budgetPeriodId");

-- CreateIndex
CREATE INDEX "BudgetItem_mainCategoryId_idx" ON "BudgetItem"("mainCategoryId");

-- CreateIndex
CREATE INDEX "Laporan_villageId_status_idx" ON "Laporan"("villageId", "status");

-- CreateIndex
CREATE INDEX "Laporan_userId_idx" ON "Laporan"("userId");

-- AddForeignKey
ALTER TABLE "Aspiration" ADD CONSTRAINT "Aspiration_villageId_fkey" FOREIGN KEY ("villageId") REFERENCES "Village"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Aspiration" ADD CONSTRAINT "Aspiration_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Sentiment" ADD CONSTRAINT "Sentiment_villageId_fkey" FOREIGN KEY ("villageId") REFERENCES "Village"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "FileMetadata" ADD CONSTRAINT "FileMetadata_laporanId_fkey" FOREIGN KEY ("laporanId") REFERENCES "Laporan"("id") ON DELETE CASCADE ON UPDATE CASCADE;
