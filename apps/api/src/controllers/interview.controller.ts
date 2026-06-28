import { Response } from "express";
import { AuthRequest } from "../middleware/auth.middleware";
import { findResumeById } from "../repositories/resume.repository";
import { generateInterviewQuestions } from "../services/interview.service";
import { createInterviewQuestionSet } from "../repositories/interview.repository";

export const createQuestions = async (req: AuthRequest, res: Response) => {
    try {
        const userId = req.authUser?.userId;
        const { resumeId, jobDescription, difficulty } = req.body;

        if (!userId) return res.status(401).json({ error: "Unauthorized" });
        if (!resumeId || !jobDescription || !difficulty) {
            return res.status(400).json({ error: "resumeId, jobDescription, difficulty are required" });
        }

        const resume = await findResumeById(resumeId);
        if (!resume || resume.userId !== userId) {
            return res.status(404).json({ error: "Resume not found" });
        }
        if (!resume.parsedText) {
            return res.status(400).json({ error: "Resume has no parsed text" });
        }

        const questions = await generateInterviewQuestions(resume.parsedText, jobDescription, difficulty);

        const set = await createInterviewQuestionSet({ resumeId, jobDescription, difficulty, questions });

        return res.status(201).json({ set });
    } catch (err: any) {
        console.error("Interview question generation failed:", err);
        return res.status(500).json({ error: "Internal server error" });
    }
};