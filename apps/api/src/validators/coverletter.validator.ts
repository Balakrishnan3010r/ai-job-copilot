import { Request, Response, NextFunction } from "express";

export const validateCreateLetter = (req: Request, res: Response, next: NextFunction) => {
    const { resumeId, jobDescription, tone, companyName, skillsToHighlight } = req.body;

    if (!resumeId || typeof resumeId !== "string") {
        return res.status(400).json({ error: "resumeId must be a valid string" });
    }
    if (!jobDescription || typeof jobDescription !== "string") {
        return res.status(400).json({ error: "jobDescription must be a valid string" });
    }
    if (!tone || typeof tone !== "string") {
        return res.status(400).json({ error: "tone must be a valid string" });
    }
    if (!companyName || typeof companyName !== "string") {
        return res.status(400).json({ error: "companyName must be a valid string" });
    }
    if (skillsToHighlight && !Array.isArray(skillsToHighlight)) {
        return res.status(400).json({ error: "skillsToHighlight must be an array of strings" });
    }

    next();
};