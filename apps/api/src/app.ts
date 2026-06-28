import express from "express";
import cors from "cors";
import path from "path"; // 📍 Added path utility
import authRoutes from "./routes/auth.routes";
import resumeRoutes from "./routes/resume.routes";
import atsRoutes from "./routes/ats.routes";
import coverLetterRoutes from "./routes/coverletter.routes";
import interviewRoutes from "./routes/interview.routes";
import applicationRoutes from "./routes/application.routes";
import insightsRoutes from "./routes/insights.routes";

const app = express();

app.use(cors());
app.use(express.json());

// 📍 Serve the uploads folder statically so the browser can load the PDF files
// This accurately targets the root "uploads" folder relative to your compiled "src" folder location
app.use("/uploads", express.static(path.join(__dirname, "../uploads")));

app.get("/", (_req, res) => {
    res.json({
        message: "🚀 AI Job Copilot API is running",
    });
});

app.use("/api/auth", authRoutes);
app.use("/api/resume", resumeRoutes);
app.use("/api/ats", atsRoutes);
app.use("/api/cover-letter", coverLetterRoutes);
app.use("/api/interview", interviewRoutes);
app.use("/api/applications", applicationRoutes);
app.use("/api/insights", insightsRoutes);

export default app;