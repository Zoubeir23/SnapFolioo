import React from 'react';

import { Plus, FileText, Briefcase, Image, Zap } from 'lucide-react';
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
      color: 'from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700',
      iconBg: 'bg-blue-100 dark:bg-blue-900/30',
      iconColor: 'text-blue-600 dark:text-blue-400',
    },
    {
      label: t('dashboard.quickActions.newPortfolio'),
      description: t('dashboard.quickActions.newPortfolioDesc'),
      icon: Briefcase,
      onClick: onCreatePortfolio,
      color: 'from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700',
      iconBg: 'bg-purple-100 dark:bg-purple-900/30',
      iconColor: 'text-purple-600 dark:text-purple-400',
    },
    {
      label: t('dashboard.quickActions.newBanner'),
      description: t('dashboard.quickActions.newBannerDesc'),
      icon: Image,
      onClick: onCreateBanner,
      color: 'from-green-500 to-green-600 hover:from-green-600 hover:to-green-700',
      iconBg: 'bg-green-100 dark:bg-green-900/30',
      iconColor: 'text-green-600 dark:text-green-400',
    },
  ];

  return (
    <div className="mb-8">
      <div className="flex items-center gap-2 mb-4">
        <Zap className="w-5 h-5 text-yellow-500" strokeWidth={2.5} />
        <h3 className="text-lg font-bold text-neutral-900 dark:text-white">
          {t('dashboard.quickActions')}
        </h3>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {actions.map((action) => (
          <button
            key={action.label}
            onClick={action.onClick}
            className={`group relative overflow-hidden bg-gradient-to-r ${action.color} text-white rounded-xl p-6 shadow-sm hover:shadow-md transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]`}
          >
            {/* Shimmer effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-1000"></div>
            
            <div className="relative flex items-start gap-4">
              <div className={`p-3 ${action.iconBg} rounded-lg`}>
                <action.icon className={`w-6 h-6 ${action.iconColor}`} strokeWidth={2.5} />
              </div>
              
              <div className="flex-1 text-left">
                <h4 className="font-bold text-base mb-1 flex items-center gap-2">
                  {action.label}
                  <Plus className="w-4 h-4 transition-transform group-hover:rotate-90" strokeWidth={3} />
                </h4>
                <p className="text-sm text-white/90">
                  {action.description}
                </p>
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
