import { describe, it, expect } from 'vitest';
import { generateSEO, analyzeSEO, generateMetaTags } from './seoGenerator';
import type { Portfolio } from '../lib/supabase';

function buildPortfolio(overrides: Partial<Portfolio> = {}): Portfolio {
  return {
    id: 'p1',
    user_id: 'u1',
    title: 'Mon Portfolio',
    slug: 'mon-portfolio',
    hero_data: { title: 'Bienvenue', subtitle: 'Sous-titre', ctaPrimary: 'Voir', ctaSecondary: 'Contact', bgImage: '' },
    profile_data: {
      name: 'Alice Dupont',
      role: 'Développeuse',
      email: 'alice@example.com',
      phone: '',
      bio: 'Une bio suffisamment longue pour dépasser le seuil minimum de cinquante caractères recommandé.',
      avatar: '',
      socials: {},
    },
    services: [],
    skills: [],
    projects: [],
    experience: [],
    testimonials: [],
    blog_posts: [],
    style_config: { primary: '#000', fontBody: 'Inter', fontHead: 'Inter', radius: '0.5rem' },
    is_published: false,
    created_at: '2026-01-01T00:00:00Z',
    updated_at: '2026-01-01T00:00:00Z',
    ...overrides,
  };
}

describe('generateSEO', () => {
  it('genere un titre incluant le nom et le role', () => {
    const seo = generateSEO(buildPortfolio());
    expect(seo.title).toContain('Alice Dupont');
    expect(seo.title).toContain('Développeuse');
  });

  it('tronque une bio trop longue a 160 caracteres', () => {
    const portfolio = buildPortfolio({
      profile_data: {
        name: 'Alice',
        role: 'Dev',
        email: '',
        phone: '',
        bio: 'a'.repeat(300),
        avatar: '',
        socials: {},
      },
    });
    const seo = generateSEO(portfolio);
    expect(seo.description.length).toBeLessThanOrEqual(160);
    expect(seo.description.endsWith('...')).toBe(true);
  });

  it('inclut les competences et services dans les mots-cles', () => {
    const portfolio = buildPortfolio({
      skills: ['React', 'TypeScript'],
      services: [{ title: 'Développement web', desc: '', icon: '' }],
    });
    const seo = generateSEO(portfolio);
    expect(seo.keywords).toContain('React');
    expect(seo.keywords).toContain('Développement web');
  });
});

describe('generateMetaTags', () => {
  it('echappe le titre et la description dans les balises meta', () => {
    const html = generateMetaTags({
      title: '<script>alert(1)</script>',
      description: 'desc',
      keywords: [],
      author: 'a',
    });
    expect(html).not.toContain('<script>alert(1)</script>');
    expect(html).toContain('&lt;script&gt;');
  });
});

describe('analyzeSEO', () => {
  it('penalise un portfolio non publie', () => {
    const result = analyzeSEO(buildPortfolio({ is_published: false }));
    expect(result.issues.some(i => i.includes('publié'))).toBe(true);
  });

  it('ne signale pas le probleme de publication si publie', () => {
    const result = analyzeSEO(buildPortfolio({ is_published: true }));
    expect(result.issues.some(i => i.includes('publié'))).toBe(false);
  });

  it('penalise une bio trop courte', () => {
    const portfolio = buildPortfolio({
      profile_data: { name: 'A', role: 'B', email: '', phone: '', bio: 'trop court', avatar: '', socials: {} },
    });
    const result = analyzeSEO(portfolio);
    expect(result.issues.some(i => i.includes('bio'))).toBe(true);
  });

  it('recommande des competences si moins de 3', () => {
    const result = analyzeSEO(buildPortfolio({ skills: ['React'] }));
    expect(result.issues.some(i => i.includes('compétences'))).toBe(true);
  });

  it('retourne un score maximal de 100 sans penalite', () => {
    const portfolio = buildPortfolio({
      is_published: true,
      skills: ['React', 'TypeScript', 'Node.js'],
      projects: [{ title: 'Projet', category: '', img: '' }],
      hero_data: { title: '', subtitle: '', ctaPrimary: '', ctaSecondary: '', bgImage: 'https://example.com/bg.jpg' },
      profile_data: {
        name: 'Alice',
        role: 'Dev',
        email: '',
        phone: '',
        bio: 'a'.repeat(100),
        avatar: 'https://example.com/avatar.jpg',
        socials: {},
      },
    });
    const result = analyzeSEO(portfolio);
    expect(result.score).toBe(100);
  });

  it('ne descend jamais sous zero', () => {
    const result = analyzeSEO(buildPortfolio({ is_published: false, skills: [], projects: [] }));
    expect(result.score).toBeGreaterThanOrEqual(0);
  });
});
