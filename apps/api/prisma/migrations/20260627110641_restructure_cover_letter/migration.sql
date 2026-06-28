/*
  Warnings:

  - Added the required column `checklist` to the `CoverLetter` table without a default value. This is not possible if the table is not empty.
  - Added the required column `companyName` to the `CoverLetter` table without a default value. This is not possible if the table is not empty.
  - Added the required column `contentBreakdown` to the `CoverLetter` table without a default value. This is not possible if the table is not empty.
  - Added the required column `skills` to the `CoverLetter` table without a default value. This is not possible if the table is not empty.
  - Added the required column `strengthScore` to the `CoverLetter` table without a default value. This is not possible if the table is not empty.
  - Added the required column `toneConfidence` to the `CoverLetter` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "CoverLetter" ADD COLUMN     "checklist" JSONB NOT NULL,
ADD COLUMN     "companyName" TEXT NOT NULL,
ADD COLUMN     "contentBreakdown" JSONB NOT NULL,
ADD COLUMN     "skills" JSONB NOT NULL,
ADD COLUMN     "strengthScore" INTEGER NOT NULL,
ADD COLUMN     "toneConfidence" INTEGER NOT NULL;
