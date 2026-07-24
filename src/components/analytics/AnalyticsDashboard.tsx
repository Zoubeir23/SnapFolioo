/**
 * ============================================================================
 * DASHBOARD D'ANALYTICS - SNAPFOLIOO
 * ============================================================================
 *
 * Dashboard complet pour visualiser les statistiques et performances des portfolios.
 */

import React, { useEffect, useState } from 'react';
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Area,
  AreaChart
} from 'recharts';
import {
  Eye,
  Share2,
  MousePointerClick,
  TrendingUp,
  TrendingDown,
  Calendar,
  Users,
  ExternalLink,
  Activity
} from 'lucide-react';
import { supabase } from '../../lib/supabase';
import { useAuth } from '../../contexts/AuthContext';
import { Loading } from '../common/Loading';
import { useDarkMode } from '../../hooks/useDarkMode';

interface PortfolioStats {
  id: string;
  title: string;
  slug: string;
  total_views: number;
  total_shares: number;
  total_clicks: number;
  views_last_7_days: number;
  views_last_30_days: number;
  last_viewed_at: string | null;
  created_at: string;
}

interface TimeSeriesData {
  date: string;
  views: number;
  shares: number;
  clicks: number;
}

export function AnalyticsDashboard() {
  const { user } = useAuth();
  const { isDark } = useDarkMode();
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState<PortfolioStats[]>([]);
  const [timeSeriesData, setTimeSeriesData] = useState<TimeSeriesData[]>([]);
  const [selectedPeriod, setSelectedPeriod] = useState<'7d' | '30d' | '90d'>('30d');

  // Couleurs pour les graphiques
  const colors = {
    primary: '#3B82F6', // blue-600
    secondary: '#10B981', // green-500
    accent: '#F59E0B', // amber-500
    danger: '#EF4444' // red-500
  };

  // Charger les statistiques
  useEffect(() => {
    if (!user) return;

    loadStats();
  }, [user, selectedPeriod]);

  const loadStats = async () => {
    try {
      setLoading(true);

      // Charger les stats agrégées via la vue
      const { data: portfolioStats, error: statsError } = await supabase
        .from('portfolio_stats')
        .select('*')
        .eq('user_id', user!.id)
        .order('total_views', { ascending: false });

      if (statsError) throw statsError;

      setStats(portfolioStats || []);

      // Charger les données de série temporelle (7/30/90 derniers jours)
      const daysAgo = selectedPeriod === '7d' ? 7 : selectedPeriod === '30d' ? 30 : 90;
      const { data: timeData, error: timeError } = await supabase
        .from('portfolio_analytics')
        .select('created_at, event_type')
        .eq('portfolio_id', portfolioStats?.[0]?.id)
        .gte('created_at', new Date(Date.now() - daysAgo * 24 * 60 * 60 * 1000).toISOString());

      if (timeError) throw timeError;

      // Agréger par jour
      const aggregated = aggregateByDay(timeData || [], daysAgo);
      setTimeSeriesData(aggregated);
    } catch (error) {
      console.error('Erreur chargement analytics:', error);
    } finally {
      setLoading(false);
    }
  };

  // Agréger les données par jour
  const aggregateByDay = (data: any[], days: number): TimeSeriesData[] => {
    const map = new Map<string, TimeSeriesData>();

    // Initialiser les X derniers jours
    for (let i = days - 1; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      const dateStr = date.toISOString().split('T')[0];
      map.set(dateStr, {
        date: dateStr,
        views: 0,
        shares: 0,
        clicks: 0
      });
    }

    // Compter les événements
    data.forEach((item) => {
      const dateStr = item.created_at.split('T')[0];
      const existing = map.get(dateStr);

      if (existing) {
        if (item.event_type === 'view') existing.views++;
        if (item.event_type === 'share') existing.shares++;
        if (item.event_type === 'click') existing.clicks++;
      }
    });

    return Array.from(map.values()).sort((a, b) => a.date.localeCompare(b.date));
  };

  // Calculer les totaux
  const totalViews = stats.reduce((sum, s) => sum + s.total_views, 0);
  const totalShares = stats.reduce((sum, s) => sum + s.total_shares, 0);
  const totalClicks = stats.reduce((sum, s) => sum + s.total_clicks, 0);

  // Calculer les tendances (7 derniers jours vs précédents)
  const viewsTrend = stats.reduce((sum, s) => sum + s.views_last_7_days, 0);
  const viewsPrevious = stats.reduce((sum, s) => sum + (s.views_last_30_days - s.views_last_7_days), 0) / 3;
  const viewsTrendPercent = viewsPrevious > 0 ? ((viewsTrend - viewsPrevious) / viewsPrevious) * 100 : 0;

  // CTR (Click-Through Rate)
  const ctr = totalViews > 0 ? (totalClicks / totalViews) * 100 : 0;

  if (loading) {
    return (
      <div className="p-8">
        <Loading text="Chargement des analytics..." />
      </div>
    );
  }

  if (stats.length === 0) {
    return (
      <div className="p-8 text-center">
        <Activity className="w-16 h-16 text-neutral-400 dark:text-neutral-600 mx-auto mb-4" />
        <h3 className="text-xl font-bold text-neutral-900 dark:text-white mb-2">
          Aucune donnée disponible
        </h3>
        <p className="text-neutral-600 dark:text-neutral-400">
          Publiez des portfolios pour commencer à voir des analytics
        </p>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-neutral-900 dark:text-white mb-2">
            Analytics
          </h1>
          <p className="text-neutral-600 dark:text-neutral-400">
            Suivez les performances de vos portfolios
          </p>
        </div>

        {/* Sélecteur de période */}
        <div className="flex items-center gap-2 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-lg p-1">
          {(['7d', '30d', '90d'] as const).map((period) => (
            <button
              key={period}
              onClick={() => setSelectedPeriod(period)}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                selectedPeriod === period
                  ? 'bg-blue-600 text-white'
                  : 'text-neutral-600 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-800'
              }`}
            >
              {period === '7d' ? '7 jours' : period === '30d' ? '30 jours' : '90 jours'}
            </button>
          ))}
        </div>
      </div>

      {/* Cartes de statistiques */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total Vues */}
        <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-xl p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/20 rounded-lg flex items-center justify-center">
              <Eye className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            </div>
            {viewsTrendPercent !== 0 && (
              <div
                className={`flex items-center gap-1 text-sm font-medium ${
                  viewsTrendPercent > 0
                    ? 'text-green-600 dark:text-green-400'
                    : 'text-red-600 dark:text-red-400'
                }`}
              >
                {viewsTrendPercent > 0 ? (
                  <TrendingUp className="w-4 h-4" />
                ) : (
                  <TrendingDown className="w-4 h-4" />
                )}
                <span>{Math.abs(viewsTrendPercent).toFixed(1)}%</span>
              </div>
            )}
          </div>
          <h3 className="text-2xl font-bold text-neutral-900 dark:text-white mb-1">
            {totalViews.toLocaleString()}
          </h3>
          <p className="text-sm text-neutral-600 dark:text-neutral-400">Vues totales</p>
        </div>

        {/* Total Partages */}
        <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-xl p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-green-100 dark:bg-green-900/20 rounded-lg flex items-center justify-center">
              <Share2 className="w-6 h-6 text-green-600 dark:text-green-400" />
            </div>
          </div>
          <h3 className="text-2xl font-bold text-neutral-900 dark:text-white mb-1">
            {totalShares.toLocaleString()}
          </h3>
          <p className="text-sm text-neutral-600 dark:text-neutral-400">Partages</p>
        </div>

        {/* Total Clics */}
        <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-xl p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-amber-100 dark:bg-amber-900/20 rounded-lg flex items-center justify-center">
              <MousePointerClick className="w-6 h-6 text-amber-600 dark:text-amber-400" />
            </div>
          </div>
          <h3 className="text-2xl font-bold text-neutral-900 dark:text-white mb-1">
            {totalClicks.toLocaleString()}
          </h3>
          <p className="text-sm text-neutral-600 dark:text-neutral-400">Clics</p>
        </div>

        {/* CTR */}
        <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-xl p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/20 rounded-lg flex items-center justify-center">
              <Activity className="w-6 h-6 text-purple-600 dark:text-purple-400" />
            </div>
          </div>
          <h3 className="text-2xl font-bold text-neutral-900 dark:text-white mb-1">
            {ctr.toFixed(2)}%
          </h3>
          <p className="text-sm text-neutral-600 dark:text-neutral-400">Taux de clic (CTR)</p>
        </div>
      </div>

      {/* Graphique de tendance */}
      <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-xl p-6">
        <h3 className="text-lg font-bold text-neutral-900 dark:text-white mb-6">
          Évolution des vues
        </h3>
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={timeSeriesData}>
            <CartesianGrid strokeDasharray="3 3" stroke={isDark ? '#374151' : '#E5E7EB'} />
            <XAxis
              dataKey="date"
              stroke={isDark ? '#9CA3AF' : '#6B7280'}
              tick={{ fill: isDark ? '#9CA3AF' : '#6B7280' }}
              tickFormatter={(date) => new Date(date).toLocaleDateString('fr-FR', { day: '2-digit', month: 'short' })}
            />
            <YAxis stroke={isDark ? '#9CA3AF' : '#6B7280'} tick={{ fill: isDark ? '#9CA3AF' : '#6B7280' }} />
            <Tooltip
              contentStyle={{
                backgroundColor: isDark ? '#1F2937' : '#FFFFFF',
                border: `1px solid ${isDark ? '#374151' : '#E5E7EB'}`,
                borderRadius: '0.5rem',
                color: isDark ? '#F3F4F6' : '#111827'
              }}
            />
            <Legend />
            <Area
              type="monotone"
              dataKey="views"
              name="Vues"
              stroke={colors.primary}
              fill={colors.primary}
              fillOpacity={0.2}
            />
            <Area
              type="monotone"
              dataKey="shares"
              name="Partages"
              stroke={colors.secondary}
              fill={colors.secondary}
              fillOpacity={0.2}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Top Portfolios */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Tableau des portfolios */}
        <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-xl p-6">
          <h3 className="text-lg font-bold text-neutral-900 dark:text-white mb-4">
            Vos portfolios
          </h3>
          <div className="space-y-3">
            {stats.slice(0, 5).map((portfolio) => (
              <div
                key={portfolio.id}
                className="flex items-center justify-between p-3 bg-neutral-50 dark:bg-neutral-800 rounded-lg"
              >
                <div className="flex-1">
                  <h4 className="font-semibold text-neutral-900 dark:text-white">
                    {portfolio.title}
                  </h4>
                  <div className="flex items-center gap-3 mt-1 text-sm text-neutral-600 dark:text-neutral-400">
                    <span className="flex items-center gap-1">
                      <Eye className="w-3 h-3" />
                      {portfolio.total_views}
                    </span>
                    <span className="flex items-center gap-1">
                      <Share2 className="w-3 h-3" />
                      {portfolio.total_shares}
                    </span>
                  </div>
                </div>
                <a
                  href={`/?portfolio=${portfolio.slug}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 hover:bg-neutral-200 dark:hover:bg-neutral-700 rounded-lg transition-colors"
                >
                  <ExternalLink className="w-4 h-4 text-neutral-600 dark:text-neutral-400" />
                </a>
              </div>
            ))}
          </div>
        </div>

        {/* Graphique en camembert */}
        <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-xl p-6">
          <h3 className="text-lg font-bold text-neutral-900 dark:text-white mb-4">
            Répartition des vues
          </h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={stats.slice(0, 5).map((s) => ({
                  name: s.title,
                  value: s.total_views
                }))}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={(entry) => `${entry.name}: ${entry.value}`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {stats.slice(0, 5).map((_, index) => (
                  <Cell key={`cell-${index}`} fill={Object.values(colors)[index % Object.values(colors).length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
