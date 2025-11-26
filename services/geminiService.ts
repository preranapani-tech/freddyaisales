import { GoogleGenAI } from "@google/genai";
import { CONTEXT_STRING } from '../constants';

const apiKey = process.env.API_KEY;
// Initialize securely - assumes environment variable is present
const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;

export const generateSalesContent = async (userPrompt: string): Promise<string> => {
    if (!ai) {
        return "API Key is missing. Please configure your environment variables.";
    }

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: `${CONTEXT_STRING}\n\nUSER QUERY: ${userPrompt}`,
        });

        return response.text || "No response generated.";
    } catch (error: any) {
        console.error("Gemini API Error:", error);
        return `Error: ${error.message || "Unknown error occurred"}`;
    }
};

export const generateEmailDraft = async (pillarTitle: string, points: string[]): Promise<string> => {
    const prompt = `Draft a cold email to a VP of Support focusing on the "${pillarTitle}" pillar. Mention these points: ${points.join(', ')}. Keep it casual but professional.`;
    return generateSalesContent(prompt);
};