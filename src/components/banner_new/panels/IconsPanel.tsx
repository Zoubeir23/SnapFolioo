import React, { useState } from 'react';
import { ALL_ICONS, ICON_CATEGORIES, getIconsByCategory } from '../data/iconsMap';
import { useLanguage } from '../../../contexts/LanguageContext';
import { useBannerStore } from '../store/bannerStore';

export function IconsPanel() {
  const { t } = useLanguage();
  const { addElement } = useBannerStore();
  const [activeCategory, setActiveCategory] = useState('all');
  const filteredIcons = getIconsByCategory(activeCategory);

  const handleSelectIcon = (iconId: string) => {
      addElement({
          type: 'icon',
          content: iconId,
          x: 150,
          y: 150,
          width: 60,
          height: 60,
          rotation: 0,
          opacity: 1,
          zIndex: 10,
          style: {}
      });
  };

  return (
    <div className="fixed md:relative inset-0 md:inset-auto top-14 md:top-0 bottom-16 md:bottom-0 w-full md:w-[320px] h-auto md:h-full bg-white dark:bg-neutral-900 border-r-0 md:border-r border-neutral-200 dark:border-neutral-800 flex flex-col z-40 md:z-auto md:shrink-0 overflow-hidden transition-all">
      <div className="p-4 md:p-5 border-b border-neutral-200 dark:border-neutral-800">
        <h2 className="text-base md:text-lg font-bold text-neutral-900 dark:text-white">{t('banner.icons.title')}</h2>
        <p className="text-[10px] md:text-xs text-neutral-500 dark:text-neutral-400 mt-1">{t('banner.icons.description')}</p>
      </div>

      {/* Category Filter */}
      <div className="px-4 md:px-5 py-2 md:py-3 border-b border-neutral-200 dark:border-neutral-800 overflow-x-auto scrollbar-hide">
        <div className="flex gap-2 whitespace-nowrap">
          {ICON_CATEGORIES.map(cat => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-2.5 md:px-3 py-1 md:py-1.5 text-[10px] md:text-xs font-medium rounded-lg transition-all ${
                activeCategory === cat.id
                  ? 'bg-brand-600 text-white'
                  : 'bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400 hover:bg-neutral-200 dark:hover:bg-neutral-700'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Count */}
      <div className="px-4 md:px-5 py-2 text-[10px] md:text-xs text-neutral-500 dark:text-neutral-400">
        {filteredIcons.length} icônes
      </div>

      <div className="p-3 md:p-5 flex-1 overflow-y-auto custom-scrollbar">
        <div className="grid grid-cols-4 md:grid-cols-3 gap-2 md:gap-3">
          {filteredIcons.map((item) => (
            <button
              key={item.id}
              onClick={() => handleSelectIcon(item.id)}
              className="aspect-square flex flex-col items-center justify-center gap-1 md:gap-2 bg-white dark:bg-neutral-800 rounded-lg md:rounded-xl border border-neutral-200 dark:border-neutral-700 hover:border-brand-500 dark:hover:border-brand-400 hover:bg-brand-50 dark:hover:bg-brand-900/20 hover:shadow-lg active:scale-95 md:hover:scale-105 transition-all group shadow-soft"
            >
              <img src={item.src} alt={item.label} className="w-8 md:w-10 h-8 md:h-10 object-contain group-hover:scale-110 transition-transform" />
              <span className="text-[8px] md:text-[10px] font-medium text-neutral-600 dark:text-neutral-400 group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors truncate max-w-full px-1">{item.label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
