
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || "" });

export async function polishBulletPoint(text: string): Promise<string> {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `You are a world-class resume expert. Enhance the following resume bullet point to be more professional, action-oriented, and impactful. Use strong action verbs and include metrics if possible (even if you have to guess realistic ones, as I can edit them later). 
      Keep it to one single bullet point.
      
      Original: ${text}`,
      config: {
        temperature: 0.7,
        topP: 0.95,
      }
    });

    return response.text.trim().replace(/^[\*\-\•]\s*/, "");
  } catch (error) {
    console.error("Gemini AI error:", error);
    return text;
  }
}
