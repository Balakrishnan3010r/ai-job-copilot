import fs from "fs";
import mammoth from "mammoth";

const { PDFParse } = require("pdf-parse");

export const extractTextFromFile = async (
    filePath: string,
    mimeType: string
): Promise<string> => {
    const buffer = fs.readFileSync(filePath);

    if (mimeType === "application/pdf") {
        const parser = new PDFParse({ data: buffer });
        const result = await parser.getText();
        return result.text;
    }

    if (
        mimeType ===
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
    ) {
        const result = await mammoth.extractRawText({ buffer });
        return result.value;
    }

    throw new Error("Unsupported file type for parsing");
};