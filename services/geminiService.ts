
import { GoogleGenAI } from "@google/genai";
import { Source } from '../types';

interface TransportInfoResponse {
  text: string;
  sources: Source[];
}

export async function getTransportInfo(query: string): Promise<TransportInfoResponse> {
  if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
  }

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  const prompt = `Using Google Search, find the absolute latest information and tweets from the last 1-2 hours about the operational status, delays, or problems for the following Mexico City transport system: "${query}". Summarize the findings concisely in Spanish. If there are no reported problems, state that the service appears to be operating normally.`;
  
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        tools: [{ googleSearch: {} }],
      },
    });

    const text = response.text;
    const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];

    const sources: Source[] = groundingChunks
      .filter(chunk => chunk.web && chunk.web.uri && chunk.web.title)
      .map(chunk => ({
        uri: chunk.web.uri,
        title: chunk.web.title,
      }))
      // Remove duplicate URIs
      .filter((source, index, self) => 
        index === self.findIndex((s) => s.uri === source.uri)
      );

    return { text, sources };
  } catch (error) {
    console.error("Gemini API call failed:", error);
    throw new Error("Failed to get information from Gemini API.");
  }
}
