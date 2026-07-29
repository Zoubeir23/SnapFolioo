import { useState } from 'react';
import { SEO } from '../common/SEO';
import { TEMPLATES } from './data/templates';
import { Layout, Sparkles, Search, X } from 'lucide-react';
import { getIconById } from './data/iconsMap';
import type { Template } from './data/templates';
import { useEscapeKey } from '../../hooks/useEscapeKey';

export interface BannerTemplateSelectorProps {
  onSelect: (template?: Template) => void;
  onClose: () => void;
}

// Catégories de templates
const TEMPLATE_CATEGORIES = [
  { id: 'all', label: 'Tous', count: TEMPLATES.length },
  { id: 'gradient', label: 'Gradients', count: TEMPLATES.filter(t => t.type === 'gradient').length },
  { id: 'solid', label: 'Solides', count: TEMPLATES.filter(t => t.type === 'solid').length },
  { id: 'mesh', label: 'Mesh', count: TEMPLATES.filter(t => t.type === 'mesh').length },
];

export function BannerTemplateSelector({ onSelect, onClose }: BannerTemplateSelectorProps) {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [hoveredTemplate, setHoveredTemplate] = useState<string | null>(null);

  useEscapeKey(onClose);

  // Filtrer les templates
  const filteredTemplates = TEMPLATES.filter(template => {
    const matchesCategory = selectedCategory === 'all' || template.type === selectedCategory;
    const matchesSearch = !searchQuery || 
      template.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      template.role.toLowerCase().includes(searchQuery.toLowerCase()) ||
      template.tags?.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  return (
    <div role="dialog" aria-modal="true" aria-label="Sélectionner un template de bannière" className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      {/* Modal — canonicaliser vers la page de création de bannière pour éviter d'exposer des URLs de filtre */}
      <SEO
        title={selectedCategory === 'all' ? 'Bannières — SnapFolioo' : `Bannières — ${selectedCategory} — SnapFolioo`}
        description="Choisissez et personnalisez une bannière LinkedIn professionnelle pour partager votre profil." 
        url={'https://snapfolioo.com/banner/create'}
      />
      <div className="w-full max-w-6xl bg-white dark:bg-neutral-900 rounded-2xl shadow-2xl flex flex-col max-h-[90vh] overflow-hidden animate-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-neutral-200 dark:border-neutral-800 bg-gradient-to-r from-brand-50 to-purple-50 dark:from-neutral-900 dark:to-neutral-900">
          <div>
            <div className="flex items-center gap-2">
              <Sparkles className="w-6 h-6 text-brand-500" />
              <h3 className="text-2xl font-bold text-neutral-900 dark:text-white">Choisir un modèle</h3>
            </div>
            <p className="text-sm text-neutral-600 dark:text-neutral-400 mt-1">
              {filteredTemplates.length} modèles disponibles • Styles variés et personnalisables
            </p>
          </div>
          <button 
            onClick={onClose}
            className="p-2.5 hover:bg-white dark:hover:bg-neutral-800 rounded-full text-neutral-500 hover:text-neutral-900 dark:hover:text-white transition-all shadow-sm hover:shadow-md"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Filters Bar */}
        <div className="px-6 py-4 bg-neutral-50 dark:bg-neutral-800/50 border-b border-neutral-200 dark:border-neutral-800 flex flex-col sm:flex-row gap-4">
          {/* Search */}
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Rechercher un modèle..."
              className="w-full pl-10 pr-4 py-2.5 bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500"
            />
          </div>

          {/* Category Tabs */}
          <div className="flex gap-2 overflow-x-auto">
            {TEMPLATE_CATEGORIES.map(cat => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-all ${
                  selectedCategory === cat.id
                    ? 'bg-brand-500 text-white shadow-lg shadow-brand-500/25'
                    : 'bg-white dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-700 border border-neutral-200 dark:border-neutral-700'
                }`}
              >
                {cat.label}
                <span className={`ml-1.5 px-1.5 py-0.5 rounded-full text-[10px] ${
                  selectedCategory === cat.id 
                    ? 'bg-white/20 text-white' 
                    : 'bg-neutral-100 dark:bg-neutral-700 text-neutral-500 dark:text-neutral-400'
                }`}>
                  {cat.count}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                
                {/* Blank Template Option */}
                <div 
                    onClick={() => onSelect(undefined)}
                    className="group cursor-pointer aspect-[4/1.5] bg-white dark:bg-neutral-800 border-2 border-dashed border-neutral-300 dark:border-neutral-600 rounded-xl flex flex-col items-center justify-center hover:border-brand-500 hover:bg-brand-50 dark:hover:bg-brand-900/20 transition-all text-neutral-400 hover:text-brand-500"
                >
                    <div className="p-3 rounded-full bg-neutral-100 dark:bg-neutral-700 group-hover:bg-white dark:group-hover:bg-neutral-800 mb-2 transition-all group-hover:scale-110">
                        <Layout className="w-6 h-6" />
                    </div>
                    <span className="font-semibold text-sm">Bannière vierge</span>
                    <span className="text-[10px] text-neutral-400 mt-0.5">Partir de zéro</span>
                </div>

                {/* Templates Grid */}
                {filteredTemplates.map(template => (
                    <div 
                        key={template.id}
                        onClick={() => onSelect(template)}
                        onMouseEnter={() => setHoveredTemplate(template.id)}
                        onMouseLeave={() => setHoveredTemplate(null)}
                        className="group flex flex-col gap-2 cursor-pointer"
                    >
                        {/* Template Preview Card */}
                        <div 
                          className="aspect-[4/1.5] rounded-xl overflow-hidden relative shadow-sm transition-all duration-300 group-hover:shadow-xl group-hover:ring-2 group-hover:ring-brand-500 group-hover:ring-offset-2 dark:ring-offset-neutral-900"
                          style={{ background: template.backgroundColor }}
                        >
                             {/* Content Preview */}
                             <div className="absolute inset-0 p-4 flex flex-col justify-center">
                               <h4 
                                 className="text-lg font-bold truncate"
                                 style={{ color: template.textColor }}
                               >
                                 {template.name}
                               </h4>
                               <p 
                                 className="text-xs opacity-80 truncate"
                                 style={{ color: template.textColor }}
                               >
                                 {template.role}
                               </p>
                               
                               {/* Icons Preview */}
                               {template.icons && template.icons.length > 0 && (
                                 <div className="flex gap-1.5 mt-2">
                                   {template.icons.slice(0, 4).map(iconId => {
                                     const icon = getIconById(iconId);
                                     return icon ? (
                                       <div 
                                         key={iconId} 
                                         className="w-5 h-5 bg-white/20 backdrop-blur-sm rounded p-0.5"
                                       >
                                         <img 
                                           src={icon.src} 
                                           alt={icon.label} 
                                           className="w-full h-full object-contain"
                                         />
                                       </div>
                                     ) : null;
                                   })}
                                   {template.icons.length > 4 && (
                                     <div 
                                       className="w-5 h-5 bg-white/20 backdrop-blur-sm rounded flex items-center justify-center text-[8px] font-bold"
                                       style={{ color: template.textColor }}
                                     >
                                       +{template.icons.length - 4}
                                     </div>
                                   )}
                                 </div>
                               )}
                             </div>

                             {/* Hover Overlay */}
                             <div className={`absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all flex items-center justify-center ${hoveredTemplate === template.id ? 'opacity-100' : 'opacity-0'}`}>
                               <span className="px-3 py-1.5 bg-white rounded-full text-xs font-semibold text-neutral-900 shadow-lg transform scale-90 group-hover:scale-100 transition-transform">
                                 Utiliser ce modèle
                               </span>
                             </div>
                        </div>

                        {/* Template Info */}
                        <div className="px-1">
                            <h4 className="font-semibold text-sm text-neutral-900 dark:text-white group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors truncate">
                                {template.name}
                            </h4>
                            <div className="flex items-center gap-2 mt-0.5">
                                <span className={`px-2 py-0.5 rounded-full text-[9px] font-medium uppercase tracking-wide ${
                                  template.type === 'gradient' 
                                    ? 'bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400' 
                                    : template.type === 'solid'
                                      ? 'bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400'
                                      : 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400'
                                }`}>
                                    {template.type || 'gradient'}
                                </span>
                                {template.tags?.slice(0, 2).map(tag => (
                                  <span key={tag} className="text-[9px] text-neutral-400 dark:text-neutral-500">
                                    #{tag}
                                  </span>
                                ))}
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* No Results */}
            {filteredTemplates.length === 0 && (
              <div className="flex flex-col items-center justify-center py-16 text-neutral-400">
                <Search className="w-12 h-12 mb-4 opacity-50" />
                <p className="text-lg font-medium">Aucun modèle trouvé</p>
                <p className="text-sm">Essayez de modifier vos filtres</p>
              </div>
            )}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-800/50 flex justify-between items-center">
            <p className="text-xs text-neutral-500">
              💡 Tous les modèles sont entièrement personnalisables après sélection
            </p>
            <button 
                onClick={onClose}
                className="px-5 py-2 text-sm font-medium text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 rounded-lg hover:border-neutral-300 dark:hover:border-neutral-600 transition-all"
            >
                Annuler
            </button>
        </div>

      </div>
    </div>
  );
}

export default BannerTemplateSelector;
