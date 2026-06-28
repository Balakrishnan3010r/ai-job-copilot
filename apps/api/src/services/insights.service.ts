import Groq from "groq-sdk";
import { withRetry } from "../utils/geminiRetry";

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

export const generateResumeInsights = async (resumeText: string) => {
    const prompt = `
Analyze this resume and give 3 short, actionable improvement tips.
Return ONLY valid JSON, no markdown:
{
  "headline": "<short headline, e.g. 'Optimize your resume for better results'>",
  "summary": "<1 sentence summary>",
  "tips": [
    { "title": "<short title>", "description": "<1 sentence>" }
  ]
}
Generate exactly 3 tips.

RESUME:
${resumeText}
`;
    const response = await withRetry(() =>
        groq.chat.completions.create({
            model: "llama-3.3-70b-versatile",
            messages: [{ role: "user", content: prompt }],
        })
    );
    const raw = response.choices[0]?.message?.content?.trim() ?? "";
    return JSON.parse(raw.replace(/```json|```/g, "").trim());
};