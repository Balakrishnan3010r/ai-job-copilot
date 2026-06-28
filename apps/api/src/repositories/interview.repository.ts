import prisma from "../config/prisma";

export const createInterviewQuestionSet = async (data: {
    resumeId: string;
    jobDescription: string;
    difficulty: string;
    questions: string;
}) => {
    return prisma.interviewQuestionSet.create({ data });
};