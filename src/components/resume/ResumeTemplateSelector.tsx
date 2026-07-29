import { useState, useEffect } from 'react';
import { SEO } from '../common/SEO';
import { X, Check } from 'lucide-react';
import { resumeTemplates, ResumeTemplate } from '../../data/resumeTemplates';
import { Logo } from '../common/Logo';
import { useEscapeKey } from '../../hooks/useEscapeKey';

interface ResumeTemplateSelectorProps {
  onSelect: (template: ResumeTemplate) => void;
  onClose: () => void;
}

export function ResumeTemplateSelector({ onSelect, onClose }: ResumeTemplateSelectorProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  
  const categories = ['all', ...Array.from(new Set(resumeTemplates.map(t => t.category)))];

  const filteredTemplates = selectedCategory === 'all'
    ? resumeTemplates
    : resumeTemplates.filter(t => t.category === selectedCategory);

  useEffect(() => {
    // Prevent scrolling when modal is open
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, []);

  useEscapeKey(onClose);

  return (
    <div role="dialog" aria-modal="true" aria-label="Sélectionner un modèle de CV" className="fixed inset-0 bg-black/60 dark:bg-black/80 backdrop-blur-md z-[10000] flex items-center justify-center p-4 sm:p-6 animate-fade-in">
      <SEO
        title="Modèles de CV — SnapFolioo"
        description="Choisissez un modèle de CV professionnel pour démarrer rapidement et personnaliser votre présentation."
        url="https://snapfolioo.com/resume/templates"
      />
      <div className="bg-white dark:bg-neutral-800 rounded-2xl max-w-7xl w-full max-h-[95vh] overflow-hidden shadow-large animate-slide-in relative z-[10001] flex flex-col">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 p-4 sm:p-6 border-b border-neutral-200 dark:border-neutral-700 bg-gradient-to-r from-neutral-50 to-white dark:from-neutral-800 dark:to-neutral-800 flex-shrink-0">
          <div className="flex items-center gap-4">
            <Logo size="sm" showText={false} />
            <div>
              <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-neutral-900 dark:text-white">Choisir un modèle de CV</h2>
              <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 mt-1">
                Démarrez avec un design professionnel et personnalisez-le
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-neutral-100 dark:hover:bg-neutral-700 text-neutral-600 dark:text-neutral-300 rounded-xl transition-all duration-200 self-end sm:self-auto focus:outline-none focus:ring-2 focus:ring-brand-500 focus:ring-offset-2"
            aria-label="Fermer"
          >
            <X className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>
        </div>

        {/* Filters */}
        <div className="p-4 sm:p-6 border-b border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 flex-shrink-0">
          <div className="flex flex-wrap gap-2">
            {categories.map(category => {
              const count = category === 'all'
                ? resumeTemplates.length
                : resumeTemplates.filter(t => t.category === category).length;

              return (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-xl font-semibold text-xs sm:text-sm transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:ring-offset-2 ${
                    selectedCategory === category
                      ? 'bg-gradient-to-r from-brand-600 to-brand-700 text-white shadow-medium'
                      : 'bg-neutral-100 dark:bg-neutral-700 text-neutral-600 dark:text-neutral-300 hover:bg-neutral-200 dark:hover:bg-neutral-600 hover:text-neutral-900 dark:hover:text-white'
                  }`}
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

        {/* Grid */}
        <div className="p-4 sm:p-6 overflow-y-auto bg-neutral-50 dark:bg-neutral-900/50 flex-1">
          {filteredTemplates.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
              <div className="w-20 h-20 bg-neutral-100 dark:bg-neutral-800 rounded-full flex items-center justify-center mb-6">
                <span className="text-4xl">📋</span>
              </div>
              <h3 className="text-xl font-bold text-neutral-900 dark:text-white mb-2">
                Aucun modèle trouvé
              </h3>
              <p className="text-sm text-neutral-600 dark:text-neutral-400 max-w-md mb-6">
                Aucun modèle ne correspond à la catégorie "{selectedCategory}".
              </p>
              <button
                onClick={() => setSelectedCategory('all')}
                className="px-6 py-2.5 bg-brand-600 text-white font-semibold rounded-xl"
              >
                Voir tous les modèles
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredTemplates.map(template => (
              <div
                key={template.id}
                className="group bg-white dark:bg-neutral-800 border-2 border-neutral-200 dark:border-neutral-700 rounded-2xl overflow-hidden hover:shadow-xl hover:border-brand-500 transition-all duration-300 cursor-pointer transform hover:-translate-y-1"
                onClick={() => onSelect(template)}
              >
                {/* Thumbnail */}
                <div className="relative aspect-[1/1.4] bg-neutral-100 dark:bg-neutral-900 overflow-hidden">
                  <img 
                    src={template.thumbnail} 
                    alt={template.name}
                    className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                  
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center p-4">
                    <button className="px-6 py-3 bg-brand-600 hover:bg-brand-700 text-white font-bold rounded-xl flex items-center gap-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 shadow-lg">
                      <Check className="w-5 h-5" />
                      Choisir ce modèle
                    </button>
                  </div>
                </div>

                <div className="p-4">
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <h3 className="text-lg font-bold text-neutral-900 dark:text-white line-clamp-1">
                      {template.name}
                    </h3>
                    <span className="px-2 py-1 bg-brand-50 dark:bg-brand-900/30 text-brand-700 dark:text-brand-300 text-xs font-semibold rounded-lg border border-brand-200 dark:border-brand-800/50 whitespace-nowrap">
                      {template.category}
                    </span>
                  </div>
                  <p className="text-sm text-neutral-500 dark:text-neutral-400 line-clamp-2">
                    {template.description}
                  </p>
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
