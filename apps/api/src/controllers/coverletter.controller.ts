import { Response } from "express";
import { AuthRequest } from "../middleware/auth.middleware";
import { findResumeById } from "../repositories/resume.repository";
import { generateCoverLetter } from "../services/coverletter.service";
import { createCoverLetter } from "../repositories/coverletter.repository";

export const createLetter = async (req: AuthRequest, res: Response) => {
    try {
        const userId = req.authUser?.userId;
        if (!userId) return res.status(401).json({ error: "Unauthorized" });

        const { resumeId, jobDescription, companyName, tone, skills } = req.body;

        if (!resumeId || !jobDescription || !companyName || !tone || !skills) {
            return res.status(400).json({
                error: "resumeId, jobDescription, companyName, tone, and skills are required",
            });
        }

        const resume = await findResumeById(resumeId);
        if (!resume || resume.userId !== userId) {
            return res.status(404).json({ error: "Resume not found" });
        }
        if (!resume.parsedText) {
            return res.status(400).json({ error: "Resume has no parsed text" });
        }

        const result = await generateCoverLetter(
            resume.parsedText,
            jobDescription,
            companyName,
            tone,
            skills
        );

        const letter = await createCoverLetter({
            resumeId,
            jobDescription,
            companyName,
            tone,
            skills,
            content: result.content,
            strengthScore: result.strengthScore,
            toneConfidence: result.toneConfidence,
            checklist: result.checklist,
            contentBreakdown: result.contentBreakdown,
        });

        return res.status(201).json({ letter });
    } catch (err: any) {
        console.error("Cover letter generation failed:", err);
        return res.status(500).json({ error: "Internal server error" });
    }
};