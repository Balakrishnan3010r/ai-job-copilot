import { Router } from "express";
import { authenticate } from "../middleware/auth.middleware";
import { getInsights } from "../controllers/insights.controller";

const router = Router();
router.get("/", authenticate, getInsights);

export default router;