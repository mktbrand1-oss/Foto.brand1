
import { GoogleGenAI } from "@google/genai";

// Fix: As per guidelines, initialize with API_KEY from environment variables directly and assume it exists.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY! });

export const generateEventDescription = async (title: string, keywords: string): Promise<string> => {
  // Fix: Removed check for API_KEY as it's assumed to be available.
  try {
    const prompt = `Escreva uma descrição de evento convincente e profissional para um evento intitulado "${title}". 
    Incorpore as seguintes palavras-chave: ${keywords}. 
    A descrição deve ser envolvente, ter cerca de 2-3 frases e incentivar as pessoas a participar.`;
    
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    
    return response.text;
  } catch (error) {
    console.error("Error generating event description with Gemini:", error);
    return "Erro ao gerar a descrição. Por favor, tente novamente.";
  }
};
