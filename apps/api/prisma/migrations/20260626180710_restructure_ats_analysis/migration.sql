-- AlterTable
ALTER TABLE "AtsAnalysis" ADD COLUMN     "completeness" JSONB,
ADD COLUMN     "feedbackCategories" JSONB,
ADD COLUMN     "proTip" TEXT,
ADD COLUMN     "wordCount" INTEGER;
