
import { GoogleGenAI } from "@google/genai";

export async function getWeddingAdvice(userQuery: string) {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: userQuery,
      config: {
        systemInstruction: "You are an AI assistant for Mr. A Wedding Planner & Boutique in Fatehpur, UP. Provide helpful, professional, and culturally relevant wedding advice for Indian weddings. Be brief, friendly, and encourage the user to contact the boutique for professional service.",
        temperature: 0.7,
      },
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "I'm sorry, I'm having a bit of trouble connecting. Please feel free to call our boutique directly for expert advice!";
  }
}
