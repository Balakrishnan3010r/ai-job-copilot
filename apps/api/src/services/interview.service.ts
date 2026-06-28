import Groq from "groq-sdk";
import { withRetry } from "../utils/geminiRetry";

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

export const generateInterviewQuestions = async (
    resumeText: string,
    jobDescription: string,
    difficulty: string
): Promise<string> => {
    const prompt = `
Generate 10 interview questions based on the RESUME and JOB DESCRIPTION below.
Difficulty level: ${difficulty}.
Mix technical and behavioral questions relevant to the role.
Output as a numbered plain text list only. No markdown, no extra text.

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

    return response.choices[0]?.message?.content?.trim() ?? "";
};