import Groq from "groq-sdk";
import { withRetry } from "../utils/geminiRetry";

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

interface ChecklistItem {
    label: string;
    passed: boolean;
}

interface ContentBreakdownItem {
    title: string;
    description: string;
    rating: "Excellent" | "Good" | "Needs Work";
}

interface CoverLetterResult {
    content: string;
    strengthScore: number;
    toneConfidence: number;
    checklist: ChecklistItem[];
    contentBreakdown: ContentBreakdownItem[];
}

export const generateCoverLetter = async (
    resumeText: string,
    jobDescription: string,
    companyName: string,
    tone: string,
    skills: string[]
): Promise<CoverLetterResult> => {
    const prompt = `
You are an expert cover letter writer and reviewer.

Write a professional cover letter based on the RESUME, JOB DESCRIPTION, COMPANY NAME, TONE, and KEY SKILLS below.
Then evaluate the letter you wrote.

Return ONLY valid JSON in this exact format, no markdown, no backticks, no extra text:
{
  "content": "<the full cover letter text, plain text with paragraph breaks as \\n\\n, no markdown>",
  "strengthScore": <number 0-100, overall letter quality and job match>,
  "toneConfidence": <number 0-100, how well the tone matches what was requested>,
  "checklist": [
    { "label": "Company Name included", "passed": <true/false> },
    { "label": "Role title matched", "passed": <true/false> },
    { "label": "Key skills highlighted", "passed": <true/false> },
    { "label": "Tone requirements met", "passed": <true/false> },
    { "label": "Call to action included", "passed": <true/false> }
  ],
  "contentBreakdown": [
    { "title": "Opening Strength", "description": "<1 sentence>", "rating": "<Excellent|Good|Needs Work>" },
    { "title": "Skills Match", "description": "<1 sentence>", "rating": "<Excellent|Good|Needs Work>" },
    { "title": "Experience Impact", "description": "<1 sentence>", "rating": "<Excellent|Good|Needs Work>" },
    { "title": "Closing & CTA", "description": "<1 sentence>", "rating": "<Excellent|Good|Needs Work>" }
  ]
}

COMPANY NAME: ${companyName}
TONE: ${tone}
KEY SKILLS TO HIGHLIGHT: ${skills.join(", ")}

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
        return JSON.parse(cleaned);
    } catch (err) {
        console.error("Failed to parse Groq response:", rawText);
        throw new Error("AI response was not valid JSON");
    }
};