import { Router } from "express";
import { authenticate } from "../middleware/auth.middleware";
import { create, list, update, remove } from "../controllers/application.controller";

const router = Router();

router.post("/", authenticate, create);
router.get("/", authenticate, list);
router.put("/:id", authenticate, update);
router.delete("/:id", authenticate, remove);

export default router;