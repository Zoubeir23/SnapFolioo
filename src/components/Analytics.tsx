import { useState, useEffect } from 'react';
import { BarChart3, Eye, MousePointerClick, Download, TrendingUp, Calendar } from 'lucide-react';
import { supabase } from '../lib/supabase';

interface AnalyticsProps {
  portfolioId: string;
}

interface AnalyticsStat {
  label: string;
  value: number;
  icon: any;
  color: string;
  change?: number;
}

export function Analytics({ portfolioId }: AnalyticsProps) {
  const [stats, setStats] = useState<AnalyticsStat[]>([]);
  const [loading, setLoading] = useState(true);
  const [period, setPeriod] = useState<'7d' | '30d' | '90d'>('30d');

  useEffect(() => {
    loadAnalytics();
  }, [portfolioId, period]);

  const loadAnalytics = async () => {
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
    } catch (error) {
      console.error('Error loading analytics:', error);
    } finally {
      setLoading(false);
    }
  };

  const trackEvent = async (eventType: string, eventData?: any) => {
    try {
      await supabase.from('analytics').insert([
        {
          portfolio_id: portfolioId,
          event_type: eventType,
          event_data: eventData,
          user_agent: navigator.userAgent,
        },
      ]);
    } catch (error) {
      console.error('Error tracking event:', error);
    }
  };

  const colorClasses = {
    blue: 'bg-blue-50 text-blue-600 border-blue-100',
    green: 'bg-green-50 text-green-600 border-green-100',
    purple: 'bg-purple-50 text-purple-600 border-purple-100',
    orange: 'bg-orange-50 text-orange-600 border-orange-100',
  };

  return (
    <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
      <div className="p-6 border-b border-slate-200">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
              <BarChart3 className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-900">Analytics</h3>
              <p className="text-sm text-slate-500">Statistiques de votre portfolio</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-slate-400" />
            <select
              value={period}
              onChange={(e) => setPeriod(e.target.value as any)}
              className="px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-sm font-medium text-slate-700 outline-none focus:ring-2 focus:ring-blue-600"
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
          <div className="inline-block w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
          <p className="mt-4 text-slate-600">Chargement des analytics...</p>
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
            <div className="mt-8 text-center py-8 bg-slate-50 rounded-lg border border-slate-200">
              <BarChart3 className="w-12 h-12 text-slate-300 mx-auto mb-3" />
              <p className="text-slate-600 font-semibold">Aucune donnée pour cette période</p>
              <p className="text-sm text-slate-500 mt-1">
                Les analytics commenceront à apparaître dès que votre portfolio sera consulté
              </p>
            </div>
          )}

          <div className="mt-6 p-4 bg-blue-50 border border-blue-100 rounded-lg">
            <p className="text-sm text-blue-900 font-medium flex items-center gap-2">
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
  const trackEvent = async (eventType: string, eventData?: any) => {
    try {
      await supabase.from('analytics').insert([
        {
          portfolio_id: portfolioId,
          event_type: eventType,
          event_data: eventData,
          user_agent: navigator.userAgent,
        },
      ]);
    } catch (error) {
      console.error('Error tracking event:', error);
    }
  };

  const trackView = () => trackEvent('view');
  const trackClick = (target: string) => trackEvent('click', { target });
  const trackDownload = (file: string) => trackEvent('download', { file });

  return { trackView, trackClick, trackDownload };
}
