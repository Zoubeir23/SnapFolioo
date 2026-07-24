import React from 'react';
import { FileText, Briefcase, Image, Eye } from 'lucide-react';
import type { DashboardStats } from '../../hooks/useDashboardStats';
import { useLanguage } from '../../contexts/LanguageContext';

interface DashboardStatsProps {
  stats: DashboardStats | null;
  loading: boolean;
}

export function DashboardStatsComponent({ stats, loading }: DashboardStatsProps) {
  const { t } = useLanguage();

  if (loading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="bg-white dark:bg-neutral-900 rounded-2xl p-6 border border-neutral-200/80 dark:border-neutral-800 animate-pulse">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-neutral-100 dark:bg-neutral-800 rounded-xl"></div>
            </div>
            <div className="h-7 bg-neutral-100 dark:bg-neutral-800 rounded-lg w-1/3 mb-2"></div>
            <div className="h-4 bg-neutral-100 dark:bg-neutral-800 rounded w-2/3 mb-1"></div>
            <div className="h-3 bg-neutral-100 dark:bg-neutral-800 rounded w-1/2"></div>
          </div>
        ))}
      </div>
    );
  }

  if (!stats) return null;

  const statCards = [
    {
      label: t('dashboard.stats.totalCv'),
      value: stats.resumes.total,
      subtext: `${stats.resumes.published} ${t('dashboard.stats.published')}`,
      icon: FileText,
      gradient: 'from-brand-500/10 to-brand-600/5 dark:from-brand-500/20 dark:to-brand-600/10',
      iconGradient: 'from-brand-500 to-brand-600',
      iconColor: 'text-white',
      accent: 'border-brand-500/20 dark:border-brand-500/30',
      valueColor: 'text-neutral-900 dark:text-white',
    },
    {
      label: t('dashboard.stats.portfolios'),
      value: stats.portfolios.total,
      subtext: `${stats.portfolios.published} ${t('dashboard.stats.published')}`,
      icon: Briefcase,
      gradient: 'from-violet-500/10 to-purple-600/5 dark:from-violet-500/20 dark:to-purple-600/10',
      iconGradient: 'from-violet-500 to-purple-600',
      iconColor: 'text-white',
      accent: 'border-violet-500/20 dark:border-violet-500/30',
      valueColor: 'text-neutral-900 dark:text-white',
    },
    {
      label: t('dashboard.stats.banners'),
      value: stats.banners.total,
      subtext: t('dashboard.stats.linkedin'),
      icon: Image,
      gradient: 'from-emerald-500/10 to-teal-600/5 dark:from-emerald-500/20 dark:to-teal-600/10',
      iconGradient: 'from-emerald-500 to-teal-600',
      iconColor: 'text-white',
      accent: 'border-emerald-500/20 dark:border-emerald-500/30',
      valueColor: 'text-neutral-900 dark:text-white',
    },
    {
      label: t('dashboard.stats.totalViews'),
      value: stats.resumes.views + stats.portfolios.views,
      subtext: `${stats.resumes.downloads} ${t('dashboard.stats.downloads')}`,
      icon: Eye,
      gradient: 'from-amber-500/10 to-orange-600/5 dark:from-amber-500/20 dark:to-orange-600/10',
      iconGradient: 'from-amber-500 to-orange-500',
      iconColor: 'text-white',
      accent: 'border-amber-500/20 dark:border-amber-500/30',
      valueColor: 'text-neutral-900 dark:text-white',
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      {statCards.map((card, i) => (
        <div
          key={card.label}
          className={`group relative overflow-hidden bg-gradient-to-br ${card.gradient} rounded-2xl p-6 border ${card.accent} hover:-translate-y-1 hover:shadow-[0_16px_40px_rgba(0,0,0,0.08),0_4px_12px_rgba(99,102,241,0.08)] dark:hover:shadow-[0_16px_40px_rgba(0,0,0,0.5),0_4px_12px_rgba(99,102,241,0.12)] transition-all duration-300`}
          style={{ animationDelay: `${i * 80}ms` }}
        >
          {/* Decorative background circle */}
          <div className="absolute -right-4 -top-4 w-24 h-24 rounded-full bg-white/30 dark:bg-white/5 blur-2xl pointer-events-none" />

          <div className="flex items-center justify-between mb-4 relative">
            <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${card.iconGradient} shadow-[0_4px_12px_rgba(0,0,0,0.15)] flex items-center justify-center transition-transform duration-300 group-hover:scale-110`}>
              <card.icon className={`w-5 h-5 ${card.iconColor}`} strokeWidth={2} />
            </div>
          </div>

          <p className={`text-3xl font-display font-bold ${card.valueColor} mb-1 tracking-tight`}>
            {card.value.toLocaleString()}
          </p>

          <p className="text-sm font-semibold text-neutral-700 dark:text-neutral-300 mb-0.5">
            {card.label}
          </p>

          <p className="text-xs text-neutral-500 dark:text-neutral-500">
            {card.subtext}
          </p>
        </div>
      ))}
    </div>
  );
}
