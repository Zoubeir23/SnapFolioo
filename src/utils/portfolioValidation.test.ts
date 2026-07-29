import { describe, it, expect } from 'vitest';
import { validatePortfolio, sanitizePortfolio } from './portfolioValidation';

describe('validatePortfolio', () => {
  it('accepte un portfolio minimal valide', () => {
    const result = validatePortfolio({ title: 'Mon Portfolio', slug: 'mon-portfolio' });
    expect(result.valid).toBe(true);
    expect(result.errors).toEqual([]);
  });

  it('rejette un titre vide apres trim', () => {
    const result = validatePortfolio({ title: '   ' });
    expect(result.valid).toBe(false);
    expect(result.errors).toContain('Le titre ne peut pas être vide');
  });

  it('rejette un titre trop long', () => {
    const result = validatePortfolio({ title: 'a'.repeat(201) });
    expect(result.valid).toBe(false);
  });

  it('rejette un slug avec des majuscules', () => {
    const result = validatePortfolio({ slug: 'Mon-Slug' });
    expect(result.valid).toBe(false);
    expect(result.errors.some(e => e.includes('minuscules'))).toBe(true);
  });

  it('rejette un email de profil invalide', () => {
    const result = validatePortfolio({
      profile_data: { name: 'Test', role: '', email: 'invalide', phone: '', bio: '', avatar: '', socials: {} },
    });
    expect(result.valid).toBe(false);
    expect(result.errors.some(e => e.includes('email'))).toBe(true);
  });

  it('rejette plus de 20 services (garde-fou anti-abus)', () => {
    const services = Array.from({ length: 21 }, (_, i) => ({ title: `Service ${i}`, desc: '', icon: '' }));
    const result = validatePortfolio({ services });
    expect(result.valid).toBe(false);
    expect(result.errors.some(e => e.includes('20 services'))).toBe(true);
  });

  it('rejette un titre de service trop long', () => {
    const result = validatePortfolio({
      services: [{ title: 'a'.repeat(201), desc: '', icon: '' }],
    });
    expect(result.valid).toBe(false);
  });
});

describe('sanitizePortfolio', () => {
  it('trim et tronque le titre', () => {
    const result = sanitizePortfolio({ title: `  ${'a'.repeat(250)}  ` });
    expect(result.title).toHaveLength(200);
    expect(result.title).not.toMatch(/^\s|\s$/);
  });

  it('normalise le slug en minuscules avec tirets', () => {
    const result = sanitizePortfolio({ slug: '  Mon Super Slug!! ' });
    expect(result.slug).toBe('mon-super-slug');
  });

  it('ne laisse pas de tirets en debut/fin de slug', () => {
    const result = sanitizePortfolio({ slug: '---abc---' });
    expect(result.slug).toBe('abc');
  });

  it('normalise en minuscules et tronque un email de profil', () => {
    const result = sanitizePortfolio({
      profile_data: { name: 'A', role: '', email: '  TEST@EXAMPLE.COM  ', phone: '', bio: '', avatar: '', socials: {} },
    });
    expect(result.profile_data?.email).toBe('test@example.com');
  });
});
