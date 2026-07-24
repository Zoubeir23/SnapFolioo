/**
 * Service de gestion des templates professionnels
 * 
 * Stratégie pour avoir de beaux templates comme LinkRefine:
 * 1. Créer nos propres templates professionnels (stockés en DB ou fichiers)
 * 2. Utiliser Unsplash/Pexels pour les images de fond
 * 3. Inspiration des designs Canva mais création propre
 * 4. Possibilité future: intégration Canva API si partenariat
 */

import { BannerTemplate } from '../data/bannerTemplates';
import { ResumeTemplate } from '../data/resumeTemplates';
import { PortfolioTemplate } from '../data/templates';

export interface TemplateSource {
  id: string;
  name: string;
  type: 'banner' | 'resume' | 'portfolio';
  category: string;
  thumbnail: string;
  preview_url?: string;
  canva_template_id?: string; // Si intégration future avec Canva
  source: 'internal' | 'canva' | 'external';
}

/**
 * Service pour gérer les templates avec possibilité d'intégration externe
 */
export class TemplateService {
  /**
   * Récupère les templates depuis différentes sources
   */
  static async getTemplates(
    type: 'banner' | 'resume' | 'portfolio',
    options?: {
      category?: string;
      includeExternal?: boolean;
    }
  ): Promise<TemplateSource[]> {
    // Pour l'instant, on utilise les templates internes
    // Future: intégrer Canva API ou autres sources
    
    const templates: TemplateSource[] = [];
    
    // Templates internes (déjà créés)
    if (type === 'banner') {
      // Import dynamique pour éviter les dépendances circulaires
      const { bannerTemplates } = await import('../data/bannerTemplates');
      bannerTemplates.forEach(t => {
        templates.push({
          id: t.id,
          name: t.name,
          type: 'banner',
          category: t.category,
          thumbnail: t.thumbnail,
          source: 'internal',
        });
      });
    }
    
    // Future: Intégration Canva API
    // if (options?.includeExternal) {
    //   const canvaTemplates = await this.fetchCanvaTemplates(type);
    //   templates.push(...canvaTemplates);
    // }
    
    return templates;
  }
  
  /**
   * Future: Intégration avec Canva API
   * Nécessite:
   * - Compte Canva Developer
   * - API Key
   * - OAuth pour accéder aux templates
   */
  static async fetchCanvaTemplates(
    type: 'banner' | 'resume' | 'portfolio'
  ): Promise<TemplateSource[]> {
    // TODO: Implémenter l'intégration Canva API
    // Documentation: https://www.canva.dev/docs/api/
    
    // Exemple de structure:
    // const response = await fetch('https://api.canva.com/v1/templates', {
    //   headers: {
    //     'Authorization': `Bearer ${CANVA_API_KEY}`,
    //   },
    //   params: {
    //     type: 'linkedin-banner', // ou resume, portfolio
    //   }
    // });
    
    return [];
  }
  
  /**
   * Génère un template professionnel basé sur des designs populaires
   * Inspiration Canva mais création propre
   */
  static generateProfessionalTemplate(
    type: 'banner' | 'resume' | 'portfolio',
    style: 'modern' | 'minimalist' | 'corporate' | 'creative'
  ) {
    // Logique pour générer des templates avec des designs de qualité
    // Utilise des couleurs, typographies et layouts professionnels
    
    // Pour l'instant, retourne null car on utilise les templates statiques
    // Future: génération dynamique basée sur des patterns
    return null;
  }
}

/**
 * Utilitaire pour créer des templates professionnels inspirés de Canva
 * Utilise des designs patterns populaires mais créés par nous
 */
export function createCanvaInspiredTemplate(
  type: 'banner' | 'resume' | 'portfolio',
  baseDesign: {
    colors: string[];
    fonts: { head: string; body: string };
    layout: string;
    images?: string[]; // URLs Unsplash
  }
) {
  // Crée un template avec un design professionnel
  // Utilise les meilleures pratiques de Canva mais créé par nous
  return {
    id: `canva-inspired-${Date.now()}`,
    ...baseDesign,
  };
}

