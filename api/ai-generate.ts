/**
 * Vercel Function : proxy serveur vers l'API OpenAI.
 *
 * La cle OPENAI_API_KEY reste cote serveur (jamais prefixee VITE_, donc
 * jamais inlinee dans le bundle client). Le client appelle cet endpoint
 * au lieu d'appeler api.openai.com directement.
 */

import { z } from 'zod';
import { getSystemPrompt, getDefaultPrompt, parseAIResponse } from '../src/lib/aiPrompts';

const requestSchema = z.object({
  section: z.enum(['hero', 'profile', 'services', 'projects', 'experience', 'testimonials', 'blog']),
  prompt: z.string().max(2000).optional().default(''),
  existingData: z.record(z.string(), z.unknown()).optional(),
});

export default async function handler(request: Request): Promise<Response> {
  if (request.method !== 'POST') {
    return jsonResponse({ error: 'Méthode non autorisée' }, 405);
  }

  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    // Pas de cle configuree en production : le client bascule sur le mode simulation
    return jsonResponse({ error: 'Génération IA non configurée' }, 503);
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return jsonResponse({ error: 'Corps de requête JSON invalide' }, 400);
  }

  const parsed = requestSchema.safeParse(body);
  if (!parsed.success) {
    return jsonResponse({ error: 'Paramètres invalides' }, 400);
  }

  const { section, prompt, existingData } = parsed.data;
  const systemPrompt = getSystemPrompt(section, existingData);
  const userPrompt = prompt || getDefaultPrompt(section);

  try {
    const openaiResponse = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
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

    if (!openaiResponse.ok) {
      const errorData = await openaiResponse.json().catch(() => ({}));
      const message = errorData?.error?.message || `Erreur API OpenAI: ${openaiResponse.statusText}`;
      return jsonResponse({ success: false, error: message }, 502);
    }

    const data = await openaiResponse.json();
    const content = data.choices?.[0]?.message?.content;

    if (!content) {
      return jsonResponse({ success: false, error: "Aucune réponse générée par l'IA" }, 502);
    }

    const parsedData = parseAIResponse(section, content);
    return jsonResponse({ success: true, data: parsedData }, 200);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Erreur lors de l'appel à l'API OpenAI";
    return jsonResponse({ success: false, error: message }, 502);
  }
}

function jsonResponse(body: Record<string, unknown>, status: number): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });
}
