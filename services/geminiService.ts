import { GoogleGenAI, Type } from "@google/genai";
import { PromptImprovementResult } from "../types";

// Initialize Gemini API
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const improveUserPrompt = async (originalPrompt: string): Promise<PromptImprovementResult> => {
  try {
    const model = 'gemini-2.5-flash';

    const response = await ai.models.generateContent({
      model: model,
      contents: `You are an expert Prompt Engineer. Your task is to take a raw, potentially weak user prompt and rewrite it into a highly effective, professional prompt using best practices (specificity, persona, constraints, format).
      
      User's Original Prompt: "${originalPrompt}"
      
      Return the result in JSON format.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            improvedPrompt: {
              type: Type.STRING,
              description: "The rewritten, high-quality prompt.",
            },
            explanation: {
              type: Type.STRING,
              description: "A brief explanation of why this version is better.",
            },
            keyChanges: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "A list of 3-4 bullet points highlighting specific improvements made.",
            },
          },
          required: ["improvedPrompt", "explanation", "keyChanges"],
        },
      },
    });

    const text = response.text;
    if (!text) {
      throw new Error("No response from Gemini.");
    }

    return JSON.parse(text) as PromptImprovementResult;
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};
