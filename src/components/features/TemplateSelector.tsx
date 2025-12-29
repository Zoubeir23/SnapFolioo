import { useState, useEffect } from 'react';
import { X, Check } from 'lucide-react';
import { templates, PortfolioTemplate } from '../../data/templates';
import { Logo } from '../common/Logo';
import { iPhoneThumbnail as IPhoneThumbnail } from '../portfolio/iPhoneTemplatePreview';

interface TemplateSelectorProps {
  onSelect: (template: PortfolioTemplate) => void;
  onClose: () => void;
}

export function TemplateSelector({ onSelect, onClose }: TemplateSelectorProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [scale, setScale] = useState<number>(0.85);

  const categories = ['all', ...Array.from(new Set(templates.map(t => t.category)))];

  const filteredTemplates = selectedCategory === 'all'
    ? templates
    : templates.filter(t => t.category === selectedCategory);

  // Calcul du scale adaptatif selon la taille d'écran
  useEffect(() => {
    const updateScale = () => {
      const width = window.innerWidth;
      if (width < 640) {
        setScale(0.35);  // Mobile - réduit pour tenir dans la carte
      } else if (width < 768) {
        setScale(0.4);  // Small tablet
      } else if (width < 1024) {
        setScale(0.42); // Tablet
      } else if (width < 1280) {
        setScale(0.45); // Small desktop
      } else {
        setScale(0.48); // Desktop - optimisé pour la hauteur de carte
      }
    };

    updateScale();
    window.addEventListener('resize', updateScale);
    return () => window.removeEventListener('resize', updateScale);
  }, []);

  return (
    <div className="fixed inset-0 bg-black/60 dark:bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4 sm:p-6 animate-fade-in">
      <div className="bg-white dark:bg-neutral-800 rounded-2xl max-w-7xl w-full max-h-[95vh] overflow-hidden shadow-large animate-slide-in">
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
          <div className="flex gap-2 flex-wrap">
            {categories.map(category => (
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
              </button>
            ))}
          </div>
        </div>

        <div className="p-4 sm:p-6 overflow-y-auto max-h-[calc(95vh-180px)] bg-white dark:bg-neutral-800">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
            {filteredTemplates.map(template => (
              <div
                key={template.id}
                className="group bg-white dark:bg-neutral-900 border-2 border-neutral-200 dark:border-neutral-700 rounded-2xl overflow-hidden hover:shadow-large hover:border-brand-300 dark:hover:border-brand-600 transition-all duration-300 cursor-pointer transform hover:-translate-y-1 focus-within:ring-2 focus-within:ring-brand-500 focus-within:ring-offset-2"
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
                <div className="relative h-48 xs:h-56 sm:h-64 md:h-72 bg-gradient-to-br from-neutral-50 to-neutral-100 dark:from-neutral-900 dark:to-neutral-950 overflow-hidden flex items-center justify-center p-2 sm:p-4">
                  {/* Mockup iPhone avec thumbnail */}
                  <div className="transform group-hover:scale-105 transition-transform duration-500 flex items-center justify-center">
                    <IPhoneThumbnail
                      imageUrl={template.thumbnail}
                      alt={template.name}
                      scale={scale}
                      className="group-hover:shadow-large transition-shadow duration-500"
                    />
                  </div>
                  
                  {/* Overlay au survol */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-4 z-10">
                    <button className="px-6 py-3 bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white font-bold rounded-xl flex items-center gap-2 shadow-large transform group-hover:scale-105 transition-transform">
                      <Check className="w-5 h-5" />
                      Utiliser ce template
                    </button>
                  </div>
                  
                  {/* Badge catégorie */}
                  <div className="absolute top-3 left-3 opacity-0 group-hover:opacity-100 transition-opacity z-10">
                    <span className="px-3 py-1 bg-white/90 dark:bg-neutral-800/90 backdrop-blur-sm text-neutral-900 dark:text-white text-xs font-semibold rounded-full shadow-medium">
                      {template.category}
                    </span>
                  </div>
                </div>
                <div className="p-4 sm:p-5">
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <h3 className="text-base sm:text-lg font-bold text-neutral-900 dark:text-white line-clamp-1">{template.name}</h3>
                    <span className="px-2 py-1 bg-gradient-to-r from-brand-50 to-brand-100 dark:from-brand-900/30 dark:to-brand-900/30 text-brand-700 dark:text-brand-400 text-xs font-semibold rounded-xl whitespace-nowrap">
                      {template.category}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 line-clamp-2">{template.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
