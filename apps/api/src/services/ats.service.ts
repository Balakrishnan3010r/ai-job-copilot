import Groq from "groq-sdk";
import { withRetry } from "../utils/geminiRetry";

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

interface FeedbackItem {
    type: "success" | "info" | "skill" | "certification" | "improvement" | "warning";
    title: string;
    description: string;
}

interface AtsResult {
    score: number;
    status: string;
    wordCount: number;
    completeness: {
        languages: number;
        workExperience: number;
        education: number;
        skills: number;
    };
    feedbackItems: FeedbackItem[];
    proTip: string;
}

export const analyzeResumeAgainstJob = async (
    resumeText: string,
    jobDescription: string
): Promise<AtsResult> => {
    const wordCount = resumeText.trim().split(/\s+/).length;

    const prompt = `
You are an ATS (Applicant Tracking System) resume evaluator.

Compare the RESUME against the JOB DESCRIPTION below.

Return ONLY valid JSON in this exact format, with no markdown, no backticks, no extra text:
{
  "score": <number 0-100, overall match score>,
  "status": "<short status label, e.g. 'Excellent Match', 'Good Match', 'Needs Improvement'>",
  "completeness": {
    "languages": <number 0-100, how well languages/communication skills are presented>,
    "workExperience": <number 0-100, how relevant and detailed work experience is>,
    "education": <number 0-100, how well education section matches requirements>,
    "skills": <number 0-100, how well skills match job requirements>
  },
  "feedbackItems": [
    {
      "type": "success",
      "title": "<short title, e.g. 'Strong Match'>",
      "description": "<1-2 sentence description>"
    }
  ],
  "proTip": "<one concise actionable tip, 1-2 sentences>"
}

Generate exactly 6 feedbackItems. Use a mix of these types based on what's actually true for this resume: "success" (strong alignment), "info" (general alignment notes), "skill" (skills match), "certification" (certifications/credentials), "improvement" (something to add), "warning" (something missing or weak).

RESUME:
${resumeText}

JOB DESCRIPTION:
${jobDescription}
`;

    const response = await withRetry(() =>
        groq.chat.completions.create({
            model: "llama-3.3-70b-versatile",
            messages: [{ role: "user", content: prompt }],
        })
    );

    const rawText = response.choices[0]?.message?.content?.trim() ?? "";
    const cleaned = rawText.replace(/```json|```/g, "").trim();

    try {
        const parsed = JSON.parse(cleaned);
        return {
            score: parsed.score,
            status: parsed.status,
            wordCount,
            completeness: parsed.completeness,
            feedbackItems: parsed.feedbackItems,
            proTip: parsed.proTip,
        };
    } catch (err) {
        console.error("Failed to parse Groq response:", rawText);
        throw new Error("AI response was not valid JSON");
    }
};