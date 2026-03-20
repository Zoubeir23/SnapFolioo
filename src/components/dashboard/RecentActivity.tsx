import React from 'react';

import { Clock, FileText, Briefcase, Image } from 'lucide-react';
import type { RecentActivity } from '../../hooks/useDashboardStats';
import { useLanguage } from '../../contexts/LanguageContext';

interface RecentActivityProps {
  activities: RecentActivity[];
  loading: boolean;
}

const TYPE_CONFIG = {
  resume: { icon: FileText, color: 'text-brand-600 dark:text-brand-400', bg: 'bg-brand-50 dark:bg-brand-500/10' },
  portfolio: { icon: Briefcase, color: 'text-violet-600 dark:text-violet-400', bg: 'bg-violet-50 dark:bg-violet-500/10' },
  banner: { icon: Image, color: 'text-emerald-600 dark:text-emerald-400', bg: 'bg-emerald-50 dark:bg-emerald-500/10' },
};

export function RecentActivityComponent({ activities, loading }: RecentActivityProps) {
  const { t, language } = useLanguage();

  const getActionText = (action: RecentActivity['action']) => {
    switch (action) {
      case 'created': return t('dashboard.recentActivity.created');
      case 'updated': return t('dashboard.recentActivity.modified');
      case 'published': return t('dashboard.recentActivity.published');
    }
  };

  const getTimeAgo = (timestamp: string) => {
    const now = new Date();
    const date = new Date(timestamp);
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMins / 60);
    const diffDays = Math.floor(diffHours / 24);
    const locale = language === 'fr' ? 'fr-FR' : 'en-US';

    if (diffMins < 1) return t('dashboard.recentActivity.justNow');
    if (diffMins < 60) return t('dashboard.recentActivity.minutesAgo').replace('{count}', String(diffMins));
    if (diffHours < 24) return t('dashboard.recentActivity.hoursAgo').replace('{count}', String(diffHours));
    if (diffDays === 1) return t('dashboard.recentActivity.yesterday');
    if (diffDays < 7) return t('dashboard.recentActivity.daysAgo').replace('{count}', String(diffDays));
    return date.toLocaleDateString(locale, { day: 'numeric', month: 'short' });
  };

  const sectionHeader = (
    <h3 className="text-sm font-bold text-neutral-900 dark:text-white mb-4 flex items-center gap-2 tracking-tight"
      style={{ fontFamily: '"Plus Jakarta Sans", system-ui, sans-serif' }}>
      <Clock className="w-4 h-4 text-neutral-400 dark:text-neutral-500" />
      {t('dashboard.recentActivity')}
    </h3>
  );

  if (loading) {
    return (
      <div className="bg-white dark:bg-neutral-900/80 rounded-2xl p-6 border border-neutral-200/80 dark:border-neutral-800">
        {sectionHeader}
        <div className="space-y-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="animate-pulse flex items-center gap-3">
              <div className="w-9 h-9 bg-neutral-100 dark:bg-neutral-800 rounded-xl flex-shrink-0"></div>
              <div className="flex-1">
                <div className="h-3.5 bg-neutral-100 dark:bg-neutral-800 rounded-lg w-2/3 mb-2"></div>
                <div className="h-3 bg-neutral-100 dark:bg-neutral-800 rounded-lg w-1/3"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (activities.length === 0) {
    return (
      <div className="bg-white dark:bg-neutral-900/80 rounded-2xl p-6 border border-neutral-200/80 dark:border-neutral-800">
        {sectionHeader}
        <div className="py-8 text-center">
          <div className="w-12 h-12 rounded-2xl bg-neutral-50 dark:bg-neutral-800 flex items-center justify-center mx-auto mb-3">
            <Clock className="w-5 h-5 text-neutral-300 dark:text-neutral-600" />
          </div>
          <p className="text-sm text-neutral-400 dark:text-neutral-500">
            {t('dashboard.recentActivity.empty')}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-neutral-900/80 rounded-2xl p-6 border border-neutral-200/80 dark:border-neutral-800">
      {sectionHeader}

      <div className="space-y-1">
        {activities.map((activity) => {
          const config = TYPE_CONFIG[activity.type] || TYPE_CONFIG.resume;
          const Icon = config.icon;
          return (
            <div
              key={`${activity.type}-${activity.id}`}
              className="group flex items-center gap-3 p-2 rounded-xl hover:bg-neutral-50 dark:hover:bg-neutral-800/60 transition-colors duration-150"
            >
              <div className={`flex-shrink-0 w-9 h-9 ${config.bg} rounded-xl flex items-center justify-center transition-transform duration-200 group-hover:scale-105`}>
                <Icon className={`w-4 h-4 ${config.color}`} strokeWidth={2} />
              </div>

              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-neutral-900 dark:text-white truncate leading-5">
                  {activity.title}
                </p>
                <p className="text-xs text-neutral-400 dark:text-neutral-500 leading-4">
                  {getActionText(activity.action)} · {getTimeAgo(activity.timestamp)}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
