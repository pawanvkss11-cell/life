
import { GoogleGenAI } from "@google/genai";
import { RoutineItem, AppState } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getRoutineAdvice = async (state: AppState, userPrompt: string) => {
  const model = 'gemini-3-flash-preview';
  
  const systemInstruction = `
    You are an expert Productivity & Wellness Coach. 
    The user is following a strict daily routine provided in the context.
    Context: ${JSON.stringify(state.routine.map(r => ({ act: r.activity, time: `${r.startTime}-${r.endTime}` })))}
    User's Goal: Maintain focus, optimize energy levels, and stay consistent.
    Respond with actionable, encouraging advice. Keep responses concise and formatted in Markdown.
    If the user asks about focus, energy, or specific activities, refer to their routine.
  `;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: userPrompt,
      config: {
        systemInstruction,
        temperature: 0.7,
      },
    });

    return response.text || "I'm sorry, I couldn't generate advice right now. Please try again.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "The AI coach is currently unavailable. Focus on your next activity!";
  }
};
