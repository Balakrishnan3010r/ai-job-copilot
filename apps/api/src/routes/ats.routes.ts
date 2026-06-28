import { Router } from "express";
import { authenticate } from "../middleware/auth.middleware";
import { analyzeResume, getAnalysisHistory } from "../controllers/ats.controller";

const router = Router();

router.post("/analyze", authenticate, analyzeResume);
router.get("/history/:resumeId", authenticate, getAnalysisHistory);

export default router;