import { Router } from "express";
import { authenticate } from "../middleware/auth.middleware";
import { createLetter } from "../controllers/coverletter.controller";
import { validateCreateLetter } from "../validators/coverletter.validator";

const router = Router();

router.post("/generate", authenticate, createLetter);
router.post("/generate", authenticate, validateCreateLetter, createLetter);

export default router;