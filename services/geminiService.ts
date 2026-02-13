
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getStyleAdvice = async (prompt: string, imageBase64?: string) => {
  const model = 'gemini-3-flash-preview';
  
  const parts: any[] = [{ text: prompt }];
  
  if (imageBase64) {
    parts.push({
      inlineData: {
        mimeType: 'image/jpeg',
        data: imageBase64,
      }
    });
  }

  try {
    const response = await ai.models.generateContent({
      model,
      contents: { parts },
      config: {
        systemInstruction: "Du bist ein professioneller Friseurmeister mit 20 Jahren Erfahrung. Antworte auf Deutsch. Berate den Kunden basierend auf seinen Wünschen oder dem hochgeladenen Foto. Sei höflich, modern und trendbewusst.",
      },
    });

    return response.text || "Entschuldigung, ich konnte keine Beratung generieren.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Fehler bei der Verbindung zum KI-Stylisten.";
  }
};
