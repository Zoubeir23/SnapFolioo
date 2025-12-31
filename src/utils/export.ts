import { Portfolio } from '../lib/supabase';
import { logger } from '../lib/logger';

export function exportPortfolioAsJSON(portfolio: Portfolio): void {
  const dataStr = JSON.stringify(portfolio, null, 2);
  const dataBlob = new Blob([dataStr], { type: 'application/json' });
  const url = URL.createObjectURL(dataBlob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${portfolio.slug}-${Date.now()}.json`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function copyPortfolioLink(portfolio: Portfolio, baseUrl: string): string {
  const url = `${baseUrl}/portfolio/${portfolio.slug}`;
  return url;
}

export async function sharePortfolio(portfolio: Portfolio, baseUrl: string): Promise<void> {
  const url = copyPortfolioLink(portfolio, baseUrl);
  const shareData = {
    title: portfolio.title,
    text: `Découvrez mon portfolio : ${portfolio.profile_data.name}`,
    url: url,
  };

  if (navigator.share && navigator.canShare && navigator.canShare(shareData)) {
    try {
      await navigator.share(shareData);
      logger.debug('Partage réussi via Web Share API');
    } catch (error: any) {
      // Si l'utilisateur annule, on ne fait rien
      if (error.name === 'AbortError') {
        logger.debug('Partage annulé par l\'utilisateur');
        return;
      }
      // Sinon, on essaie le fallback
      logger.debug('Erreur Web Share API, utilisation du fallback', error);
      await navigator.clipboard.writeText(url);
    }
  } else {
    // Fallback : copier dans le presse-papiers
    try {
      await navigator.clipboard.writeText(url);
      logger.debug('Lien copié dans le presse-papiers');
    } catch (error) {
      logger.error('Erreur lors de la copie dans le presse-papiers', error);
      throw new Error('Impossible de copier le lien');
    }
  }
}

