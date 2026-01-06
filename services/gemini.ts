
import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { GenerationConfig } from "../types";

export const generateSupraImage = async (config: GenerationConfig): Promise<string> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  
  const prompt = `Photorealistic ultra-detailed image of a Toyota Supra Mark I (A40/A50, 1978–1981). 
  The car is painted in ${config.color}. 
  The vehicle features a long, slightly squared-off hood, short rear deck, and compact 2+2 coupe proportions. 
  It is shown from a ${config.angle} angle in a ${config.environment} setting.
  Details: Chrome trim around windows/bumpers, steel wheels with period-correct hubcaps, rectangular taillights, and chrome-accented grille. 
  Photorealistic scale, accurate proportions, professional automotive photography realism.`;

  try {
    const response: GenerateContentResponse = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [{ text: prompt }],
      },
      config: {
        imageConfig: {
          aspectRatio: "16:9"
        }
      }
    });

    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
    
    throw new Error("No image data found in response");
  } catch (error) {
    console.error("Image generation failed:", error);
    throw error;
  }
};
