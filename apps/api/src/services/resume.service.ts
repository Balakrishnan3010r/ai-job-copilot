import { createResume, updateResumeParsedText } from "../repositories/resume.repository";
import { extractTextFromFile } from "../utils/resumeParser";

export const uploadResumeService = async (
    userId: string,
    file: Express.Multer.File
) => {
    // 1. Save file metadata to DB first
    const resume = await createResume({
        userId,
        fileName: file.originalname,
        filePath: file.path,
    });

    // 2. Try to extract text from the uploaded file
    try {
        const parsedText = await extractTextFromFile(file.path, file.mimetype);
        const updatedResume = await updateResumeParsedText(resume.id, parsedText);
        return updatedResume;
    } catch (err) {
        console.error("Resume parsing failed:", err);
        // Return the resume even if parsing failed — upload itself succeeded
        return resume;
    }
};