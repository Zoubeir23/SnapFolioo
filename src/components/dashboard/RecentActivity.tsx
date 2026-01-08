import React from 'react';

import { Clock, FileText, Briefcase, Image } from 'lucide-react';
import type { RecentActivity } from '../../hooks/useDashboardStats';
import { useLanguage } from '../../contexts/LanguageContext';

interface RecentActivityProps {
  activities: RecentActivity[];
  loading: boolean;
}

export function RecentActivityComponent({ activities, loading }: RecentActivityProps) {
  const { t, language } = useLanguage();

  const getIcon = (type: RecentActivity['type']) => {
    switch (type) {
      case 'resume':
        return FileText;
      case 'portfolio':
        return Briefcase;
      case 'banner':
        return Image;
    }
  };

  const getActionText = (action: RecentActivity['action']) => {
    switch (action) {
      case 'created':
        return t('dashboard.recentActivity.created');
      case 'updated':
        return t('dashboard.recentActivity.modified');
      case 'published':
        return t('dashboard.recentActivity.published');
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

  if (loading) {
    return (
      <div className="bg-white dark:bg-neutral-800 rounded-xl p-6 shadow-sm border border-neutral-100 dark:border-neutral-700">
        <h3 className="text-lg font-bold text-neutral-900 dark:text-white mb-4 flex items-center gap-2">
          <Clock className="w-5 h-5" />
          {t('dashboard.recentActivity')}
        </h3>
        <div className="space-y-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="animate-pulse flex items-center gap-3">
              <div className="w-8 h-8 bg-neutral-200 dark:bg-neutral-700 rounded-full"></div>
              <div className="flex-1">
                <div className="h-4 bg-neutral-200 dark:bg-neutral-700 rounded w-2/3 mb-2"></div>
                <div className="h-3 bg-neutral-200 dark:bg-neutral-700 rounded w-1/3"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (activities.length === 0) {
    return (
      <div className="bg-white dark:bg-neutral-800 rounded-xl p-6 shadow-sm border border-neutral-100 dark:border-neutral-700">
        <h3 className="text-lg font-bold text-neutral-900 dark:text-white mb-4 flex items-center gap-2">
          <Clock className="w-5 h-5" />
          {t('dashboard.recentActivity')}
        </h3>
        <p className="text-sm text-neutral-500 dark:text-neutral-400 text-center py-8">
          {t('dashboard.recentActivity.empty')}
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-neutral-800 rounded-xl p-6 shadow-sm border border-neutral-100 dark:border-neutral-700">
      <h3 className="text-lg font-bold text-neutral-900 dark:text-white mb-4 flex items-center gap-2">
        <Clock className="w-5 h-5" />
        {t('dashboard.recentActivity')}
      </h3>
      
      <div className="space-y-3">
        {activities.map((activity) => {
          const Icon = getIcon(activity.type);
          return (
            <div
              key={`${activity.type}-${activity.id}`}
              className="flex items-center gap-3 p-2 rounded-lg hover:bg-neutral-50 dark:hover:bg-neutral-700/50 transition-colors"
            >
              <div className="p-2 bg-neutral-100 dark:bg-neutral-700 rounded-lg">
                <Icon className="w-4 h-4 text-neutral-600 dark:text-neutral-400" strokeWidth={2} />
              </div>
              
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-neutral-900 dark:text-white truncate">
                  {activity.title}
                </p>
                <p className="text-xs text-neutral-500 dark:text-neutral-400">
                  {getActionText(activity.action)} • {getTimeAgo(activity.timestamp)}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
