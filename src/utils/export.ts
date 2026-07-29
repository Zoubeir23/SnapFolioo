import { Portfolio, Banner, Resume } from '../lib/supabase';
import { logger } from '../lib/logger';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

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
    } catch (error) {
      // Si l'utilisateur annule, on ne fait rien
      if (error instanceof Error && error.name === 'AbortError') {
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

/**
 * Exporte une bannière LinkedIn en image PNG ou JPG
 * @param bannerElement L'élément HTML de la bannière à exporter
 * @param banner L'objet Banner pour le nom du fichier
 * @param format Le format d'export ('png' | 'jpg')
 */
export async function exportBannerAsImage(
  bannerElement: HTMLElement,
  banner: Banner,
  format: 'png' | 'jpg' = 'png'
): Promise<void> {
  try {
    logger.debug('Début de l\'export de la bannière...');

    // Dimensions exactes LinkedIn : 1584 × 396 pixels (ratio 4:1)
    // Pour l'export, on utilise les dimensions réelles même si l'affichage est responsive
    const LINKEDIN_BANNER_WIDTH = 1584;
    const LINKEDIN_BANNER_HEIGHT = 396;

    // Sauvegarder les styles originaux
    const originalWidth = bannerElement.style.width;
    const originalHeight = bannerElement.style.height;
    const originalMaxWidth = bannerElement.style.maxWidth;
    const originalAspectRatio = bannerElement.style.aspectRatio;

    // Forcer les dimensions exactes pour l'export (1584×396 px)
    bannerElement.style.width = `${LINKEDIN_BANNER_WIDTH}px`;
    bannerElement.style.height = `${LINKEDIN_BANNER_HEIGHT}px`;
    bannerElement.style.maxWidth = 'none';
    bannerElement.style.aspectRatio = 'none';

    // Options pour html2canvas avec dimensions exactes
    const options = {
      width: LINKEDIN_BANNER_WIDTH,
      height: LINKEDIN_BANNER_HEIGHT,
      scale: 2, // Qualité 2x pour un rendu net
      useCORS: true,
      allowTaint: true,
      backgroundColor: null,
      logging: false,
      imageTimeout: 15000,
      removeContainer: false,
    };

    // Capturer le canvas
    const canvas = await html2canvas(bannerElement, options);
    
    // Restaurer les dimensions originales après capture
    bannerElement.style.width = originalWidth;
    bannerElement.style.height = originalHeight;
    bannerElement.style.maxWidth = originalMaxWidth;
    bannerElement.style.aspectRatio = originalAspectRatio;
    
    // Convertir en blob
    canvas.toBlob(
      (blob) => {
        if (!blob) {
          throw new Error('Erreur lors de la conversion en image');
        }

        // Créer l'URL du blob
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        
        // Nom du fichier
        const sanitizedTitle = banner.title
          .replace(/[^a-z0-9]/gi, '-')
          .toLowerCase()
          .substring(0, 50);
        link.download = `banniere-linkedin-${sanitizedTitle}-${Date.now()}.${format}`;
        
        // Déclencher le téléchargement
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        
        // Nettoyer l'URL
        setTimeout(() => URL.revokeObjectURL(url), 100);
        
        logger.debug('Bannière exportée avec succès');
      },
      format === 'jpg' ? 'image/jpeg' : 'image/png',
      format === 'jpg' ? 0.95 : 1.0 // Qualité JPEG à 95%
    );
  } catch (error: unknown) {
    logger.error('Erreur lors de l\'export de la bannière', error);
    throw error;
  }
}

/**
 * Exporte un CV en PDF
 * @param resumeElement L'élément HTML du CV à exporter
 * @param resume L'objet Resume pour le nom du fichier
 */
export async function exportResumeAsPDF(
  resumeElement: HTMLElement,
  resume: Resume
): Promise<void> {
  try {
    logger.debug('Début de l\'export du CV en PDF...');

    // Dimensions A4 en pixels (à 96 DPI)
    const a4Width = 794; // 210mm * 96 / 25.4
    const a4Height = 1123; // 297mm * 96 / 25.4

    // Options pour html2canvas - qualité élevée pour PDF
    const options = {
      scale: 2, // Qualité x2 pour un PDF net
      useCORS: true,
      allowTaint: true,
      backgroundColor: '#ffffff',
      logging: false,
      imageTimeout: 15000,
      width: a4Width,
      height: a4Height,
    };

    // Capturer le canvas
    const canvas = await html2canvas(resumeElement, options);
    
    // Créer le PDF avec jsPDF
    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4',
    });

    // Convertir le canvas en image
    const imgData = canvas.toDataURL('image/png', 1.0);
    
    // Calculer les dimensions pour A4 (210 x 297 mm)
    const pdfWidth = 210;
    const pdfHeight = 297;
    const imgWidth = canvas.width;
    const imgHeight = canvas.height;
    
    // Calculer le ratio pour s'adapter à la page
    const ratio = Math.min(pdfWidth / imgWidth, pdfHeight / imgHeight);
    const finalWidth = imgWidth * ratio;
    const finalHeight = imgHeight * ratio;
    
    // Centrer l'image sur la page
    const xOffset = (pdfWidth - finalWidth) / 2;
    const yOffset = (pdfHeight - finalHeight) / 2;

    // Ajouter l'image au PDF
    pdf.addImage(imgData, 'PNG', xOffset, yOffset, finalWidth, finalHeight, undefined, 'FAST');
    
    // Nom du fichier
    const sanitizedTitle = resume.title
      .replace(/[^a-z0-9]/gi, '-')
      .toLowerCase()
      .substring(0, 50);
    
    // Sauvegarder le PDF
    pdf.save(`cv-${sanitizedTitle}-${Date.now()}.pdf`);
    
    logger.debug('CV exporté en PDF avec succès');
  } catch (error: unknown) {
    logger.error('Erreur lors de l\'export du CV en PDF', error);
    throw error;
  }
}

