import React, { useState, useEffect } from 'react';
import { SEO } from '../common/SEO';
import { X, Check } from 'lucide-react';
// import { templates, PortfolioTemplate } from '../../data/templates';
// import { modernTemplates } from '../../data/modernTemplates';
import { Logo } from '../common/Logo';
import { iPhoneThumbnail as IPhoneThumbnail } from '../portfolio/iPhoneTemplatePreview';
import { PortfolioPreview } from '../portfolio/PortfolioPreview';
import { templates, PortfolioTemplate } from '../../data/templates';

// Combiner tous les templates : existants + nouveaux modernes
// Pour l'instant on utilise la liste statique `templates` définie dans `src/data/templates`
const allTemplates: PortfolioTemplate[] = templates;

interface TemplateSelectorProps {
  onSelect: (template: PortfolioTemplate) => void;
  onClose: () => void;
}

export function TemplateSelector({ onSelect, onClose }: TemplateSelectorProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [scale, setScale] = useState<number>(0.85);

  const categories = ['all', ...Array.from(new Set(allTemplates.map(t => t.category)))];

  const filteredTemplates = selectedCategory === 'all'
    ? allTemplates
    : allTemplates.filter(t => t.category === selectedCategory);

  // Calcul du scale adaptatif selon la taille d'écran
  useEffect(() => {
    const updateScale = () => {
      const width = window.innerWidth;
      if (width < 640) {
        setScale(0.45);  // Mobile - augmenté pour meilleure visibilité
      } else if (width < 768) {
        setScale(0.5);  // Small tablet
      } else if (width < 1024) {
        setScale(0.55); // Tablet
      } else if (width < 1280) {
        setScale(0.6); // Small desktop
      } else {
        setScale(0.65); // Desktop - augmenté pour meilleure visibilité
      }
    };

    updateScale();
    window.addEventListener('resize', updateScale);
    return () => window.removeEventListener('resize', updateScale);
  }, []);

  return (
    <div className="fixed inset-0 bg-black/60 dark:bg-black/80 backdrop-blur-md z-[10000] flex items-center justify-center p-4 sm:p-6 animate-fade-in">
      {/* Template selector is a client-side modal — keep canonical pointing to the main templates hub to avoid creating category URLs */}
      <SEO
        title={selectedCategory === 'all' ? 'Templates — SnapFolioo' : `Templates — ${selectedCategory} — SnapFolioo`}
        description="Parcourez nos templates professionnels pour portfolios, CVs et bannières. Choisissez un style et personnalisez-le."
        url={'https://snapfolioo.com/templates'}
      />
      <div className="bg-white dark:bg-neutral-800 rounded-2xl max-w-7xl w-full max-h-[95vh] overflow-hidden shadow-large animate-slide-in relative z-[10001]">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 p-4 sm:p-6 border-b border-neutral-200 dark:border-neutral-700 bg-gradient-to-r from-neutral-50 to-white dark:from-neutral-800 dark:to-neutral-800">
          <div className="flex items-center gap-4">
            <Logo size="sm" showText={false} />
            <div>
              <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-neutral-900 dark:text-white">Choisir un Template</h2>
              <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 mt-1">Démarrez rapidement avec un template professionnel</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-neutral-100 dark:hover:bg-neutral-700 text-neutral-600 dark:text-neutral-300 rounded-xl transition-all duration-200 self-end sm:self-auto focus:outline-none focus:ring-2 focus:ring-brand-500 focus:ring-offset-2"
            aria-label="Fermer le sélecteur de templates"
          >
            <X className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>
        </div>

        <div className="p-4 sm:p-6 border-b border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
            <p className="text-sm text-neutral-600 dark:text-neutral-400">
              <span className="font-semibold text-brand-600 dark:text-brand-400">{filteredTemplates.length}</span>
              {' '}template{filteredTemplates.length > 1 ? 's' : ''} disponible{filteredTemplates.length > 1 ? 's' : ''}
            </p>
          </div>
          <div className="flex gap-2 flex-wrap">
            {categories.map(category => {
              const count = category === 'all'
                ? allTemplates.length
                : allTemplates.filter(t => t.category === category).length;

              return (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-xl font-semibold text-xs sm:text-sm transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:ring-offset-2 ${
                    selectedCategory === category
                      ? 'bg-gradient-to-r from-brand-600 to-brand-700 text-white shadow-medium'
                      : 'bg-neutral-100 dark:bg-neutral-700 text-neutral-600 dark:text-neutral-300 hover:bg-neutral-200 dark:hover:bg-neutral-600 hover:text-neutral-900 dark:hover:text-white'
                  }`}
                  aria-label={`Filtrer par ${category === 'all' ? 'tous les templates' : category}`}
                  aria-pressed={selectedCategory === category}
                >
                  {category === 'all' ? 'Tous' : category}
                  <span className={`ml-2 px-1.5 py-0.5 rounded-md text-[10px] font-bold ${
                    selectedCategory === category
                      ? 'bg-white/20'
                      : 'bg-neutral-200 dark:bg-neutral-600'
                  }`}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="p-4 sm:p-6 overflow-y-auto max-h-[calc(95vh-180px)] bg-white dark:bg-neutral-800">
          {filteredTemplates.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
              <div className="w-20 h-20 bg-neutral-100 dark:bg-neutral-800 rounded-full flex items-center justify-center mb-6">
                <span className="text-4xl">📋</span>
              </div>
              <h3 className="text-xl font-bold text-neutral-900 dark:text-white mb-2">
                Aucun template trouvé
              </h3>
              <p className="text-sm text-neutral-600 dark:text-neutral-400 max-w-md mb-6">
                Aucun template ne correspond à la catégorie "{selectedCategory}".
              </p>
              <button
                onClick={() => setSelectedCategory('all')}
                className="px-6 py-2.5 bg-gradient-to-r from-brand-600 to-brand-700 hover:from-brand-700 hover:to-brand-800 text-white font-semibold rounded-xl transition-all duration-200 shadow-medium"
              >
                Voir tous les templates
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
            {filteredTemplates.map(template => (
              <div
                key={template.id}
                className="group bg-white dark:bg-neutral-900 border-2 border-neutral-200 dark:border-neutral-700 rounded-2xl overflow-hidden hover:shadow-large hover:border-brand-400 dark:hover:border-brand-500 transition-all duration-300 cursor-pointer transform hover:-translate-y-2 hover:scale-[1.02] focus-within:ring-2 focus-within:ring-brand-500 focus-within:ring-offset-2"
                onClick={() => onSelect(template)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelect(template);
                  }
                }}
                aria-label={`Sélectionner le template ${template.name}`}
              >
                <div className="relative h-64 xs:h-72 sm:h-80 md:h-96 bg-gradient-to-br from-neutral-100 via-white to-neutral-50 dark:from-neutral-800 dark:via-neutral-850 dark:to-neutral-900 overflow-hidden">
                  {/* Preview réel du portfolio avec son style - réduit pour tenir dans la carte */}
                  <div className="absolute inset-0 transform origin-top-left overflow-hidden pointer-events-none" style={{
                    transform: 'scale(0.18)',
                    width: '556%',
                    height: '556%',
                    transformOrigin: 'top left'
                  }}>
                    <PortfolioPreview
                      portfolio={{
                        id: 'preview',
                        user_id: 'preview',
                        title: template.data.title,
                        slug: template.id,
                        ...template.data,
                        created_at: new Date().toISOString(),
                        updated_at: new Date().toISOString(),
                      }}
                      isMobilePreview={true}
                      forceDarkMode={false}
                    />
                  </div>

                  {/* Overlay au survol */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-6 z-20">
                    <button className="px-6 py-3 bg-gradient-to-r from-brand-600 to-brand-700 hover:from-brand-700 hover:to-brand-800 text-white font-bold rounded-xl flex items-center gap-2 shadow-large transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                      <Check className="w-5 h-5" />
                      Utiliser ce template
                    </button>
                  </div>
                </div>
                <div className="p-4 sm:p-5">
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <h3 className="text-base sm:text-lg font-bold text-neutral-900 dark:text-white line-clamp-1">{template.name}</h3>
                    <span className="px-2.5 py-1 bg-gradient-to-r from-brand-50 to-brand-100 dark:from-brand-900/30 dark:to-brand-900/30 text-brand-700 dark:text-brand-400 text-xs font-semibold rounded-lg whitespace-nowrap border border-brand-200 dark:border-brand-800/50">
                      {template.category}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 line-clamp-2 leading-relaxed">{template.description}</p>
                </div>
              </div>
            ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
