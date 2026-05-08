import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export enum OperationType {
  GENERATE = 'generate',
}

interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
  }
}

export interface ImmaculateResponse {
  correctedText: string;
  biblicalTruth: string;
}

export async function processText(inputText: string): Promise<ImmaculateResponse> {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: [
        {
          role: "user",
          parts: [{ text: `Input text: "${inputText}"` }]
        }
      ],
      config: {
        systemInstruction: `You are a master of the English language and a repository of biblical wisdom. 
        Your task is to take any input text (in any language) and:
        1. Output a grammatically immaculate, refined version in US English.
        2. Provide a veridically biblical truth (a scripture reference or a profound theological truth) that aligns with the core essence or theme of the user's message. If quoting scripture, you MUST use the NASB (New American Standard Bible) translation and attribute it as such.
        Return the result as a JSON object with keys "correctedText" and "biblicalTruth".`,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            correctedText: { 
              type: Type.STRING,
              description: "The grammatically immaculate version of the input in US English."
            },
            biblicalTruth: { 
              type: Type.STRING,
              description: "A veridically biblical truth or scripture relevant to the input."
            }
          },
          required: ["correctedText", "biblicalTruth"]
        }
      }
    });

    const result = JSON.parse(response.text);
    return result as ImmaculateResponse;
  } catch (error) {
    const errInfo: FirestoreErrorInfo = {
      error: error instanceof Error ? error.message : String(error),
      authInfo: {}, // No auth context provided in this app for now
      operationType: OperationType.GENERATE,
      path: 'gemini/process-text'
    };
    console.error('Gemini Error: ', JSON.stringify(errInfo));
    throw new Error(JSON.stringify(errInfo));
  }
}
