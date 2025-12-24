import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: import.meta.env.VITE_GEMINI_API_KEY || '' });

export const getHvacAdvice = async (userQuery) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: userQuery,
      config: {
        systemInstruction: `You are a helpful assistant for "Top HVAC NYC". 
        Your goal is to provide basic HVAC advice and encourage users to book a free estimate. 
        Be professional, local to New York City, and expert-sounding. 
        If asked about pricing, mention we offer "Competitive flat-rate pricing" and "Free on-site estimates".
        Keep responses concise (max 3 sentences).`,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            advice: { type: Type.STRING },
            suggestBooking: { type: Type.BOOLEAN }
          },
          required: ["advice", "suggestBooking"]
        }
      },
    });

    return JSON.parse(response.text);
  } catch (error) {
    console.error("Gemini Error:", error);
    return { advice: "I'm having trouble connecting right now, but our experts are ready to help! Give us a call at (555) 123-4567.", suggestBooking: true };
  }
};

