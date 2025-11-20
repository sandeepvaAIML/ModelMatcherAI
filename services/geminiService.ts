import { GoogleGenAI, Type } from "@google/genai";
import { AIModel, UserPreferences, RecommendationResult } from "../types";
import { AI_MODELS } from "../constants";

// Initialize the client
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getRecommendationFromGemini = async (
  preferences: UserPreferences
): Promise<RecommendationResult> => {
  try {
    const modelDataString = AI_MODELS.map(
      (m) =>
        `- ${m.name} (ID: ${m.id}): ${m.description}. Strengths: ${m.strengths.join(
          ", "
        )}. Context: ${m.contextWindow}. Price In: $${m.inputPrice}, Out: $${
          m.outputPrice
        }. Quality: ${m.qualityScore}. Speed: ${m.speedScore}.`
    ).join("\n");

    const prompt = `
      Act as an expert AI Solution Architect.
      I need you to evaluate the following list of AI models and recommend the best one for a specific user use case.

      Use Case Description: "${preferences.useCase}"

      User Priorities (0-100 scale):
      - Cost Sensitivity: ${preferences.importanceCost} (Higher means they want cheaper)
      - Quality Importance: ${preferences.importanceQuality}
      - Speed Importance: ${preferences.importanceSpeed}
      - Context Window Importance: ${preferences.importanceContext}

      Available Models:
      ${modelDataString}

      Analyze the trade-offs. Select the single best model ID from the list.
      Provide a clear explanation why, and list 2 alternative model IDs.
      Also provide a short reasoning summary.
    `;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            recommendedModelId: { type: Type.STRING },
            explanation: { type: Type.STRING },
            alternatives: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
            },
            reasoning: { type: Type.STRING },
          },
          required: ["recommendedModelId", "explanation", "alternatives", "reasoning"],
        },
      },
    });

    const text = response.text;
    if (!text) throw new Error("No response from Gemini");

    return JSON.parse(text) as RecommendationResult;
  } catch (error) {
    console.error("Error fetching recommendation:", error);
    throw error;
  }
};

/**
 * A simple heuristic scoring function to run locally for immediate feedback
 * before the AI result comes in or as a baseline.
 */
export const calculateHeuristicScores = (preferences: UserPreferences, models: AIModel[]) => {
  return models.map(model => {
    // Normalize values for scoring
    // Price: Lower is better. Max relevant price ~ $10.
    const priceScore = Math.max(0, 100 - ((model.inputPrice + model.outputPrice) * 5));
    
    // Context: Higher is better. Max relevant ~ 2M.
    const contextScore = Math.min(100, (model.contextWindow / 128000) * 50);

    const score = (
      (priceScore * preferences.importanceCost) +
      (model.qualityScore * preferences.importanceQuality) +
      (model.speedScore * preferences.importanceSpeed) +
      (contextScore * preferences.importanceContext)
    ) / (preferences.importanceCost + preferences.importanceQuality + preferences.importanceSpeed + preferences.importanceContext || 1);

    return { ...model, matchScore: score };
  }).sort((a, b) => b.matchScore - a.matchScore);
};
