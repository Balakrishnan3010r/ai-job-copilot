import { Response } from "express";
import { AuthRequest } from "../middleware/auth.middleware";
import { findResumeById } from "../repositories/resume.repository";
import { analyzeResumeAgainstJob } from "../services/ats.service";
import { createAtsAnalysis, findAnalysesByResumeId } from "../repositories/ats.repository";

export const analyzeResume = async (req: AuthRequest, res: Response) => {
    try {
        const userId = req.authUser?.userId;
        const { resumeId, jobDescription } = req.body;

        if (!userId) {
            return res.status(401).json({ error: "Unauthorized" });
        }

        if (!resumeId || !jobDescription) {
            return res
                .status(400)
                .json({ error: "resumeId and jobDescription are required" });
        }

        const resume = await findResumeById(resumeId);

        if (!resume || resume.userId !== userId) {
            return res.status(404).json({ error: "Resume not found" });
        }

        if (!resume.parsedText) {
            return res
                .status(400)
                .json({ error: "Resume has no parsed text available" });
        }

        const result = await analyzeResumeAgainstJob(resume.parsedText, jobDescription);

        const analysis = await createAtsAnalysis({
            resumeId,
            jobDescription,
            score: result.score,
            status: result.status,
            wordCount: result.wordCount,
            completeness: result.completeness,
            feedbackItems: result.feedbackItems,
            proTip: result.proTip,
        });

        return res.status(201).json({ analysis });
    } catch (err: any) {
        console.error("ATS analysis failed:", err);
        return res.status(500).json({ error: "Internal server error" });
    }
};

export const getAnalysisHistory = async (req: AuthRequest, res: Response) => {
    try {
        const userId = req.authUser?.userId;
        const resumeId = req.params.resumeId as string;

        if (!userId) return res.status(401).json({ error: "Unauthorized" });

        const resume = await findResumeById(resumeId);
        if (!resume || resume.userId !== userId) {
            return res.status(404).json({ error: "Resume not found" });
        }

        const analyses = await findAnalysesByResumeId(resumeId);
        return res.status(200).json({ analyses });
    } catch (err: any) {
        console.error("Get analysis history failed:", err);
        return res.status(500).json({ error: "Internal server error" });
    }
};