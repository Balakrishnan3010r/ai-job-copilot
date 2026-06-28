import prisma from "../config/prisma";

export const createAtsAnalysis = async (data: {
    resumeId: string;
    jobDescription: string;
    score: number;
    status: string;
    wordCount: number;
    completeness: object;
    feedbackItems: object;
    proTip: string;
}) => {
    return prisma.atsAnalysis.create({ data });
};

export const findAnalysesByResumeId = async (resumeId: string) => {
    return prisma.atsAnalysis.findMany({
        where: { resumeId },
        orderBy: { createdAt: "desc" },
    });
};