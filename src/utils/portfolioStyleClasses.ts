import { StyleConfig } from '../lib/supabase';

export interface PortfolioStyleClasses {
  container?: string;
  card?: string;
  button?: string;
  text?: string;
  shadow?: string;
  border?: string;
}

/**
 * Derive les classes Tailwind conditionnelles d'un portfolio a partir de
 * son style_config.style (soft-pop, playful-kinetic, glassmorphism-luxury,
 * cyber-dark, retro-vaporwave, organic-nature...).
 * Extrait de PortfolioPreview.tsx (fonction pure, aucune dependance React).
 */
export function getPortfolioStyleClasses(styleConfig: StyleConfig): PortfolioStyleClasses {
  const styleType = styleConfig.style || 'default';
  const shadowType = styleConfig.shadow || 'soft';
  const hasGlassmorphism = styleConfig.glassmorphism || false;
  const hasGrid = styleConfig.grid || false;
  const hasGlitch = styleConfig.glitch || false;
  const isOrganic = styleConfig.organic || false;

  const classes: PortfolioStyleClasses = {};

  // Styles Neo-Brutalism
  if (styleType.includes('neo-brutalism') || styleType.includes('soft-pop')) {
    classes.shadow = shadowType === 'hard'
      ? 'shadow-[4px_4px_0_0_rgba(0,0,0,1)]'
      : 'shadow-lg';
    classes.border = 'border-[3px] border-black dark:border-white';
    classes.card = 'bg-white dark:bg-neutral-900';
    if (styleType.includes('electric-blue') || styleType.includes('electric')) {
      classes.container = 'bg-[#FAFAFA] dark:bg-[#0A0A0A]';
    } else if (styleType.includes('pastel-yellow') || styleType.includes('pastel')) {
      classes.container = 'bg-[#FFF8E1] dark:bg-[#1A1A1A]';
    } else if (styleType.includes('coral')) {
      classes.container = 'bg-[#FAFAFA] dark:bg-[#1A0A0A]';
    } else if (styleType.includes('mint')) {
      classes.container = 'bg-[#FAFAFA] dark:bg-[#0A1A1A]';
    } else if (styleType.includes('multicolor') || styleType.includes('multi-color')) {
      classes.container = 'bg-[#FAFAFA] dark:bg-[#0A0A0A]';
      classes.card = 'bg-white dark:bg-neutral-900';
    } else if (styleType.includes('dark')) {
      classes.container = 'bg-[#0A0A0A] dark:bg-[#000000]';
    } else {
      // Style Soft Pop par défaut
      classes.container = 'bg-[#FAFAFA] dark:bg-[#0A0A0A]';
    }
  }

  // Styles Playful Kinetic
  if (styleType.includes('playful-kinetic')) {
    classes.shadow = shadowType === 'soft' ? 'shadow-md' : 'shadow-lg';
    classes.border = 'border-2 border-neutral-300 dark:border-neutral-600';
    if (styleType.includes('bento')) {
      classes.card = 'bg-white dark:bg-neutral-900';
    } else if (styleType.includes('glass')) {
      classes.card = hasGlassmorphism
        ? 'bg-white/80 dark:bg-neutral-900/80 backdrop-blur-xl border border-white/20'
        : 'bg-white dark:bg-neutral-900';
    } else if (styleType.includes('dark')) {
      classes.container = 'bg-[#0A0A0A] dark:bg-[#000000]';
    }
  }

  // Style Glassmorphism Luxury
  if (styleType.includes('glassmorphism-luxury')) {
    classes.card = 'bg-white/20 dark:bg-neutral-900/20 backdrop-blur-2xl border border-white/30 dark:border-white/10';
    classes.shadow = 'shadow-2xl';
    classes.container = 'bg-gradient-to-br from-neutral-900 via-purple-900 to-neutral-900';
  }

  // Style Cyber Dark
  if (styleType.includes('cyber-dark')) {
    classes.container = 'bg-black dark:bg-black';
    classes.card = 'bg-neutral-900/50 dark:bg-neutral-800/50 border border-neutral-700';
    classes.shadow = 'shadow-[0_0_20px_rgba(0,255,65,0.3)]';
    classes.border = hasGrid ? 'border border-neutral-700' : 'border border-neutral-800';
  }

  // Style Retro Vaporwave
  if (styleType.includes('retro-vaporwave')) {
    classes.container = 'bg-[#0A0A0A] dark:bg-[#000000]';
    classes.card = 'bg-neutral-900/80 dark:bg-neutral-800/80';
    classes.shadow = hasGlitch ? 'shadow-[0_0_30px_rgba(255,0,110,0.5)]' : 'shadow-lg';
  }

  // Style Organic Nature
  if (styleType.includes('organic-nature')) {
    classes.container = 'bg-[#F9FAFB] dark:bg-neutral-900';
    classes.card = 'bg-white/90 dark:bg-neutral-800/90';
    classes.shadow = 'shadow-sm';
    classes.border = isOrganic ? 'border-0' : 'border border-neutral-200 dark:border-neutral-700';
  }

  return classes;
}
