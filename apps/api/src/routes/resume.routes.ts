import { Router } from "express";
import path from "path";
import { uploadResume as uploadMiddleware } from "../middleware/upload.middleware";
import { uploadResume, listResumes, deleteResume } from "../controllers/resume.controller";
import { findResumeById } from "../repositories/resume.repository";
import { authenticate, AuthRequest } from "../middleware/auth.middleware";
import { Response } from "express";

const router = Router();

router.post("/upload", authenticate, uploadMiddleware.single("resume"), uploadResume);
router.get("/", authenticate, listResumes);
router.delete("/:id", authenticate, deleteResume);

router.get("/:id/download", async (req: any, res: Response) => {
    const token = (req.query.token as string) || req.headers.authorization?.split(" ")[1];
    if (!token) return res.status(401).json({ error: "Unauthorized" });

    try {
        const jwt = require("jsonwebtoken");
        const decoded = jwt.verify(token, process.env.JWT_SECRET!);
        const userId = decoded.userId;

        const id = req.params.id as string;
        const resume = await findResumeById(id);
        if (!resume || resume.userId !== userId) {
            return res.status(404).json({ error: "Not found" });
        }
        res.download(path.resolve(resume.filePath), resume.fileName);
    } catch {
        return res.status(401).json({ error: "Invalid token" });
    }
});

router.get("/:id/view", async (req: any, res: Response) => {
    const token = (req.query.token as string) || req.headers.authorization?.split(" ")[1];
    if (!token) return res.status(401).json({ error: "Unauthorized" });

    try {
        const jwt = require("jsonwebtoken");
        const decoded = jwt.verify(token, process.env.JWT_SECRET!);
        const userId = decoded.userId;

        const id = req.params.id as string;
        const resume = await findResumeById(id);
        if (!resume || resume.userId !== userId) {
            return res.status(404).json({ error: "Not found" });
        }

        res.setHeader("Content-Disposition", "inline");
        res.sendFile(path.resolve(resume.filePath));
    } catch {
        return res.status(401).json({ error: "Invalid token" });
    }
});
export default router;