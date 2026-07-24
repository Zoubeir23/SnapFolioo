import React, { useState, useEffect, useCallback } from 'react';
import { SEO } from '../common/SEO';
import { BarChart3, Eye, MousePointerClick, Download, TrendingUp, Calendar } from 'lucide-react';
import { supabase } from '../../lib/supabase';
import { logger } from '../../lib/logger';

interface AnalyticsProps {
  portfolioId: string;
}

interface AnalyticsStat {
  label: string;
  value: number;
  icon: React.ComponentType<{ className?: string }>;
  color: string;
  change?: number;
}

export function Analytics({ portfolioId }: AnalyticsProps) {
  const [stats, setStats] = useState<AnalyticsStat[]>([]);
  const [loading, setLoading] = useState(true);
  const [period, setPeriod] = useState<'7d' | '30d' | '90d'>('30d');

  const loadAnalytics = useCallback(async () => {
    try {
      setLoading(true);

      // Calculer la date de début basée sur la période
      const daysAgo = period === '7d' ? 7 : period === '30d' ? 30 : 90;
      const startDate = new Date();
      startDate.setDate(startDate.getDate() - daysAgo);

      // Charger les analytics
      const { data, error } = await supabase
        .from('analytics')
        .select('event_type, created_at')
        .eq('portfolio_id', portfolioId)
        .gte('created_at', startDate.toISOString());

      if (error) throw error;

      // Calculer les statistiques
      const views = data?.filter(d => d.event_type === 'view').length || 0;
      const clicks = data?.filter(d => d.event_type === 'click').length || 0;
      const downloads = data?.filter(d => d.event_type === 'download').length || 0;

      // Calculer le taux d'engagement (clics / vues)
      const engagementRate = views > 0 ? Math.round((clicks / views) * 100) : 0;

      setStats([
        {
          label: 'Vues totales',
          value: views,
          icon: Eye,
          color: 'blue',
        },
        {
          label: 'Clics',
          value: clicks,
          icon: MousePointerClick,
          color: 'green',
        },
        {
          label: 'Téléchargements',
          value: downloads,
          icon: Download,
          color: 'purple',
        },
        {
          label: 'Taux d\'engagement',
          value: engagementRate,
          icon: TrendingUp,
          color: 'orange',
        },
      ]);
    } catch (error: unknown) {
      logger.error('Error loading analytics', error);
    } finally {
      setLoading(false);
    }
  }, [portfolioId, period]);

  useEffect(() => {
    loadAnalytics();
  }, [loadAnalytics]);

  const colorClasses = {
    blue: 'bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 border-blue-100 dark:border-blue-800',
    green: 'bg-green-50 dark:bg-green-900/30 text-green-600 dark:text-green-400 border-green-100 dark:border-green-800',
    purple: 'bg-purple-50 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 border-purple-100 dark:border-purple-800',
    orange: 'bg-orange-50 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400 border-orange-100 dark:border-orange-800',
  };

  return (
    <div className="bg-white dark:bg-neutral-800 rounded-xl border border-neutral-200 dark:border-neutral-700 overflow-hidden">
      <SEO
        title="Analytics — SnapFolioo"
        description="Consultez les statistiques et performances de votre portfolio : vues, clics et téléchargements." 
        url="https://snapfolioo.com/analytics"
      />
      <div className="p-6 border-b border-neutral-200 dark:border-neutral-700">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-brand-100 dark:bg-brand-900/30 rounded-xl flex items-center justify-center">
              <BarChart3 className="w-5 h-5 text-brand-600 dark:text-brand-400" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-neutral-900 dark:text-white">Analytics</h3>
              <p className="text-sm text-neutral-500 dark:text-neutral-400">Statistiques de votre portfolio</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-neutral-400 dark:text-neutral-500" />
            <select
              value={period}
              onChange={(e) => setPeriod(e.target.value as '7d' | '30d' | '90d')}
              className="px-3 py-1.5 bg-neutral-50 dark:bg-neutral-700 border border-neutral-200 dark:border-neutral-600 rounded-xl text-sm font-medium text-neutral-700 dark:text-neutral-200 outline-none focus:ring-2 focus:ring-brand-600 dark:focus:ring-brand-500"
            >
              <option value="7d">7 derniers jours</option>
              <option value="30d">30 derniers jours</option>
              <option value="90d">90 derniers jours</option>
            </select>
          </div>
        </div>
      </div>

      {loading ? (
        <div className="p-12 text-center">
          <div className="inline-block w-8 h-8 border-4 border-blue-600 dark:border-blue-400 border-t-transparent rounded-full animate-spin"></div>
          <p className="mt-4 text-neutral-600 dark:text-neutral-400">Chargement des analytics...</p>
        </div>
      ) : (
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div
                  key={index}
                  className={`p-6 rounded-xl border-2 transition hover:shadow-md ${
                    colorClasses[stat.color as keyof typeof colorClasses]
                  }`}
                >
                  <div className="flex items-start justify-between mb-3">
                    <Icon className="w-6 h-6" />
                    {stat.change !== undefined && (
                      <span
                        className={`text-xs font-bold px-2 py-1 rounded ${
                          stat.change > 0
                            ? 'bg-green-100 text-green-700'
                            : 'bg-red-100 text-red-700'
                        }`}
                      >
                        {stat.change > 0 ? '+' : ''}
                        {stat.change}%
                      </span>
                    )}
                  </div>
                  <p className="text-2xl font-bold mb-1">
                    {stat.label === 'Taux d\'engagement' ? `${stat.value}%` : stat.value.toLocaleString()}
                  </p>
                  <p className="text-sm opacity-80">{stat.label}</p>
                </div>
              );
            })}
          </div>

          {stats.every(s => s.value === 0) && (
            <div className="mt-8 text-center py-8 bg-neutral-50 dark:bg-neutral-700/50 rounded-xl border border-neutral-200 dark:border-neutral-600">
              <BarChart3 className="w-12 h-12 text-neutral-300 dark:text-neutral-600 mx-auto mb-3" />
              <p className="text-neutral-600 dark:text-neutral-300 font-semibold">Aucune donnée pour cette période</p>
              <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-1">
                Les analytics commenceront à apparaître dès que votre portfolio sera consulté
              </p>
            </div>
          )}

          <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-900/30 border border-blue-100 dark:border-blue-800 rounded-lg">
            <p className="text-sm text-blue-900 dark:text-blue-200 font-medium flex items-center gap-2">
              <TrendingUp className="w-4 h-4" />
              Les analytics sont automatiquement collectées pour les portfolios publiés
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

// Hook pour tracker les événements facilement
export function useAnalytics(portfolioId: string) {
  const trackEvent = async (eventType: string, eventData?: Record<string, string | number | boolean | null>) => {
    try {
      await supabase.from('analytics').insert([
        {
          portfolio_id: portfolioId,
          event_type: eventType,
          event_data: eventData,
          user_agent: navigator.userAgent,
        },
      ]);
    } catch (error: unknown) {
      logger.error('Error tracking event', error);
    }
  };

  const trackView = () => trackEvent('view');
  const trackClick = (target: string) => trackEvent('click', { target });
  const trackDownload = (file: string) => trackEvent('download', { file });

  return { trackView, trackClick, trackDownload };
}
