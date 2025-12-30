
import { GoogleGenAI } from "@google/genai";

export const generateArticleContent = async (title: string): Promise<string> => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Write a professional, engaging lifestyle article titled "${title}" set in Indonesia. 
      The content should be approximately 400-600 words. 
      Include section headers starting with "### ". 
      Use bold text for emphasis. 
      Make sure to mention local places or general categories like "Cafe Batavia" or "Union Brasserie" where appropriate.
      Format the output in clear paragraphs.`,
      config: {
        thinkingConfig: { thinkingBudget: 0 }
      }
    });

    return response.text || "Sorry, we couldn't generate the content for this article at the moment.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "An error occurred while fetching the story. Please try again later.";
  }
};
