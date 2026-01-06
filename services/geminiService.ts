
import { GoogleGenAI } from "@google/genai";
import { AIResponse, GroundingSource } from "../types";

export const getGeminiResponse = async (prompt: string, useSearch = false): Promise<AIResponse> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  
  try {
    const config: any = {};
    if (useSearch) {
      config.tools = [{ googleSearch: {} }];
    }

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        ...config,
        systemInstruction: "Eres un estratega de impacto social de alto nivel para Socialaw. Tu tono es profesional, empoderador, visionario y altamente eficiente. Ayudas a Fernanda a postularse a fellowships y fondos internacionales de alto impacto.",
      },
    });

    const text = response.text || "No se pudo generar una respuesta.";
    const sources: GroundingSource[] = [];

    // Extract grounding chunks if available
    if (response.candidates?.[0]?.groundingMetadata?.groundingChunks) {
      response.candidates[0].groundingMetadata.groundingChunks.forEach((chunk: any) => {
        if (chunk.web) {
          sources.push({
            title: chunk.web.title || 'Referencia',
            uri: chunk.web.uri
          });
        }
      });
    }

    return { text, sources };
  } catch (error) {
    console.error("Gemini API Error:", error);
    return { text: "Lo siento, hubo un error conectando con mi cerebro digital. Intenta de nuevo." };
  }
};

export const generateDraft = async (taskName: string, taskDescription: string): Promise<AIResponse> => {
    const prompt = `Genera un 'Elevator Pitch' impactante de 3 párrafos para que Fernanda se postule a ${taskName}. 
    Contexto del programa: ${taskDescription}. 
    El tono debe ser de una líder experta en tecnología, leyes y derechos digitales que busca escalar su impacto global con Socialaw.
    Responde en español, usando un lenguaje potente y profesional.`;
    
    return getGeminiResponse(prompt, true);
};
