import { Response } from "express";
import { AuthRequest } from "../middleware/auth.middleware";
import {
    createApplication,
    findApplicationsByUserId,
    findApplicationById,
    updateApplication,
    deleteApplication,
} from "../repositories/application.repository";

export const create = async (req: AuthRequest, res: Response) => {
    try {
        const userId = req.authUser?.userId;
        if (!userId) return res.status(401).json({ error: "Unauthorized" });

        const { company, role, status, jobLink, notes, resumeId } = req.body;
        if (!company || !role) {
            return res.status(400).json({ error: "company and role are required" });
        }

        const application = await createApplication({
            userId,
            company,
            role,
            status,
            jobLink,
            notes,
            resumeId,
        });

        return res.status(201).json({ application });
    } catch (err: any) {
        console.error("Create application failed:", err);
        return res.status(500).json({ error: "Internal server error" });
    }
};

export const list = async (req: AuthRequest, res: Response) => {
    try {
        const userId = req.authUser?.userId;
        if (!userId) return res.status(401).json({ error: "Unauthorized" });

        const applications = await findApplicationsByUserId(userId);
        return res.status(200).json({ applications });
    } catch (err: any) {
        console.error("List applications failed:", err);
        return res.status(500).json({ error: "Internal server error" });
    }
};

export const update = async (req: AuthRequest, res: Response) => {
    try {
        const userId = req.authUser?.userId;
        if (!userId) return res.status(401).json({ error: "Unauthorized" });

        const id: string = req.params.id as string;
        const existing = await findApplicationById(id);
        if (!existing || existing.userId !== userId) {
            return res.status(404).json({ error: "Application not found" });
        }

        const { company, role, status, jobLink, notes } = req.body;
        const updated = await updateApplication(id, { company, role, status, jobLink, notes });

        return res.status(200).json({ application: updated });
    } catch (err: any) {
        console.error("Update application failed:", err);
        return res.status(500).json({ error: "Internal server error" });
    }
};

export const remove = async (req: AuthRequest, res: Response) => {
    try {
        const userId = req.authUser?.userId;
        if (!userId) return res.status(401).json({ error: "Unauthorized" });

        const id: string = req.params.id as string;
        const existing = await findApplicationById(id);
        if (!existing || existing.userId !== userId) {
            return res.status(404).json({ error: "Application not found" });
        }

        await deleteApplication(id);
        return res.status(200).json({
            success: true,
            message: "Application deleted successfully",
        });
    } catch (err: any) {
        console.error("Delete application failed:", err);
        return res.status(500).json({ error: "Internal server error" });
    }
};