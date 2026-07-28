/**
 * Service de génération de contenu avec IA
 * L'appel reel a l'API OpenAI est effectue cote serveur (api/ai-generate.ts) :
 * la cle API ne doit jamais transiter par le bundle client.
 */

import {
  AISection,
  AIGenerationResult,
  getDefaultPrompt,
  generateMockData,
} from './aiPrompts';

export type { AISection };
export type { AIGenerationResult } from './aiPrompts';

export interface AIGenerationOptions {
  section: AISection;
  prompt: string;
  existingData?: Record<string, unknown>;
}

/**
 * Génère du contenu pour une section spécifique du portfolio
 */
export async function generateContentWithAI(
  options: AIGenerationOptions
): Promise<AIGenerationResult> {
  const { section, prompt, existingData } = options;

  try {
    const response = await fetch('/api/ai-generate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        section,
        prompt: prompt || getDefaultPrompt(section),
        existingData,
      }),
    });

    if (response.status === 503) {
      // Endpoint non configuré (pas de clé API côté serveur) : mode simulation
      return simulateAIGeneration(section, prompt, existingData);
    }

    if (!response.ok) {
      const errorBody = await response.json().catch(() => ({}));
      throw new Error(errorBody.error || `Erreur API: ${response.statusText}`);
    }

    return await response.json();
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Erreur inconnue lors de la génération';
    return {
      success: false,
      error: errorMessage,
    };
  }
}

/**
 * Simulation de génération IA pour le développement (quand l'endpoint serveur
 * n'est pas configuré avec une clé API OpenAI)
 */
function simulateAIGeneration(
  section: AISection,
  prompt: string,
  existingData: Record<string, unknown> | undefined
): Promise<AIGenerationResult> {
  return new Promise((resolve) => {
    setTimeout(() => {
      const generatedData = generateMockData(section, prompt, existingData);
      resolve({
        success: true,
        data: generatedData,
      });
    }, 1500);
  });
}
