import { GoogleGenAI, Type } from "@google/genai";
import { SlideData } from "../types";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const generatePresentationContent = async (topic: string): Promise<SlideData[]> => {
  if (!apiKey) {
    throw new Error("API Key is missing. Please check your environment configuration.");
  }

  const prompt = `
    Create a professional, engaging presentation about the history of AI.
    Topic focus: ${topic}.
    
    Generate 6 to 8 slides.
    Structure the response chronologically or thematically.
    
    Ensure the content is accurate and highlights key milestones (e.g., Turing Test, Dartmouth Workshop, Expert Systems, AI Winter, Deep Learning, Transformers, Generative AI).
    
    LANGUAGE REQUIREMENT: All content fields (title, subtitle, contentPoints, visualDescription, speakerNotes, yearRange) MUST be in Simplified Chinese (zh-CN).
    
    "visualDescription" should be a short, vivid description of an image that would represent this slide (e.g., "A vintage black and white photo of a mainframe computer" or "A futuristic glowing neural network visualization"), described in Chinese.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              subtitle: { type: Type.STRING },
              yearRange: { type: Type.STRING },
              contentPoints: {
                type: Type.ARRAY,
                items: { type: Type.STRING }
              },
              visualDescription: { type: Type.STRING },
              speakerNotes: { type: Type.STRING }
            },
            required: ["title", "contentPoints", "visualDescription", "speakerNotes"]
          }
        }
      }
    });

    if (response.text) {
      const data = JSON.parse(response.text) as SlideData[];
      return data;
    }
    
    throw new Error("No content generated");
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};