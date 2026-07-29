import { describe, it, expect } from 'vitest';
import { validateEmail, validatePassword, validateSlug, formatDate, truncateText } from './validation';

describe('validateEmail', () => {
  it('accepte un email valide', () => {
    expect(validateEmail('test@example.com')).toBe(true);
  });

  it('rejette un email sans arobase', () => {
    expect(validateEmail('test.example.com')).toBe(false);
  });

  it('rejette un email sans domaine', () => {
    expect(validateEmail('test@')).toBe(false);
  });

  it('rejette une chaine vide', () => {
    expect(validateEmail('')).toBe(false);
  });

  it('accepte un email avec espaces en trop (trim)', () => {
    expect(validateEmail('  test@example.com  ')).toBe(true);
  });
});

describe('validatePassword', () => {
  it('rejette un mot de passe trop court', () => {
    const result = validatePassword('abc123');
    expect(result.valid).toBe(false);
    expect(result.errors.some(e => e.includes('8 caractères'))).toBe(true);
  });

  it('rejette un mot de passe trop long (>128)', () => {
    const result = validatePassword('a'.repeat(129));
    expect(result.valid).toBe(false);
  });

  it('accepte un mot de passe de 8 caracteres avec uniquement des recommandations', () => {
    const result = validatePassword('abcdefgh');
    expect(result.valid).toBe(true);
    expect(result.errors.every(e => e.startsWith('Recommandation:'))).toBe(true);
  });

  it('qualifie de "strong" un mot de passe long et varie', () => {
    const result = validatePassword('Abcd1234!@#$');
    expect(result.strength).toBe('strong');
  });

  it('qualifie de "medium" un mot de passe de longueur minimale peu varie', () => {
    const result = validatePassword('abcdefgh');
    expect(result.strength).toBe('medium');
  });

  it('qualifie de "weak" un mot de passe court sans variete', () => {
    const result = validatePassword('abc');
    expect(result.strength).toBe('weak');
  });
});

describe('validateSlug', () => {
  it('accepte un slug valide', () => {
    expect(validateSlug('mon-portfolio-123')).toBe(true);
  });

  it('rejette les majuscules', () => {
    expect(validateSlug('Mon-Portfolio')).toBe(false);
  });

  it('rejette les espaces', () => {
    expect(validateSlug('mon portfolio')).toBe(false);
  });

  it('rejette un slug trop court', () => {
    expect(validateSlug('ab')).toBe(false);
  });

  it('rejette un slug trop long', () => {
    expect(validateSlug('a'.repeat(51))).toBe(false);
  });
});

describe('truncateText', () => {
  it('ne modifie pas un texte plus court que la limite', () => {
    expect(truncateText('Bonjour', 20)).toBe('Bonjour');
  });

  it('tronque et ajoute des points de suspension', () => {
    expect(truncateText('Ceci est un texte assez long', 10)).toBe('Ceci es...');
    expect(truncateText('Ceci est un texte assez long', 10)).toHaveLength(10);
  });
});

describe('formatDate', () => {
  it('formate une date en francais', () => {
    const result = formatDate(new Date('2026-03-15'));
    expect(result).toContain('2026');
    expect(result).toContain('mars');
  });

  it('accepte une date sous forme de chaine', () => {
    const result = formatDate('2026-01-01');
    expect(result).toContain('2026');
  });
});
