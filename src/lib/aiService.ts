/**
 * Service de génération de contenu avec IA
 * Supporte différentes APIs d'IA (OpenAI, Anthropic, etc.)
 */

export interface AIGenerationOptions {
  section: 'hero' | 'profile' | 'services' | 'projects' | 'experience' | 'testimonials' | 'blog';
  prompt: string;
  existingData?: Record<string, unknown>;
}

export interface AIGenerationResult {
  success: boolean;
  data?: Record<string, unknown>;
  error?: string;
}

/**
 * Génère du contenu pour une section spécifique du portfolio
 */
export async function generateContentWithAI(
  options: AIGenerationOptions
): Promise<AIGenerationResult> {
  try {
    const { section, prompt, existingData } = options;

    // Vérifier si une clé API est configurée
    const apiKey = import.meta.env.VITE_OPENAI_API_KEY;
    
    if (!apiKey) {
      // Mode simulation pour le développement
      return await simulateAIGeneration(section, prompt, existingData);
    }

    // Appel réel à l'API OpenAI
    return await callOpenAI(section, prompt, existingData, apiKey);
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Erreur inconnue lors de la génération';
    return {
      success: false,
      error: errorMessage,
    };
  }
}

/**
 * Appel réel à l'API OpenAI
 */
async function callOpenAI(
  section: AIGenerationOptions['section'],
  prompt: string,
  existingData: Record<string, unknown> | undefined,
  apiKey: string
): Promise<AIGenerationResult> {
  const systemPrompt = getSystemPrompt(section, existingData);
  const userPrompt = prompt || getDefaultPrompt(section);

  try {
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userPrompt },
        ],
        temperature: 0.7,
        max_tokens: 1000,
      }),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.error?.message || `Erreur API: ${response.statusText}`);
    }

    const data = await response.json();
    const content = data.choices[0]?.message?.content;

    if (!content) {
      throw new Error('Aucune réponse générée par l\'IA');
    }

    // Parser la réponse JSON
    const parsedData = parseAIResponse(section, content);
    
    return {
      success: true,
      data: parsedData,
    };
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Erreur lors de l\'appel à l\'API OpenAI';
    return {
      success: false,
      error: errorMessage,
    };
  }
}

/**
 * Simulation de génération IA pour le développement (quand pas de clé API)
 */
function simulateAIGeneration(
  section: AIGenerationOptions['section'],
  prompt: string,
  existingData: Record<string, unknown> | undefined
): Promise<AIGenerationResult> {
  // Simuler un délai de traitement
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

/**
 * Génère des données mockées pour le développement
 */
function generateMockData(
  section: AIGenerationOptions['section'],
  prompt: string,
  existingData: Record<string, unknown> | undefined
): Record<string, unknown> {
  const baseName = (existingData as { name?: string })?.name || 'Utilisateur';
  const baseRole = (existingData as { role?: string })?.role || 'Professionnel';

  switch (section) {
    case 'hero':
      return {
        title: `Bienvenue dans l'univers de ${baseName}`,
        subtitle: prompt || `Découvrez mon expertise en ${baseRole} et mes réalisations professionnelles.`,
        ctaPrimary: 'Découvrir mon travail',
        ctaSecondary: 'Me contacter',
      };

    case 'profile':
      return {
        name: baseName,
        role: baseRole,
        bio: prompt || `Passionné(e) par ${baseRole}, je mets mon expertise au service de projets innovants et ambitieux.`,
        email: `${baseName.toLowerCase().replace(/\s+/g, '.')}@example.com`,
        phone: '+33 6 12 34 56 78',
      };

    default:
      return {};
  }
}

/**
 * Obtient le prompt système pour une section donnée
 */
function getSystemPrompt(
  section: AIGenerationOptions['section'],
  existingData: Record<string, unknown> | undefined
): string {
  const baseContext = existingData
    ? `Contexte existant: ${JSON.stringify(existingData)}. `
    : '';

  switch (section) {
    case 'hero':
      return `${baseContext}Tu es un expert en rédaction de contenu pour portfolios professionnels. 
      Génère un titre accrocheur et un sous-titre engageant pour une section hero de portfolio.
      Réponds UNIQUEMENT avec un objet JSON valide au format: {"title": "...", "subtitle": "...", "ctaPrimary": "...", "ctaSecondary": "..."}
      Le titre doit être court (max 10 mots), impactant et professionnel.
      Le sous-titre doit être descriptif (2-3 phrases) et mettre en valeur l'expertise.
      Les CTA doivent être des verbes d'action courts (ex: "Découvrir", "Contacter").`;

    case 'profile':
      return `${baseContext}Tu es un expert en rédaction de biographies professionnelles.
      Génère une bio professionnelle, un rôle/titre et des informations de contact.
      Réponds UNIQUEMENT avec un objet JSON valide au format: {"name": "...", "role": "...", "bio": "...", "email": "...", "phone": "..."}
      La bio doit être professionnelle, concise (3-4 phrases) et mettre en valeur l'expertise.
      Le rôle doit être un titre professionnel clair (ex: "Développeur Full-Stack", "Designer UX/UI").
      L'email et le téléphone doivent être au format français.`;

    default:
      return 'Tu es un assistant expert en rédaction de contenu professionnel. Génère du contenu adapté et de qualité.';
  }
}

/**
 * Obtient un prompt par défaut si l'utilisateur n'en fournit pas
 */
function getDefaultPrompt(section: AIGenerationOptions['section']): string {
  switch (section) {
    case 'hero':
      return 'Génère un titre et sous-titre accrocheurs pour ma section hero de portfolio professionnel.';
    case 'profile':
      return 'Génère une bio professionnelle et des informations de profil pour mon portfolio.';
    default:
      return 'Génère du contenu professionnel pour cette section.';
  }
}

/**
 * Parse la réponse de l'IA et extrait les données structurées
 */
function parseAIResponse(
  section: AIGenerationOptions['section'],
  content: string
): Record<string, unknown> {
  try {
    // Essayer de parser directement le JSON
    const jsonMatch = content.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0]);
    }

    // Si pas de JSON, essayer de structurer manuellement
    return structureTextResponse(section, content);
  } catch (error) {
    // En cas d'erreur, retourner une structure par défaut
    return structureTextResponse(section, content);
  }
}

/**
 * Structure une réponse texte en données structurées
 */
function structureTextResponse(
  section: AIGenerationOptions['section'],
  content: string
): Record<string, unknown> {
  const lines = content.split('\n').filter((line) => line.trim());

  switch (section) {
    case 'hero':
      return {
        title: lines[0]?.replace(/^#+\s*/, '') || 'Titre généré',
        subtitle: lines.slice(1).join(' ') || 'Sous-titre généré',
        ctaPrimary: 'Découvrir',
        ctaSecondary: 'Contacter',
      };

    case 'profile':
      return {
        name: lines[0] || 'Nom',
        role: lines[1] || 'Rôle',
        bio: lines.slice(2).join(' ') || 'Bio générée',
        email: 'contact@example.com',
        phone: '+33 6 12 34 56 78',
      };

    default:
      return {};
  }
}

