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
          <div key={i} className="bg-white dark:bg-neutral-800 rounded-xl p-6 shadow-sm animate-pulse">
            <div className="h-4 bg-neutral-200 dark:bg-neutral-700 rounded w-1/2 mb-3"></div>
            <div className="h-8 bg-neutral-200 dark:bg-neutral-700 rounded w-1/3"></div>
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
      color: 'text-blue-600 dark:text-blue-400',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20',
    },
    {
      label: t('dashboard.stats.portfolios'),
      value: stats.portfolios.total,
      subtext: `${stats.portfolios.published} ${t('dashboard.stats.published')}`,
      icon: Briefcase,
      color: 'text-purple-600 dark:text-purple-400',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20',
    },
    {
      label: t('dashboard.stats.banners'),
      value: stats.banners.total,
      subtext: t('dashboard.stats.linkedin'),
      icon: Image,
      color: 'text-green-600 dark:text-green-400',
      bgColor: 'bg-green-50 dark:bg-green-900/20',
    },
    {
      label: t('dashboard.stats.totalViews'),
      value: stats.resumes.views + stats.portfolios.views,
      subtext: `${stats.resumes.downloads} ${t('dashboard.stats.downloads')}`,
      icon: Eye,
      color: 'text-orange-600 dark:text-orange-400',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20',
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      {statCards.map((card) => (
        <div
          key={card.label}
          className="group bg-white dark:bg-neutral-800 rounded-xl p-6 shadow-sm hover:shadow-md transition-all duration-200 border border-neutral-100 dark:border-neutral-700 hover:border-brand-500 dark:hover:border-brand-400"
        >
          <div className="flex items-center justify-between mb-4">
            <div className={`p-3 rounded-lg ${card.bgColor} transition-transform group-hover:scale-110`}>
              <card.icon className={`w-6 h-6 ${card.color}`} strokeWidth={2.5} />
            </div>
          </div>
          
          <h3 className="text-2xl font-bold text-neutral-900 dark:text-white mb-1">
            {card.value.toLocaleString()}
          </h3>
          
          <p className="text-sm font-medium text-neutral-600 dark:text-neutral-400 mb-1">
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
