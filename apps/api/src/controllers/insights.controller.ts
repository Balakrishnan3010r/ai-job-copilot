import { Response } from "express";
import { AuthRequest } from "../middleware/auth.middleware";
import { findResumesByUserId } from "../repositories/resume.repository";
import { generateResumeInsights } from "../services/insights.service";

export const getInsights = async (req: AuthRequest, res: Response) => {
    try {
        const userId = req.authUser?.userId;
        if (!userId) return res.status(401).json({ error: "Unauthorized" });

        const resumes = await findResumesByUserId(userId);
        const latest = resumes[0];
        if (!latest?.parsedText) {
            return res.status(200).json({ insights: null });
        }

        const insights = await generateResumeInsights(latest.parsedText);
        return res.status(200).json({ insights });
    } catch (err: any) {
        console.error("Get insights failed:", err);
        return res.status(500).json({ error: "Internal server error" });
    }
};