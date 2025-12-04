import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { GeminiModel } from '../types';

/**
 * Initializes the Google Gemini API client.
 * The API key is expected to be available as process.env.API_KEY.
 * A new instance is created for each call to ensure the latest API key is used,
 * especially after window.aistudio.openSelectKey() might have been called.
 */
const getGeminiClient = () => {
  if (!process.env.API_KEY) {
    console.error("API_KEY is not set. Please select an API key.");
    throw new Error("API_KEY is not configured.");
  }
  return new GoogleGenAI({ apiKey: process.env.API_KEY });
};

/**
 * Generates a fun fact about a retro game using the Gemini API.
 * @param gameName The name of the retro game.
 * @returns A promise that resolves to a string containing the game fact.
 */
export async function generateRetroGameFact(gameName: string): Promise<string> {
  try {
    const ai = getGeminiClient();
    const prompt = `Give me a surprising or little-known fun fact about the retro game "${gameName}". Keep it concise and engaging.`;
    const response: GenerateContentResponse = await ai.models.generateContent({
      model: GeminiModel.FLASH,
      contents: prompt,
      config: {
        maxOutputTokens: 100, // Limit response length
        temperature: 0.7,
      },
    });
    return response.text || 'Could not generate a fact at this time.';
  } catch (error) {
    console.error(`Error generating retro game fact for "${gameName}":`, error);
    // In case of API key issues or other errors, try to open the key selection dialog if it's a Veo/Image Pro model.
    if (window.aistudio && (error as Error).message.includes("Requested entity was not found.")) {
      console.warn("API key might be invalid or not selected. Prompting user to select key.");
      await window.aistudio.openSelectKey();
    }
    return 'Failed to fetch a fun fact. Please try again later.';
  }
}

/**
 * Generates a creative poll question about a given topic in retro gaming.
 * @param topic The topic for the poll (e.g., "SNES RPGs", "platformers").
 * @returns A promise that resolves to a string containing the poll question.
 */
export async function generatePollQuestion(topic: string): Promise<string> {
  try {
    const ai = getGeminiClient();
    const prompt = `Generate a compelling and fun poll question for a retro gaming community about the topic: "${topic}". Make it engaging and easy to answer.`;
    const response: GenerateContentResponse = await ai.models.generateContent({
      model: GeminiModel.FLASH,
      contents: prompt,
      config: {
        maxOutputTokens: 80,
        temperature: 0.8,
      },
    });
    return response.text || 'Could not generate a poll question.';
  } catch (error) {
    console.error(`Error generating poll question for topic "${topic}":`, error);
    if (window.aistudio && (error as Error).message.includes("Requested entity was not found.")) {
      console.warn("API key might be invalid or not selected. Prompting user to select key.");
      await window.aistudio.openSelectKey();
    }
    return 'Failed to generate a poll question. Try a different topic.';
  }
}

/**
 * Generates a catchy stream description for a given game and streamer.
 * @param game The game being streamed.
 * @param streamer The name of the streamer.
 * @returns A promise that resolves to a string containing the stream description.
 */
export async function generateStreamDescription(game: string, streamer: string): Promise<string> {
  try {
    const ai = getGeminiClient();
    const prompt = `Write a short, exciting, and retro-themed stream description for "${streamer}" playing "${game}". Focus on nostalgia and fun.`;
    const response: GenerateContentResponse = await ai.models.generateContent({
      model: GeminiModel.FLASH,
      contents: prompt,
      config: {
        maxOutputTokens: 120,
        temperature: 0.7,
      },
    });
    return response.text || 'Tune in for retro gaming!';
  } catch (error) {
    console.error(`Error generating stream description for "${game}" by "${streamer}":`, error);
    if (window.aistudio && (error as Error).message.includes("Requested entity was not found.")) {
      console.warn("API key might be invalid or not selected. Prompting user to select key.");
      await window.aistudio.openSelectKey();
    }
    return `Get ready for some classic "${game}" action with "${streamer}"!`;
  }
}

/**
 * Checks if a Gemini API Key is selected for models that require it (e.g., Veo, Image Pro).
 * If not selected, it prompts the user to select one.
 * @returns {Promise<boolean>} True if a key is selected or successfully prompted, false otherwise.
 */
export async function ensureApiKeySelected(): Promise<boolean> {
  if (window.aistudio) {
    const hasKey = await window.aistudio.hasSelectedApiKey();
    if (!hasKey) {
      console.log("No API key selected. Opening key selection dialog.");
      await window.aistudio.openSelectKey();
      // Assume success after opening the dialog, even if hasSelectedApiKey isn't immediately true due to race condition.
      return true;
    }
    return true;
  }
  console.warn("window.aistudio is not available. API Key selection not supported.");
  return false;
}
