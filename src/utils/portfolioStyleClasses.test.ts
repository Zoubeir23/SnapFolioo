import { describe, it, expect } from 'vitest';
import { getPortfolioStyleClasses } from './portfolioStyleClasses';
import type { StyleConfig } from '../lib/supabase';

function buildStyleConfig(overrides: Partial<StyleConfig> = {}): StyleConfig {
  return { primary: '#000', fontBody: 'Inter', fontHead: 'Inter', radius: '0.5rem', ...overrides };
}

describe('getPortfolioStyleClasses', () => {
  it('retourne un objet vide pour le style par defaut', () => {
    expect(getPortfolioStyleClasses(buildStyleConfig())).toEqual({});
  });

  it('applique le shadow hard pour neo-brutalism avec shadow=hard', () => {
    const classes = getPortfolioStyleClasses(buildStyleConfig({ style: 'neo-brutalism', shadow: 'hard' }));
    expect(classes.shadow).toBe('shadow-[4px_4px_0_0_rgba(0,0,0,1)]');
    expect(classes.border).toContain('border-[3px]');
  });

  it('applique le fond electric-blue pour neo-brutalism-electric-blue', () => {
    const classes = getPortfolioStyleClasses(buildStyleConfig({ style: 'neo-brutalism-electric-blue' }));
    expect(classes.container).toBe('bg-[#FAFAFA] dark:bg-[#0A0A0A]');
  });

  it('applique le glassmorphism pour playful-kinetic-glass avec glassmorphism actif', () => {
    const classes = getPortfolioStyleClasses(
      buildStyleConfig({ style: 'playful-kinetic-glass', glassmorphism: true })
    );
    expect(classes.card).toContain('backdrop-blur-xl');
  });

  it('applique le style cyber-dark avec grille', () => {
    const classes = getPortfolioStyleClasses(buildStyleConfig({ style: 'cyber-dark', grid: true }));
    expect(classes.border).toBe('border border-neutral-700');
  });

  it('applique le glitch pour retro-vaporwave', () => {
    const classes = getPortfolioStyleClasses(buildStyleConfig({ style: 'retro-vaporwave', glitch: true }));
    expect(classes.shadow).toContain('rgba(255,0,110,0.5)');
  });

  it('retire la bordure pour organic-nature avec organic actif', () => {
    const classes = getPortfolioStyleClasses(buildStyleConfig({ style: 'organic-nature', organic: true }));
    expect(classes.border).toBe('border-0');
  });
});
