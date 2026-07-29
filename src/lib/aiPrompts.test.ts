import { describe, it, expect } from 'vitest';
import { getSystemPrompt, getDefaultPrompt, parseAIResponse, generateMockData } from './aiPrompts';

describe('getDefaultPrompt', () => {
  it('retourne un prompt specifique pour hero', () => {
    expect(getDefaultPrompt('hero')).toContain('hero');
  });

  it('retourne un prompt specifique pour profile', () => {
    expect(getDefaultPrompt('profile')).toContain('profil');
  });

  it('retourne un prompt generique pour les autres sections', () => {
    expect(getDefaultPrompt('services')).toBe('Génère du contenu professionnel pour cette section.');
  });
});

describe('getSystemPrompt', () => {
  it('inclut le contexte existant quand fourni', () => {
    const prompt = getSystemPrompt('hero', { name: 'Alice' });
    expect(prompt).toContain('Alice');
  });

  it("n'inclut pas de contexte quand non fourni", () => {
    const prompt = getSystemPrompt('hero', undefined);
    expect(prompt).not.toContain('Contexte existant');
  });

  it('demande un format JSON pour hero', () => {
    expect(getSystemPrompt('hero', undefined)).toContain('title');
  });
});

describe('parseAIResponse', () => {
  it('parse un JSON valide dans la reponse', () => {
    const result = parseAIResponse('hero', 'Voici le résultat: {"title": "Bonjour", "subtitle": "Monde"}');
    expect(result).toEqual({ title: 'Bonjour', subtitle: 'Monde' });
  });

  it('retombe sur une structure texte si le JSON est invalide', () => {
    const result = parseAIResponse('hero', 'Titre principal\nSous-titre explicatif');
    expect(result).toHaveProperty('title');
    expect(result).toHaveProperty('subtitle');
  });

  it('retombe sur une structure texte si aucun JSON present', () => {
    const result = parseAIResponse('profile', 'Jean Dupont\nDéveloppeur\nBio complète ici');
    expect(result).toEqual({
      name: 'Jean Dupont',
      role: 'Développeur',
      bio: 'Bio complète ici',
      email: 'contact@example.com',
      phone: '+33 6 12 34 56 78',
    });
  });
});

describe('generateMockData', () => {
  it('genere des donnees hero avec le nom fourni', () => {
    const result = generateMockData('hero', '', { name: 'Alice' });
    expect(result.title).toContain('Alice');
  });

  it('genere des donnees profile avec un email derive du nom', () => {
    const result = generateMockData('profile', '', { name: 'Alice Dupont' });
    expect(result.email).toBe('alice dupont@example.com'.replace(' ', '.'));
  });

  it('utilise des valeurs par defaut si aucune donnee existante', () => {
    const result = generateMockData('hero', '', undefined);
    expect(result.title).toContain('Utilisateur');
  });

  it('retourne un objet vide pour une section sans mock', () => {
    expect(generateMockData('services', '', undefined)).toEqual({});
  });
});
