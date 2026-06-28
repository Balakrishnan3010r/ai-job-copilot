import prisma from "../config/prisma";

export const createCoverLetter = async (data: {
    resumeId: string;
    jobDescription: string;
    companyName: string;
    tone: string;
    skills: object;
    content: string;
    strengthScore: number;
    toneConfidence: number;
    checklist: object;
    contentBreakdown: object;
}) => {
    return prisma.coverLetter.create({ data });
};

/**
 * Find a cover letter by its unique Database ID
 */
export const findCoverLetterById = async (id: string) => {
    return prisma.coverLetter.findUnique({
        where: { id }
    });
};

/**
 * Update an existing cover letter text or its metrics layout
 * All properties are optional so the frontend can partially patch values safely
 */
export const updateCoverLetter = async (
    id: string,
    data: {
        content?: string;
        strengthScore?: number;
        toneConfidence?: number;
        checklist?: object;
        contentBreakdown?: object;
    }
) => {
    return prisma.coverLetter.update({
        where: { id },
        data
    });
};