import { Router } from "express";
import passport from "../config/passport";
import jwt from "jsonwebtoken";
import {
    register,
    login,
    getCurrentUser,
} from "../controllers/auth.controller";
import { authenticate } from "../middleware/auth.middleware";

const router = Router();

/**
 * Email Authentication
 */
router.post("/register", register);
router.post("/login", login);
router.get("/me", authenticate, getCurrentUser);

/**
 * Google OAuth Login
 */
router.get(
    "/google",
    passport.authenticate("google", {
        scope: ["profile", "email"],
        session: false,
    })
);

/**
 * Google OAuth Callback
 */
router.get(
    "/google/callback",
    passport.authenticate("google", {
        session: false,
        failureRedirect: "/login",
    }),
    (req, res) => {
        try {
            const user = req.user as { id: string };

            const token = jwt.sign(
                { userId: user.id },
                process.env.JWT_SECRET!,
                {
                    expiresIn: "7d",
                }
            );

            return res.redirect(
                `http://localhost:3000/auth/callback?token=${token}`
            );
        } catch (error) {
            console.error("Google auth failed:", error);

            return res.status(500).json({
                success: false,
                message: "Authentication failed",
            });
        }
    }
);

export default router;