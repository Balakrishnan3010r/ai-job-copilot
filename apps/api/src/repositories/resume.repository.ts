import prisma from "../config/prisma";


export const createResume = async (data: {
    userId: string;
    fileName: string;
    filePath: string;
}) => {
    return prisma.resume.create({ data });
};

export const findResumesByUserId = async (userId: string) => {
    return prisma.resume.findMany({
        where: { userId },
        orderBy: { createdAt: "desc" },
        include: {
            analyses: { orderBy: { createdAt: "desc" }, take: 1, select: { score: true } },
            coverLetters: { orderBy: { createdAt: "desc" }, take: 1, select: { skills: true } },
        },
    });
};

export const updateResumeParsedText = async (
    id: string,
    parsedText: string
) => {
    return prisma.resume.update({
        where: { id },
        data: { parsedText },
    });
};

export const findResumeById = async (id: string) => {
    return prisma.resume.findUnique({ where: { id } });
};

export const deleteResumeById = async (id: string) => {
    return prisma.resume.delete({ where: { id } });
};

