import prisma from "../config/prisma";

export const createApplication = async (data: {
    userId: string;
    company: string;
    role: string;
    status?: string;
    jobLink?: string;
    notes?: string;
    resumeId?: string;
}) => {
    return prisma.jobApplication.create({ data });
};

export const findApplicationsByUserId = async (userId: string) => {
    return prisma.jobApplication.findMany({
        where: { userId },
        orderBy: { appliedAt: "desc" },
    });
};

export const findApplicationById = async (id: string) => {
    return prisma.jobApplication.findUnique({ where: { id } });
};

export const updateApplication = async (
    id: string,
    data: Partial<{
        company: string;
        role: string;
        status: string;
        jobLink: string;
        notes: string;
    }>
) => {
    return prisma.jobApplication.update({ where: { id }, data });
};

export const deleteApplication = async (id: string) => {
    return prisma.jobApplication.delete({ where: { id } });
};