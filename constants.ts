import { AIModel, ModelProvider } from './types';

export const AI_MODELS: AIModel[] = [
  {
    id: 'gemini-2.5-flash',
    name: 'Gemini 2.5 Flash',
    provider: ModelProvider.GOOGLE,
    description: 'Google’s highly efficient, multimodal workhorse. Extremely fast and cost-effective.',
    contextWindow: 1000000,
    inputPrice: 0.075,
    outputPrice: 0.30,
    qualityScore: 88,
    speedScore: 98,
    modalities: ['Text', 'Image', 'Video', 'Audio'],
    strengths: ['High volume tasks', 'Multimodal analysis', 'Low latency']
  },
  {
    id: 'gemini-1.5-pro',
    name: 'Gemini 1.5 Pro',
    provider: ModelProvider.GOOGLE,
    description: 'Google’s mid-sized model with massive context window and strong reasoning.',
    contextWindow: 2000000,
    inputPrice: 1.25,
    outputPrice: 5.00,
    qualityScore: 94,
    speedScore: 75,
    modalities: ['Text', 'Image', 'Video', 'Audio'],
    strengths: ['Long context reasoning', 'Complex analysis', 'Code generation']
  },
  {
    id: 'gemini-2.5-flash-thinking',
    name: 'Gemini 2.5 Flash Thinking',
    provider: ModelProvider.GOOGLE,
    description: 'Enhanced reasoning capabilities on the efficient Flash architecture.',
    contextWindow: 1000000,
    inputPrice: 0.10, // Estimated
    outputPrice: 0.40, // Estimated
    qualityScore: 91,
    speedScore: 90,
    modalities: ['Text', 'Image'],
    strengths: ['Math', 'Logic puzzles', 'Reasoning at speed']
  },
  {
    id: 'gpt-4o',
    name: 'GPT-4o',
    provider: ModelProvider.OPENAI,
    description: 'OpenAI’s flagship omni model. Great balance of intelligence and speed.',
    contextWindow: 128000,
    inputPrice: 2.50,
    outputPrice: 10.00,
    qualityScore: 95,
    speedScore: 80,
    modalities: ['Text', 'Image', 'Audio'],
    strengths: ['General knowledge', 'Instruction following', 'Vision']
  },
  {
    id: 'gpt-4o-mini',
    name: 'GPT-4o Mini',
    provider: ModelProvider.OPENAI,
    description: 'Cost-efficient small model replacing GPT-3.5.',
    contextWindow: 128000,
    inputPrice: 0.15,
    outputPrice: 0.60,
    qualityScore: 82,
    speedScore: 95,
    modalities: ['Text', 'Image'],
    strengths: ['Simple tasks', 'Chatbots', 'Cost savings']
  },
  {
    id: 'claude-3-5-sonnet',
    name: 'Claude 3.5 Sonnet',
    provider: ModelProvider.ANTHROPIC,
    description: 'Anthropic’s intelligent model known for coding and nuance.',
    contextWindow: 200000,
    inputPrice: 3.00,
    outputPrice: 15.00,
    qualityScore: 96,
    speedScore: 70,
    modalities: ['Text', 'Image'],
    strengths: ['Coding', 'Nuanced writing', 'Safety']
  },
  {
    id: 'claude-3-haiku',
    name: 'Claude 3 Haiku',
    provider: ModelProvider.ANTHROPIC,
    description: 'Extremely fast and affordable model for simple tasks.',
    contextWindow: 200000,
    inputPrice: 0.25,
    outputPrice: 1.25,
    qualityScore: 78,
    speedScore: 96,
    modalities: ['Text', 'Image'],
    strengths: ['Speed', 'Summarization', 'Data extraction']
  },
  {
    id: 'llama-3-1-405b',
    name: 'Llama 3.1 405B',
    provider: ModelProvider.META,
    description: 'The largest open-weights model, comparable to top proprietary models.',
    contextWindow: 128000,
    inputPrice: 2.00, // Hosted proxy pricing varies, averaged
    outputPrice: 2.00,
    qualityScore: 93,
    speedScore: 50,
    modalities: ['Text'],
    strengths: ['Open weights', 'Reasoning', 'Multilingual']
  },
  {
    id: 'mistral-large-2',
    name: 'Mistral Large 2',
    provider: ModelProvider.MISTRAL,
    description: 'Top-tier European model with strong coding and reasoning.',
    contextWindow: 128000,
    inputPrice: 2.00,
    outputPrice: 6.00,
    qualityScore: 92,
    speedScore: 72,
    modalities: ['Text'],
    strengths: ['Coding', 'European languages', 'Function calling']
  }
];