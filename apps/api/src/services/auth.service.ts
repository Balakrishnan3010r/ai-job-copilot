
import bcrypt from "bcrypt";
import { userRepository } from "../repositories/user.repository";

export const authService = {
    async register(
        name: string,
        email: string,
        password: string
    ) {
        const existingUser =
            await userRepository.findByEmail(email);

        if (existingUser) {
            throw new Error("User already exists");
        }

        const hashedPassword =
            await bcrypt.hash(password, 10);

        const user = await userRepository.create(
            name,
            email,
            hashedPassword
        );

        const { password: _, ...safeUser } = user;

        return safeUser;
    },

    async login(
        email: string,
        password: string
    ) {
        const user =
            await userRepository.findByEmail(email);

        if (!user) {
            throw new Error("Invalid credentials");
        }

        if (!user.password) {
            throw new Error(
                "This account does not have a password. Please sign in with Google."
            );
        }

        const isPasswordValid =
            await bcrypt.compare(
                password,
                user.password
            );

        if (!isPasswordValid) {
            throw new Error("Invalid credentials");
        }

        return user;
    },

    async getCurrentUser(userId: string) {
        const user =
            await userRepository.findById(userId);

        if (!user) {
            throw new Error("User not found");
        }

        const { password: _, ...safeUser } = user;

        return safeUser;
    },
};

