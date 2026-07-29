/**
 * Construction des prompts et parsing des reponses IA.
 * Module partage entre le client (mode simulation) et la fonction
 * serveur api/ai-generate.ts (appel reel a OpenAI).
 */

export type AISection =
  | 'hero'
  | 'profile'
  | 'services'
  | 'projects'
  | 'experience'
  | 'testimonials'
  | 'blog';

export interface AIGenerationOptions {
  section: AISection;
  prompt: string;
  existingData?: Record<string, unknown>;
}

export interface AIGenerationResult {
  success: boolean;
  data?: Record<string, unknown>;
  error?: string;
}

/**
 * Obtient le prompt systeme pour une section donnee
 */
export function getSystemPrompt(
  section: AISection,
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
 * Obtient un prompt par defaut si l'utilisateur n'en fournit pas
 */
export function getDefaultPrompt(section: AISection): string {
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
 * Parse la reponse de l'IA et extrait les donnees structurees
 */
export function parseAIResponse(section: AISection, content: string): Record<string, unknown> {
  try {
    const jsonMatch = content.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0]);
    }

    return structureTextResponse(section, content);
  } catch {
    return structureTextResponse(section, content);
  }
}

/**
 * Structure une reponse texte en donnees structurees
 */
export function structureTextResponse(section: AISection, content: string): Record<string, unknown> {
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

/**
 * Genere des donnees mockees pour le developpement (pas de cle API configuree)
 */
export function generateMockData(
  section: AISection,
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
