import { Response } from "express";
import { AuthRequest } from "../middleware/auth.middleware";
import { uploadResumeService } from "../services/resume.service";
import {
    findResumesByUserId,
    findResumeById,
    deleteResumeById,
} from "../repositories/resume.repository";
import path from "path";

// Helper function to build a browser-accessible web URL from a file path
const getFileUrl = (req: AuthRequest, filePath: string): string => {
    // Extracts just the filename from the path (handles both Windows \ and Unix /)
    const baseName = path.basename(filePath);

    // Grabs your server host (e.g., localhost:5000) and matches the protocol (http/https)
    const protocol = req.protocol;
    const host = req.get("host");

    // Returns a beautiful link: http://localhost:5000/uploads/resumes/filename.pdf
    return `${protocol}://${host}/uploads/resumes/${baseName}`;
};

export const uploadResume = async (req: AuthRequest, res: Response) => {
    try {
        const userId = req.authUser?.userId;

        if (!userId) {
            return res.status(401).json({ error: "Unauthorized" });
        }

        if (!req.file) {
            return res.status(400).json({ error: "No file uploaded" });
        }

        const rawResume = await uploadResumeService(userId, req.file);

        // Map the data to include the clean web fileUrl property
        const resume = {
            ...rawResume,
            fileUrl: getFileUrl(req, rawResume.filePath),
        };

        return res.status(201).json({ resume });
    } catch (err: any) {
        console.error(err);
        return res.status(500).json({ error: "Internal server error" });
    }
};

export const listResumes = async (req: AuthRequest, res: Response) => {
    try {
        const userId = req.authUser?.userId;
        if (!userId) return res.status(401).json({ error: "Unauthorized" });

        const raw = await findResumesByUserId(userId);
        const resumes = raw.map((r) => ({
            id: r.id,
            fileName: r.fileName,
            createdAt: r.createdAt,
            parsedText: r.parsedText,
            latestScore: r.analyses[0]?.score ?? null,
            skills: (r.coverLetters[0]?.skills as string[]) ?? [],
        }));

        return res.status(200).json({ resumes });
    } catch (err: any) {
        console.error("List resumes failed:", err);
        return res.status(500).json({ error: "Internal server error" });
    }
};

export const deleteResume = async (req: AuthRequest, res: Response) => {
    try {
        const userId = req.authUser?.userId;
        if (!userId) return res.status(401).json({ error: "Unauthorized" });

        const id = req.params.id as string;
        const resume = await findResumeById(id);
        if (!resume || resume.userId !== userId) {
            return res.status(404).json({ error: "Resume not found" });
        }

        await deleteResumeById(id);

        return res.status(200).json({
            success: true,
            message: "Resume deleted successfully",
        });
    } catch (err: any) {
        console.error("Delete resume failed:", err);
        return res.status(500).json({ error: "Internal server error" });
    }
};