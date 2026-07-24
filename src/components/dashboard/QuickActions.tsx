import React from 'react';
import { Plus, FileText, Briefcase, Image, ArrowRight } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';

interface QuickActionsProps {
  onCreateResume: () => void;
  onCreatePortfolio: () => void;
  onCreateBanner: () => void;
}

export function QuickActions({ onCreateResume, onCreatePortfolio, onCreateBanner }: QuickActionsProps) {
  const { t } = useLanguage();

  const actions = [
    {
      label: t('dashboard.quickActions.newCv'),
      description: t('dashboard.quickActions.newCvDesc'),
      icon: FileText,
      onClick: onCreateResume,
      bgClass: 'bg-brand-600 hover:bg-brand-500',
      lightBg: 'bg-brand-50 dark:bg-brand-500/10',
      lightIcon: 'text-brand-600 dark:text-brand-400',
      shadow: 'hover:shadow-[0_8px_24px_rgba(79,70,229,0.35)]',
    },
    {
      label: t('dashboard.quickActions.newPortfolio'),
      description: t('dashboard.quickActions.newPortfolioDesc'),
      icon: Briefcase,
      onClick: onCreatePortfolio,
      bgClass: 'bg-violet-600 hover:bg-violet-500',
      lightBg: 'bg-violet-50 dark:bg-violet-500/10',
      lightIcon: 'text-violet-600 dark:text-violet-400',
      shadow: 'hover:shadow-[0_8px_24px_rgba(124,58,237,0.35)]',
    },
    {
      label: t('dashboard.quickActions.newBanner'),
      description: t('dashboard.quickActions.newBannerDesc'),
      icon: Image,
      onClick: onCreateBanner,
      bgClass: 'bg-emerald-600 hover:bg-emerald-500',
      lightBg: 'bg-emerald-50 dark:bg-emerald-500/10',
      lightIcon: 'text-emerald-600 dark:text-emerald-400',
      shadow: 'hover:shadow-[0_8px_24px_rgba(5,150,105,0.35)]',
    },
  ];

  return (
    <div className="mb-8">
      <div className="flex items-center gap-2 mb-5">
        <h3 className="text-base font-display font-bold text-neutral-900 dark:text-white tracking-tight">
          {t('dashboard.quickActions')}
        </h3>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {actions.map((action) => (
          <button
            key={action.label}
            onClick={action.onClick}
            className={`group relative flex items-center gap-4 p-5 rounded-2xl border border-neutral-200/80 dark:border-neutral-800 bg-white dark:bg-neutral-900/80 hover:-translate-y-0.5 ${action.shadow} transition-all duration-200 text-left overflow-hidden`}
          >
            {/* Subtle gradient bg on hover */}
            <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${action.lightBg}`} />

            <div className={`relative flex-shrink-0 w-11 h-11 rounded-xl ${action.bgClass} flex items-center justify-center shadow-[0_2px_8px_rgba(0,0,0,0.2),inset_0_1px_0_rgba(255,255,255,0.15)] transition-all duration-200 group-hover:scale-105`}>
              <action.icon className="w-5 h-5 text-white" strokeWidth={2} />
            </div>

            <div className="relative flex-1 min-w-0">
              <p className="font-semibold text-sm text-neutral-900 dark:text-white mb-0.5 flex items-center gap-1.5">
                {action.label}
                <Plus className="w-3.5 h-3.5 text-neutral-400 group-hover:text-neutral-700 dark:group-hover:text-neutral-300 transition-transform duration-200 group-hover:rotate-90" strokeWidth={2.5} />
              </p>
              <p className="text-xs text-neutral-500 dark:text-neutral-500 truncate">
                {action.description}
              </p>
            </div>

            <ArrowRight className="relative flex-shrink-0 w-4 h-4 text-neutral-300 dark:text-neutral-600 group-hover:text-neutral-500 dark:group-hover:text-neutral-400 group-hover:translate-x-0.5 transition-all duration-200" />
          </button>
        ))}
      </div>
    </div>
  );
}
