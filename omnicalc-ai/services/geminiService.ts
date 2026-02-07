
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const solveMathProblem = async (problem: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Solve this math problem: ${problem}. Provide the final answer, a list of steps, and a brief explanation.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            answer: { type: Type.STRING, description: "The final numerical or algebraic answer." },
            steps: { 
              type: Type.ARRAY, 
              items: { type: Type.STRING },
              description: "Sequential steps taken to solve the problem."
            },
            explanation: { type: Type.STRING, description: "A simple explanation of the concept used." }
          },
          required: ["answer", "steps", "explanation"]
        }
      }
    });

    return JSON.parse(response.text.trim());
  } catch (error) {
    console.error("AI Math Solver Error:", error);
    throw error;
  }
};
