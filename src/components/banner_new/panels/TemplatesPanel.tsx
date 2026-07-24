import React, { useState } from 'react';
import { TEMPLATES, CATEGORIES, DOMAINS } from '../data/templates';
import { getIconById } from '../data/iconsMap';

interface TemplatesPanelProps {
  onSelect?: (templateId: string) => void;
}

export function TemplatesPanel({ onSelect }: TemplatesPanelProps) {
  const [activeCategory, setActiveCategory] = useState('all');
  const [activeDomain, setActiveDomain] = useState('all');

  const filtered = TEMPLATES.filter(t => {
    if (activeCategory !== 'all' && t.category.toLowerCase() !== activeCategory) return false;
    // Domain filtering logic would go here if we had domain data on templates
    return true;
  });

  return (
    <div className="fixed md:relative inset-0 md:inset-auto top-14 md:top-0 bottom-16 md:bottom-0 w-full md:w-[320px] h-auto md:h-full bg-white dark:bg-neutral-900 border-r-0 md:border-r border-neutral-200 dark:border-neutral-800 flex flex-col z-40 md:z-auto md:shrink-0 overflow-hidden">
      {/* Header */}
      <div className="p-4 md:p-5 border-b border-neutral-200 dark:border-neutral-800">
        <h2 className="text-base md:text-lg font-bold text-neutral-900 dark:text-white">Modèles</h2>
        <div className="mt-2 md:mt-3">
          <h3 className="text-xs md:text-sm font-semibold text-neutral-700 dark:text-neutral-300">Choisissez votre domaine</h3>
          <p className="text-[10px] md:text-xs text-neutral-500 dark:text-neutral-400 mt-1">Sélectionnez une catégorie pour trouver des modèles adaptés.</p>
        </div>
      </div>

      {/* Filters (Category Tabs) */}
      <div className="flex items-center gap-2 px-4 md:px-5 py-3 md:py-4 border-b border-neutral-200 dark:border-neutral-800 overflow-x-auto scrollbar-hide">
        {CATEGORIES.map(cat => (
          <button
            key={cat.id}
            onClick={() => setActiveCategory(cat.id)}
            className={`
              px-3 py-1.5 text-xs font-medium rounded-lg border transition-all whitespace-nowrap
              ${activeCategory === cat.id
                ? 'bg-gradient-to-r from-brand-500 to-brand-600 text-white border-transparent shadow-md'
                : 'bg-white dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400 border-neutral-200 dark:border-neutral-700 hover:border-brand-400 dark:hover:border-brand-500 hover:text-brand-600 dark:hover:text-brand-400'
              }
            `}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Domain Tags (Scrollable) */}
      <div className="px-4 md:px-5 py-2 md:py-3 overflow-x-auto whitespace-nowrap scrollbar-hide flex gap-2 border-b border-neutral-200 dark:border-neutral-800">
        {DOMAINS.map(domain => (
          <button
            key={domain.id}
            onClick={() => setActiveDomain(domain.id)}
            className={`
              px-3 py-1 text-[11px] font-medium rounded-lg transition-all
              ${activeDomain === domain.id
                ? 'bg-brand-50 dark:bg-brand-900/20 text-brand-600 dark:text-brand-400'
                : 'text-neutral-600 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-800'
              }
            `}
          >
            {domain.label}
          </button>
        ))}
      </div>

      {/* Count */}
      <div className="px-4 md:px-5 py-2 md:py-3 text-xs text-neutral-600 dark:text-neutral-400 font-semibold bg-neutral-50 dark:bg-neutral-800/50">
        {filtered.length} modèles
      </div>

      {/* List - Grid on mobile, single column on desktop panel */}
      <div className="flex-1 overflow-y-auto p-3 md:p-5 custom-scrollbar">
        <div className="grid grid-cols-2 md:grid-cols-1 gap-3">
        {filtered.map(template => (
          <div
            key={template.id}
            className="group cursor-pointer rounded-xl border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800/50 hover:shadow-lg hover:shadow-brand-500/10 hover:border-brand-400 dark:hover:border-brand-500 transition-all duration-200 overflow-hidden"
          >
            {/* Preview Area */}
            <div
              className="h-[100px] md:h-[130px] w-full relative overflow-hidden"
              style={{
                background: template.backgroundColor || 'linear-gradient(135deg, #6366F1 0%, #4338CA 100%)'
              }}
            >
              {/* Template Content Preview */}
              <div className="absolute inset-0 flex flex-col items-center justify-center p-4">
                <h3
                  className="text-sm font-bold mb-1 text-center"
                  style={{ color: template.textColor || '#FFFFFF' }}
                >
                  {template.name}
                </h3>
                <p
                  className="text-[10px] text-center opacity-90"
                  style={{ color: template.textColor || '#FFFFFF' }}
                >
                  {template.role}
                </p>

                {/* Icons Display */}
                {template.icons && template.icons.length > 0 && (
                  <div className="flex gap-1.5 mt-3">
                    {template.icons.slice(0, 4).map(iconId => {
                      const icon = getIconById(iconId);
                      return icon ? (
                        <div key={iconId} className="w-6 h-6 bg-white/20 backdrop-blur-sm rounded-md p-1 flex items-center justify-center">
                          <img src={icon.src} alt={icon.label} className="w-full h-full object-contain" />
                        </div>
                      ) : null;
                    })}
                  </div>
                )}
              </div>

              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <button
                  onClick={() => onSelect?.(template.id)}
                  className="bg-white dark:bg-neutral-900 text-xs font-semibold px-4 py-2.5 rounded-lg shadow-xl text-brand-600 dark:text-brand-400 hover:scale-105 transition-transform"
                >
                  Utiliser ce modèle
                </button>
              </div>
            </div>

            {/* Info Footer */}
            <div className="p-3 bg-white dark:bg-neutral-800">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-neutral-900 dark:text-white truncate max-w-[180px]">{template.name}</span>
                {template.stats && (
                  <span className="text-[10px] text-neutral-500 dark:text-neutral-400 flex items-center gap-1">
                     ♥ {template.stats}
                  </span>
                )}
              </div>
              <div className="flex gap-1.5 mt-2 flex-wrap">
                {template.tags?.map(tag => (
                   <span key={tag} className="text-[9px] px-2 py-1 bg-neutral-100 dark:bg-neutral-700 text-neutral-600 dark:text-neutral-400 rounded-md font-medium">
                     {tag}
                   </span>
                ))}
                {!template.tags && template.role && (
                   <span className="text-[9px] px-2 py-1 bg-neutral-100 dark:bg-neutral-700 text-neutral-600 dark:text-neutral-400 rounded-md font-medium">
                     {template.role}
                   </span>
                )}
              </div>
            </div>
          </div>
        ))}
        </div>
      </div>
    </div>
  );
}
