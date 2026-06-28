import prisma from "../config/prisma";

export const userRepository = {
    async findByEmail(email: string) {
        return prisma.user.findUnique({
            where: {
                email,
            },
        });
    },
    async findById(id: string) {
        return prisma.user.findUnique({
            where: {
                id,
            },
        });
    },

    async create(
        name: string,
        email: string,
        password: string
    ) {
        return prisma.user.create({
            data: {
                name,
                email,
                password,
            },
        });
    },
};