/**
 * Hook pour les statistiques du dashboard
 * Combine les stats des CV, portfolios et bannières
 */

import { useState, useCallback, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { ResumeService } from '../services/resume.service';
import { supabase } from '../lib/supabase';
import { logger } from '../lib/logger';

export interface DashboardStats {
  resumes: {
    total: number;
    published: number;
    draft: number;
    views: number;
    downloads: number;
  };
  portfolios: {
    total: number;
    published: number;
    views: number;
  };
  banners: {
    total: number;
  };
  recentActivity: RecentActivity[];
}

export interface RecentActivity {
  id: string;
  type: 'resume' | 'portfolio' | 'banner';
  action: 'created' | 'updated' | 'published';
  title: string;
  timestamp: string;
}

export function useDashboardStats() {
  const { user } = useAuth();
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);

  const loadStats = useCallback(async () => {
    if (!user?.id) return;

    setLoading(true);

    try {
      // Stats des CV
      const resumeStatsResult = await ResumeService.getUserStats(user.id);
      const resumeStats = resumeStatsResult.data || {
        total: 0,
        published: 0,
        draft: 0,
        archived: 0,
        totalViews: 0,
        totalDownloads: 0,
      };

      // Stats des portfolios
      const { data: portfolios } = await supabase
        .from('portfolios')
        .select('id, is_published')
        .eq('user_id', user.id);

      // Récupérer les vues depuis la table analytics (si elle existe)
      let totalViews = 0;
      if (portfolios && portfolios.length > 0) {
        const portfolioIds = portfolios.map(p => p.id);
        try {
          const { data: analyticsData, error: analyticsError } = await supabase
            .from('analytics')
            .select('portfolio_id')
            .in('portfolio_id', portfolioIds)
            .eq('event_type', 'view');

          // Utiliser les données seulement si pas d'erreur
          if (!analyticsError) {
            totalViews = analyticsData?.length || 0;
          } else {
            // Ignorer silencieusement l'erreur si la table n'existe pas
            logger.debug('Table analytics non disponible', { error: analyticsError });
          }
        } catch (error) {
          // Ignorer complètement les erreurs de table manquante
          logger.debug('Table analytics non disponible', { error });
        }
      }

      const portfolioStats = {
        total: portfolios?.length || 0,
        published: portfolios?.filter((p) => p.is_published).length || 0,
        views: totalViews,
      };

      // Stats des bannières
      const { count: bannersCount } = await supabase
        .from('banners')
        .select('*', { count: 'exact', head: true })
        .eq('user_id', user.id);

      // Activité récente (derniers 10 éléments modifiés)
      const recentActivity = await loadRecentActivity(user.id);

      setStats({
        resumes: {
          total: resumeStats.total,
          published: resumeStats.published,
          draft: resumeStats.draft,
          views: resumeStats.totalViews,
          downloads: resumeStats.totalDownloads,
        },
        portfolios: portfolioStats,
        banners: {
          total: bannersCount || 0,
        },
        recentActivity,
      });
    } catch (error) {
      logger.error('Erreur chargement stats dashboard', { error, userId: user.id });
    } finally {
      setLoading(false);
    }
  }, [user?.id]);

  useEffect(() => {
    loadStats();
  }, [loadStats]);

  return {
    stats,
    loading,
    refresh: loadStats,
  };
}

async function loadRecentActivity(userId: string): Promise<RecentActivity[]> {
  try {
    const activities: RecentActivity[] = [];

    // CV récents
    const { data: resumes } = await supabase
      .from('resumes')
      .select('id, title, updated_at, created_at, status')
      .eq('user_id', userId)
      .order('updated_at', { ascending: false })
      .limit(5);

    if (resumes) {
      resumes.forEach((r) => {
        activities.push({
          id: r.id,
          type: 'resume',
          action: r.status === 'published' ? 'published' : 'updated',
          title: r.title,
          timestamp: r.updated_at,
        });
      });
    }

    // Portfolios récents
    const { data: portfolios } = await supabase
      .from('portfolios')
      .select('id, title, updated_at, is_published')
      .eq('user_id', userId)
      .order('updated_at', { ascending: false })
      .limit(5);

    if (portfolios) {
      portfolios.forEach((p) => {
        activities.push({
          id: p.id,
          type: 'portfolio',
          action: p.is_published ? 'published' : 'updated',
          title: p.title,
          timestamp: p.updated_at,
        });
      });
    }

    // Bannières récentes
    const { data: banners } = await supabase
      .from('banners')
      .select('id, title, updated_at')
      .eq('user_id', userId)
      .order('updated_at', { ascending: false })
      .limit(5);

    if (banners) {
      banners.forEach((b) => {
        activities.push({
          id: b.id,
          type: 'banner',
          action: 'updated',
          title: b.title,
          timestamp: b.updated_at,
        });
      });
    }

    // Trier par date
    activities.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());

    return activities.slice(0, 10);
  } catch (error) {
    logger.error('Erreur chargement activité récente', { error, userId });
    return [];
  }
}
