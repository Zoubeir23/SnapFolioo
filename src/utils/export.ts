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

  if (navigator.share) {
    try {
      await navigator.share(shareData);
    } catch {
      // L'utilisateur a annulé le partage
      logger.debug('Partage annulé par l\'utilisateur');
    }
  } else {
    // Fallback : copier dans le presse-papiers
    await navigator.clipboard.writeText(url);
  }
}

