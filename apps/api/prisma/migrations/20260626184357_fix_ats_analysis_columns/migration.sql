/*
  Warnings:

  - You are about to drop the column `feedback` on the `AtsAnalysis` table. All the data in the column will be lost.
  - You are about to drop the column `feedbackCategories` on the `AtsAnalysis` table. All the data in the column will be lost.
  - Added the required column `feedbackItems` to the `AtsAnalysis` table without a default value. This is not possible if the table is not empty.
  - Added the required column `status` to the `AtsAnalysis` table without a default value. This is not possible if the table is not empty.
  - Made the column `completeness` on table `AtsAnalysis` required. This step will fail if there are existing NULL values in that column.
  - Made the column `proTip` on table `AtsAnalysis` required. This step will fail if there are existing NULL values in that column.
  - Made the column `wordCount` on table `AtsAnalysis` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
ALTER TABLE "AtsAnalysis" DROP COLUMN "feedback",
DROP COLUMN "feedbackCategories",
ADD COLUMN     "feedbackItems" JSONB NOT NULL,
ADD COLUMN     "status" TEXT NOT NULL,
ALTER COLUMN "completeness" SET NOT NULL,
ALTER COLUMN "proTip" SET NOT NULL,
ALTER COLUMN "wordCount" SET NOT NULL;
