export enum ModelProvider {
  GOOGLE = 'Google',
  OPENAI = 'OpenAI',
  ANTHROPIC = 'Anthropic',
  META = 'Meta',
  MISTRAL = 'Mistral',
  XAI = 'xAI'
}

export interface AIModel {
  id: string;
  name: string;
  provider: ModelProvider;
  description: string;
  contextWindow: number; // in tokens
  inputPrice: number; // per 1M tokens
  outputPrice: number; // per 1M tokens
  qualityScore: number; // 0-100 (benchmark aggregate)
  speedScore: number; // 0-100 (tokens/sec estimate)
  modalities: string[];
  strengths: string[];
}

export interface UserPreferences {
  useCase: string;
  importanceCost: number; // 0-100
  importanceQuality: number; // 0-100
  importanceSpeed: number; // 0-100
  importanceContext: number; // 0-100
}

export interface RecommendationResult {
  recommendedModelId: string;
  explanation: string;
  alternatives: string[];
  reasoning: string;
}

export interface ScoredModel extends AIModel {
  matchScore: number;
}