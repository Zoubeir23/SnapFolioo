import { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { Portfolio, supabase } from '../../lib/supabase';
import {
  Home as HomeIcon,
  User,
  Zap,
  Image as ImageIcon,
  Briefcase,
  MessageSquare,
  Newspaper,
  Palette,
  Search,
  History,
  Monitor,
  Smartphone,
  Eye,
  Rocket,
  CheckCheck,
  Upload,
  Sparkles,
} from 'lucide-react';
import { PortfolioPreview } from '../portfolio/PortfolioPreview';
import { downloadHTML } from '../../utils/htmlExporter';
import { ImageUploader } from '../features/ImageUploader';
import { SEOPanel } from './SEOPanel';
import { VersionHistory } from '../features/VersionHistory';
import { useDebouncedCallback } from '../../hooks/useDebouncedCallback';
import { ErrorNotification } from '../common/ErrorNotification';
import { Logo } from '../common/Logo';
import { useDarkMode } from '../../hooks/useDarkMode';
import { logger } from '../../lib/logger';
import { EmptyState } from '../ui/EmptyState';
import { AIGeneratorModal } from '../ai/AIGeneratorModal';

interface EditorStudioProps {
  portfolio: Portfolio;
  onBack: () => void;
  onUpdate: (portfolio: Portfolio) => void;
}

type Section = 'hero' | 'profile' | 'services' | 'projects' | 'experience' | 'testimonials' | 'blog' | 'style' | 'seo' | 'history';
type Viewport = 'desktop' | 'mobile';

export function EditorStudio({ portfolio, onBack, onUpdate }: EditorStudioProps) {
  const [activeSection, setActiveSection] = useState<Section>('hero');
  const [viewport, setViewport] = useState<Viewport>('desktop');
  const [data, setData] = useState(portfolio);
  const [saving, setSaving] = useState(false);
  const [lastSaved, setLastSaved] = useState<Date | null>(null);
  const [showImageUploader, setShowImageUploader] = useState(false);
  const [currentImageField, setCurrentImageField] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showPreview, setShowPreview] = useState(false); // Toggle Edit/Preview sur mobile
  const [showAIModal, setShowAIModal] = useState(false);
  const [aiSection, setAiSection] = useState<'hero' | 'profile' | 'services' | 'projects' | 'experience' | 'testimonials' | 'blog'>('hero');
  const { isDark } = useDarkMode();
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const savePortfolio = useCallback(async () => {
    try {
      setSaving(true);
      setError(null);

      if (!data.id) {
        throw new Error('ID du portfolio manquant');
      }

      // Valider et nettoyer les données avant sauvegarde
      const { validatePortfolio, sanitizePortfolio } = await import('../../utils/portfolioValidation');
      const sanitizedData = sanitizePortfolio(data);
      const validation = validatePortfolio(sanitizedData);

      if (!validation.valid) {
        throw new Error(`Erreurs de validation: ${validation.errors.join(', ')}`);
      }

      const { data: updated, error } = await supabase
        .from('portfolios')
        .update({
          title: sanitizedData.title?.trim() || 'Sans titre',
          hero_data: sanitizedData.hero_data,
          profile_data: sanitizedData.profile_data,
          services: sanitizedData.services || [],
          skills: sanitizedData.skills || [],
          projects: sanitizedData.projects || [],
          experience: sanitizedData.experience || [],
          testimonials: sanitizedData.testimonials || [],
          blog_posts: sanitizedData.blog_posts || [],
          style_config: sanitizedData.style_config,
          is_published: sanitizedData.is_published,
          updated_at: new Date().toISOString(),
        })
        .eq('id', data.id)
        .select()
        .maybeSingle();

      if (error) {
        logger.error('Erreur de sauvegarde', error);
        throw new Error(`Erreur de sauvegarde: ${error.message}`);
      }

      if (updated) {
        onUpdate(updated);
        setLastSaved(new Date());
      }
    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : 'Erreur de sauvegarde inconnue';
      logger.error('Erreur de sauvegarde', err);
      setError(errorMessage);
    } finally {
      setSaving(false);
    }
  }, [data, onUpdate]);

  // Debounce de la sauvegarde automatique (5 secondes pour réduire les requêtes)
  const debouncedSave = useDebouncedCallback(savePortfolio, 5000);

  useEffect(() => {
    debouncedSave();
  }, [data, debouncedSave]);

  // Gestion parfaite du scroll pour le preview mobile iPhone
  useEffect(() => {
    if (viewport === 'mobile' && scrollContainerRef.current) {
      const scrollContainer = scrollContainerRef.current;

      // Fonction agressive pour forcer le scroll en haut
      const forceScrollToTop = () => {
        // Méthode 1: Direct
        scrollContainer.scrollTop = 0;
        scrollContainer.scrollLeft = 0;
        
        // Méthode 2: Via scrollTo
        scrollContainer.scrollTo({ top: 0, left: 0, behavior: 'auto' });
        
        // Méthode 3: Via scrollIntoView sur le premier élément
        const firstChild = scrollContainer.firstElementChild as HTMLElement;
        if (firstChild) {
          firstChild.scrollIntoView({ block: 'start', behavior: 'auto' });
        }
      };

      // Fonction pour garantir que le contenu commence en haut et que le scroll fonctionne
      const resetScroll = () => {
        // Forcer immédiatement
        forceScrollToTop();

        // Utiliser plusieurs techniques pour garantir le reset
        requestAnimationFrame(() => {
          forceScrollToTop();
          
          requestAnimationFrame(() => {
            forceScrollToTop();
            
            // Vérifier que la navigation est bien en haut et visible
            const nav = scrollContainer.querySelector('nav');
            if (nav) {
              const navRect = nav.getBoundingClientRect();
              const containerRect = scrollContainer.getBoundingClientRect();
              
              // Si la nav n'est pas alignée avec le top du conteneur, forcer le scroll
              const navOffset = navRect.top - containerRect.top;
              if (navOffset > 2 || navOffset < -2) {
                forceScrollToTop();
                // Forcer à nouveau après un court délai
                setTimeout(() => {
                  forceScrollToTop();
                }, 10);
                setTimeout(() => {
                  forceScrollToTop();
                }, 50);
              }
            }
          });
        });
      };

      // Fonction pour s'assurer que le scroll peut remonter en haut
      const ensureScrollable = () => {
        // S'assurer qu'il n'y a pas de limite de scroll minimale
        scrollContainer.style.overscrollBehavior = 'none';
        scrollContainer.style.overscrollBehaviorY = 'none';
        
        // S'assurer que scrollTop peut être mis à 0
        if (scrollContainer.scrollTop > 0) {
          forceScrollToTop();
        }
      };

      // Attendre que le contenu soit rendu avant de reset
      const initializeScroll = () => {
        // Attendre que le DOM soit prêt
        if (scrollContainer.children.length > 0) {
          resetScroll();
          ensureScrollable();
        } else {
          // Si pas encore de contenu, réessayer
          setTimeout(initializeScroll, 50);
        }
      };

      // Forcer immédiatement au changement de viewport
      forceScrollToTop();

      // Exécuter après plusieurs frames pour garantir que le contenu est rendu
      const timeouts = [
        setTimeout(initializeScroll, 0),
        setTimeout(initializeScroll, 50),
        setTimeout(initializeScroll, 100),
        setTimeout(initializeScroll, 200),
        setTimeout(initializeScroll, 500),
        setTimeout(initializeScroll, 1000), // Ajout d'un délai plus long pour les rendus lents
      ];

      // Observer les changements de taille et de contenu
      const resizeObserver = new ResizeObserver(() => {
        // Ne reset que si on est proche du haut pour ne pas interrompre le scroll utilisateur
        if (scrollContainer.scrollTop < 10) {
          resetScroll();
        }
        ensureScrollable();
      });
      resizeObserver.observe(scrollContainer);

      // Observer les mutations du DOM pour détecter les changements de contenu
      const mutationObserver = new MutationObserver(() => {
        // Reset seulement si on est déjà en haut
        if (scrollContainer.scrollTop < 10) {
          setTimeout(() => {
            forceScrollToTop();
          }, 0);
        }
      });
      mutationObserver.observe(scrollContainer, {
        childList: true,
        subtree: true
      });

      // Nettoyer
      return () => {
        timeouts.forEach(clearTimeout);
        resizeObserver.disconnect();
        mutationObserver.disconnect();
      };
    }
  }, [viewport, data]);

  // Raccourci clavier Ctrl+S pour sauvegarde manuelle
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 's') {
        e.preventDefault();
        savePortfolio();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [savePortfolio]);

  const updateData = useCallback((key: keyof Portfolio, value: unknown) => {
    setData((prevData) => {
      const newData = { ...prevData, [key]: value };
      return newData as Portfolio;
    });
  }, []);

  const openImageUploader = (field: string) => {
    setCurrentImageField(field);
    setShowImageUploader(true);
  };

  const handleImageUpload = (url: string) => {
    if (!currentImageField) return;

    const parts = currentImageField.split('.');
    if (parts[0] === 'hero_data') {
      updateData('hero_data', { ...data.hero_data, [parts[1]]: url });
    } else if (parts[0] === 'profile_data') {
      updateData('profile_data', { ...data.profile_data, [parts[1]]: url });
    }

    setShowImageUploader(false);
    setCurrentImageField(null);
  };

  const sections = useMemo(() => [
    { id: 'hero', icon: HomeIcon, label: 'Accueil & Hero' },
    { id: 'profile', icon: User, label: 'Profil & Bio' },
    { id: 'services', icon: Zap, label: 'Services & Skills' },
    { id: 'projects', icon: ImageIcon, label: 'Portfolio' },
    { id: 'experience', icon: Briefcase, label: 'CV & Parcours' },
    { id: 'testimonials', icon: MessageSquare, label: 'Témoignages' },
    { id: 'blog', icon: Newspaper, label: 'Blog / News' },
  ] as const, []);


  const formatTime = (date: Date | null) => {
    if (!date) return '';
    return date.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <>
      {error && (
        <ErrorNotification
          message={error}
          onClose={() => setError(null)}
        />
      )}
      {showImageUploader && (
        <ImageUploader
          onUploadComplete={handleImageUpload}
          onClose={() => {
            setShowImageUploader(false);
            setCurrentImageField(null);
          }}
          currentImage={currentImageField ?
            (currentImageField.includes('hero_data') ? data.hero_data.bgImage : data.profile_data.avatar)
            : undefined
          }
        />
      )}

      {/* Layout Studio */}
      <div className="h-screen max-h-screen flex overflow-hidden overscroll-none bg-neutral-50 dark:bg-neutral-900 text-neutral-900 dark:text-white selection:bg-brand-500 selection:text-white" style={{ overscrollBehavior: 'none' }}>
        {/* Menu mobile overlay */}
        {mobileMenuOpen && (
          <div
            className="lg:hidden fixed inset-0 bg-black/50 z-30"
            onClick={() => setMobileMenuOpen(false)}
          />
        )}

        {/* Menu mobile drawer - Caché sur desktop */}
        <nav className={`lg:hidden fixed left-0 top-0 h-full w-64 xs:w-72 sm:w-80 flex flex-col items-start py-4 xs:py-6 border-r border-neutral-200 dark:border-white/10 bg-white dark:bg-neutral-900 z-40 transform transition-transform duration-300 ${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
          }`}>
          <div className="w-full px-3 xs:px-4 mb-4 xs:mb-6">
            <Logo size="sm" showText={false} className="xs:hidden" />
            <Logo size="md" showText={true} className="hidden xs:flex" />
          </div>
          <div className="flex-1 w-full px-2 space-y-2 overflow-y-auto">
            {sections.map((section) => {
              const Icon = section.icon;
              const isActive = activeSection === section.id;
              return (
                <button
                  key={section.id}
                  onClick={() => {
                    setActiveSection(section.id as Section);
                    setMobileMenuOpen(false);
                  }}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${isActive
                    ? 'bg-brand-100 dark:bg-white/10 text-brand-700 dark:text-white'
                    : 'text-neutral-500 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-white/5'
                    }`}
                >
                  <Icon size={20} />
                  <span className="font-medium">{section.label}</span>
                </button>
              );
            })}
          </div>
          <div className="w-full px-2 space-y-2 border-t border-neutral-200 dark:border-white/10 pt-4">
            <button
              onClick={() => {
                setActiveSection('style');
                setMobileMenuOpen(false);
              }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition ${activeSection === 'style'
                ? 'bg-brand-100 dark:bg-white/10 text-brand-700 dark:text-white'
                : 'text-neutral-500 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-white/5'
                }`}
            >
              <Palette size={20} />
              <span className="font-medium">Style</span>
            </button>
            <button
              onClick={() => {
                setActiveSection('seo');
                setMobileMenuOpen(false);
              }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition ${activeSection === 'seo'
                ? 'bg-brand-100 dark:bg-white/10 text-brand-700 dark:text-white'
                : 'text-neutral-500 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-white/5'
                }`}
            >
              <Search size={20} />
              <span className="font-medium">SEO</span>
            </button>
            <button
              onClick={() => {
                setActiveSection('history');
                setMobileMenuOpen(false);
              }}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-neutral-500 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-white/5 transition"
            >
              <History size={20} />
              <span className="font-medium">Historique</span>
            </button>
          </div>
        </nav>

        {/* Micro-Sidebar 64px - Cachée sur mobile */}
        <nav className="hidden lg:flex w-16 flex-col items-center py-6 border-r border-neutral-200 dark:border-white/10 bg-white dark:bg-neutral-900 z-20">
          {/* Logo */}
          <div className="mb-8 p-2 bg-gradient-to-br from-brand-500 to-accent-500 rounded-xl shadow-medium shadow-brand-500/30">
            <Logo size="sm" showText={false} className="text-white" />
          </div>

          {/* Navigation principale */}
          <div className="flex-1 flex flex-col gap-4 w-full px-2">
            {sections.map((section) => {
              const Icon = section.icon;
              const isActive = activeSection === section.id;

              return (
                <button
                  key={section.id}
                  onClick={() => setActiveSection(section.id as Section)}
                  className={`
                    group relative flex justify-center items-center w-full aspect-square rounded-xl transition-all
                    ${isActive
                      ? 'bg-brand-100 dark:bg-white/10 text-brand-600 dark:text-white shadow-inner ring-1 ring-brand-200 dark:ring-white/20'
                      : 'text-neutral-500 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-white/5 hover:text-neutral-900 dark:hover:text-white'
                    }
                  `}
                  aria-label={section.label}
                >
                  <Icon size={18} />

                  {/* Tooltip */}
                  <span className="absolute left-14 bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white text-xs px-2 py-1 rounded-xl opacity-0 group-hover:opacity-100 transition whitespace-nowrap border border-neutral-200 dark:border-white/10 pointer-events-none z-50 shadow-medium">
                    {section.label}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Boutons Settings/Style/SEO en bas */}
          <div className="flex flex-col gap-4 w-full px-2 mb-4">
            <button
              onClick={() => setActiveSection('style')}
              className={`flex justify-center items-center w-full aspect-square rounded-xl transition ${activeSection === 'style'
                ? 'bg-brand-100 dark:bg-white/10 text-brand-700 dark:text-white'
                : 'text-neutral-500 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-white/5 hover:text-neutral-900 dark:hover:text-white'
                }`}
              aria-label="Style"
            >
              <Palette size={18} />
            </button>
            <button
              onClick={() => setActiveSection('seo')}
              className={`flex justify-center items-center w-full aspect-square rounded-xl transition ${activeSection === 'seo'
                ? 'bg-brand-100 dark:bg-white/10 text-brand-700 dark:text-white'
                : 'text-neutral-500 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-white/5 hover:text-neutral-900 dark:hover:text-white'
                }`}
              aria-label="SEO"
            >
              <Search size={18} />
            </button>
          </div>

          {/* Settings Icon */}
          <button
            onClick={() => setActiveSection('history')}
            className="flex justify-center items-center w-10 h-10 rounded-full hover:bg-neutral-100 dark:hover:bg-white/5 text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white transition"
            aria-label="Historique"
          >
            <History size={18} />
          </button>
        </nav>

        {/* Panel d'édition Glassmorphism - Responsive */}
        <aside className={`
          ${showPreview ? 'hidden md:flex' : 'flex'}
          w-full md:w-80 lg:w-96
          flex-col
          border-r border-neutral-200 dark:border-white/10
          bg-white/95 dark:bg-neutral-900/95
          backdrop-blur-sm
          z-10
        `}>
          {/* Header simplifié - Pas de répétition avec la sidebar */}
          <div className="min-h-[56px] flex items-center justify-between px-3 xs:px-4 md:px-6 py-2 xs:py-3 border-b border-neutral-200 dark:border-neutral-700/50 bg-neutral-50/50 dark:bg-neutral-800/30">
            <div className="flex-1 min-w-0">
              {lastSaved && (
                <p className="text-[10px] xs:text-xs text-neutral-500 dark:text-neutral-400 flex items-center gap-1 xs:gap-1.5">
                  <CheckCheck size={10} className="xs:w-3 xs:h-3 text-accent-500 dark:text-accent-400 flex-shrink-0" />
                  <span className="hidden xs:inline">Sauvegardé • </span>
                  {formatTime(lastSaved)}
                </p>
              )}
            </div>
            <div className="flex items-center gap-1.5 xs:gap-2">
              {/* Toggle Preview/Edit sur mobile */}
              <button
                onClick={() => setShowPreview(true)}
                className="md:hidden px-2.5 xs:px-3 py-1.5 xs:py-2 bg-gradient-to-r from-brand-500 to-accent-500 text-white rounded-xl text-[10px] xs:text-xs font-medium flex items-center gap-1 xs:gap-1.5 hover:from-brand-600 hover:to-accent-600 transition shadow-soft hover:shadow-medium"
              >
                <Eye size={12} className="xs:w-3.5 xs:h-3.5" />
                <span className="hidden xs:inline">Aperçu</span>
              </button>
            </div>
          </div>

          {/* Contenu du panel - Custom scrollbar */}
          <div className="flex-1 overflow-y-auto p-3 xs:p-4 md:p-6 space-y-3 xs:space-y-4 md:space-y-6 custom-scrollbar">
            {/* Section Hero */}
            {activeSection === 'hero' && (
              <>
                {/* Titre Principal */}
                <div className="space-y-2">
                  <label className="block text-[10px] xs:text-xs font-semibold text-neutral-700 dark:text-neutral-300 uppercase tracking-wider mb-1.5 xs:mb-2">
                    Titre Principal
                  </label>
                  <textarea
                    value={data.hero_data.title}
                    onChange={(e) => updateData('hero_data', { ...data.hero_data, title: e.target.value })}
                    rows={3}
                    className="w-full bg-neutral-50 dark:bg-neutral-800/50 text-neutral-900 dark:text-white text-xs xs:text-sm rounded-xl p-3 xs:p-4 border-2 border-neutral-200 dark:border-neutral-700/50 focus:border-brand-500 dark:focus:border-brand-400 focus:ring-2 focus:ring-brand-500/20 dark:focus:ring-brand-400/20 outline-none transition-all duration-200 resize-none placeholder-neutral-400 dark:placeholder-neutral-500 shadow-soft hover:border-neutral-300 dark:hover:border-neutral-600"
                    placeholder="Votre titre accrocheur..."
                    spellCheck={false}
                  />
                </div>

                {/* Sous-titre */}
                <div className="space-y-2.5">
                  <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 uppercase tracking-wider mb-2">
                    Sous-titre
                  </label>
                  <textarea
                    value={data.hero_data.subtitle}
                    onChange={(e) => updateData('hero_data', { ...data.hero_data, subtitle: e.target.value })}
                    rows={4}
                    className="w-full bg-neutral-50 dark:bg-neutral-800/50 text-neutral-900 dark:text-neutral-200 text-sm rounded-xl p-4 border-2 border-neutral-200 dark:border-neutral-700/50 focus:border-brand-500 dark:focus:border-brand-400 focus:ring-2 focus:ring-brand-500/20 dark:focus:ring-brand-400/20 outline-none transition-all duration-200 resize-none leading-relaxed placeholder-neutral-400 dark:placeholder-neutral-500 shadow-soft hover:border-neutral-300 dark:hover:border-neutral-600"
                    placeholder="Décrivez votre expertise..."
                    spellCheck={false}
                  />
                </div>

                {/* Image de Fond */}
                <div className="space-y-2.5">
                  <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 uppercase tracking-wider mb-2">
                    Image de Fond
                  </label>

                  <div
                    onClick={() => openImageUploader('hero_data.bgImage')}
                    className="group relative w-full h-36 rounded-xl border-2 border-dashed border-neutral-300 dark:border-neutral-600 hover:border-brand-500 dark:hover:border-brand-400 hover:bg-brand-50/50 dark:hover:bg-brand-900/10 transition-all duration-200 flex flex-col items-center justify-center cursor-pointer overflow-hidden bg-neutral-50 dark:bg-neutral-800/30"
                  >
                    {data.hero_data.bgImage && (
                      <img
                        src={data.hero_data.bgImage}
                        alt="Background"
                        className="absolute inset-0 w-full h-full object-cover opacity-30 group-hover:opacity-20 transition-opacity duration-200"
                      />
                    )}
                    <div className="relative z-10 flex flex-col items-center gap-2">
                      <Upload size={20} className="text-neutral-400 dark:text-neutral-500 group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors" />
                      <span className="text-xs font-medium text-neutral-500 dark:text-neutral-400 group-hover:text-brand-700 dark:group-hover:text-brand-400 transition-colors">
                        {data.hero_data.bgImage ? "Changer l'image" : "Ajouter une image"}
                      </span>
                    </div>
                  </div>

                  <input
                    type="text"
                    value={data.hero_data.bgImage || ''}
                    onChange={(e) => updateData('hero_data', { ...data.hero_data, bgImage: e.target.value })}
                    placeholder="URL de l'image..."
                    className="w-full bg-neutral-50 dark:bg-neutral-800/50 text-neutral-700 dark:text-neutral-300 text-xs rounded-xl px-3 py-2 border-2 border-neutral-200 dark:border-neutral-700/50 focus:border-brand-500 dark:focus:border-brand-400 focus:ring-2 focus:ring-brand-500/20 dark:focus:ring-brand-400/20 outline-none transition-all duration-200 placeholder-neutral-400 dark:placeholder-neutral-500"
                  />
                </div>

                {/* Bouton AI */}
                <div className="pt-6 border-t border-neutral-200 dark:border-neutral-700/50">
                  <button
                    onClick={() => {
                      setAiSection('hero');
                      setShowAIModal(true);
                    }}
                    className="w-full py-3 rounded-xl border-2 border-neutral-300 dark:border-neutral-600 text-neutral-700 dark:text-neutral-300 hover:border-brand-500 dark:hover:border-brand-400 hover:bg-brand-50 dark:hover:bg-brand-900/20 hover:text-brand-700 dark:hover:text-brand-400 transition-all duration-200 text-sm font-medium flex items-center justify-center gap-2 shadow-soft hover:shadow-medium"
                  >
                    <Sparkles size={16} className="text-brand-600" />
                    Générer avec l'IA
                  </button>
                </div>
              </>
            )}

            {/* Section Profile */}
            {activeSection === 'profile' && (
              <>
                {/* Nom */}
                <div className="space-y-2.5">
                  <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 uppercase tracking-wider mb-2">
                    Nom Complet
                  </label>
                  <input
                    type="text"
                    value={data.profile_data.name}
                    onChange={(e) => updateData('profile_data', { ...data.profile_data, name: e.target.value })}
                    className="w-full bg-neutral-50 dark:bg-neutral-800/50 text-neutral-900 dark:text-white text-sm rounded-xl p-4 border-2 border-neutral-200 dark:border-neutral-700/50 focus:border-brand-500 dark:focus:border-brand-400 focus:ring-2 focus:ring-brand-500/20 dark:focus:ring-brand-400/20 outline-none transition-all duration-200 placeholder-neutral-400 dark:placeholder-neutral-500 shadow-soft hover:border-neutral-300 dark:hover:border-neutral-600"
                    placeholder="Votre nom complet"
                  />
                </div>

                {/* Rôle */}
                <div className="space-y-2.5">
                  <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 uppercase tracking-wider mb-2">
                    Titre / Rôle
                  </label>
                  <input
                    type="text"
                    value={data.profile_data.role}
                    onChange={(e) => updateData('profile_data', { ...data.profile_data, role: e.target.value })}
                    className="w-full bg-neutral-50 dark:bg-neutral-800/50 text-neutral-900 dark:text-white text-sm rounded-xl p-4 border-2 border-neutral-200 dark:border-neutral-700/50 focus:border-brand-500 dark:focus:border-brand-400 focus:ring-2 focus:ring-brand-500/20 dark:focus:ring-brand-400/20 outline-none transition-all duration-200 placeholder-neutral-400 dark:placeholder-neutral-500 shadow-soft hover:border-neutral-300 dark:hover:border-neutral-600"
                    placeholder="Votre titre professionnel"
                  />
                </div>

                {/* Bio */}
                <div className="space-y-2.5">
                  <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 uppercase tracking-wider mb-2">
                    Bio / Description
                  </label>
                  <textarea
                    value={data.profile_data.bio}
                    onChange={(e) => updateData('profile_data', { ...data.profile_data, bio: e.target.value })}
                    rows={6}
                    className="w-full bg-neutral-50 dark:bg-neutral-800/50 text-neutral-900 dark:text-neutral-200 text-sm rounded-xl p-4 border-2 border-neutral-200 dark:border-neutral-700/50 focus:border-brand-500 dark:focus:border-brand-400 focus:ring-2 focus:ring-brand-500/20 dark:focus:ring-brand-400/20 outline-none transition-all duration-200 resize-none leading-relaxed placeholder-neutral-400 dark:placeholder-neutral-500 shadow-soft hover:border-neutral-300 dark:hover:border-neutral-600"
                    placeholder="Décrivez votre parcours et vos compétences..."
                    spellCheck={false}
                  />
                </div>

                {/* Avatar */}
                <div className="space-y-2.5">
                  <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 uppercase tracking-wider mb-2">
                    Photo de Profil
                  </label>

                  <div
                    onClick={() => openImageUploader('profile_data.avatar')}
                    className="group relative w-full h-36 rounded-xl border-2 border-dashed border-neutral-300 dark:border-neutral-600 hover:border-brand-500 dark:hover:border-brand-400 hover:bg-brand-50/50 dark:hover:bg-brand-900/10 transition-all duration-200 flex flex-col items-center justify-center cursor-pointer overflow-hidden bg-neutral-50 dark:bg-neutral-800/30"
                  >
                    {data.profile_data.avatar && (
                      <img
                        src={data.profile_data.avatar}
                        alt="Avatar"
                        className="absolute inset-0 w-full h-full object-cover opacity-30 group-hover:opacity-20 transition-opacity duration-200"
                      />
                    )}
                    <div className="relative z-10 flex flex-col items-center gap-2">
                      <Upload size={20} className="text-neutral-400 dark:text-neutral-500 group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors" />
                      <span className="text-xs font-medium text-neutral-500 dark:text-neutral-400 group-hover:text-brand-700 dark:group-hover:text-brand-400 transition-colors">
                        {data.profile_data.avatar ? "Changer l'avatar" : "Ajouter un avatar"}
                      </span>
                    </div>
                  </div>

                  <input
                    type="text"
                    value={data.profile_data.avatar || ''}
                    onChange={(e) => updateData('profile_data', { ...data.profile_data, avatar: e.target.value })}
                    placeholder="URL de l'avatar..."
                    className="w-full bg-neutral-50 dark:bg-neutral-800/50 text-neutral-700 dark:text-neutral-300 text-xs rounded-xl px-3 py-2 border-2 border-neutral-200 dark:border-neutral-700/50 focus:border-brand-500 dark:focus:border-brand-400 focus:ring-2 focus:ring-brand-500/20 dark:focus:ring-brand-400/20 outline-none transition-all duration-200 placeholder-neutral-400 dark:placeholder-neutral-500"
                  />
                </div>

                {/* Email */}
                <div className="space-y-2.5">
                  <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 uppercase tracking-wider mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    value={data.profile_data.email}
                    onChange={(e) => updateData('profile_data', { ...data.profile_data, email: e.target.value })}
                    className="w-full bg-neutral-50 dark:bg-neutral-800/50 text-neutral-900 dark:text-white text-sm rounded-xl p-4 border-2 border-neutral-200 dark:border-neutral-700/50 focus:border-brand-500 dark:focus:border-brand-400 focus:ring-2 focus:ring-brand-500/20 dark:focus:ring-brand-400/20 outline-none transition-all duration-200 placeholder-neutral-400 dark:placeholder-neutral-500 shadow-soft hover:border-neutral-300 dark:hover:border-neutral-600"
                    placeholder="votre@email.com"
                  />
                </div>

                {/* Téléphone */}
                <div className="space-y-2.5">
                  <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 uppercase tracking-wider mb-2">
                    Téléphone
                  </label>
                  <input
                    type="tel"
                    value={data.profile_data.phone}
                    onChange={(e) => updateData('profile_data', { ...data.profile_data, phone: e.target.value })}
                    className="w-full bg-neutral-50 dark:bg-neutral-800/50 text-neutral-900 dark:text-white text-sm rounded-xl p-4 border-2 border-neutral-200 dark:border-neutral-700/50 focus:border-brand-500 dark:focus:border-brand-400 focus:ring-2 focus:ring-brand-500/20 dark:focus:ring-brand-400/20 outline-none transition-all duration-200 placeholder-neutral-400 dark:placeholder-neutral-500 shadow-soft hover:border-neutral-300 dark:hover:border-neutral-600"
                    placeholder="+33 6 12 34 56 78"
                  />
                </div>

                {/* Bouton AI */}
                <div className="pt-6 border-t border-neutral-200 dark:border-neutral-700/50">
                  <button
                    onClick={() => {
                      setAiSection('profile');
                      setShowAIModal(true);
                    }}
                    className="w-full py-3 rounded-xl border-2 border-neutral-300 dark:border-neutral-600 text-neutral-700 dark:text-neutral-300 hover:border-brand-500 dark:hover:border-brand-400 hover:bg-brand-50 dark:hover:bg-brand-900/20 hover:text-brand-700 dark:hover:text-brand-400 transition-all duration-200 text-sm font-medium flex items-center justify-center gap-2 shadow-soft hover:shadow-medium"
                  >
                    <Sparkles size={16} className="text-brand-600" />
                    Générer avec l'IA
                  </button>
                </div>
              </>
            )}

            {/* Section Services */}
            {activeSection === 'services' && (
              <>
                {data.services.length === 0 ? (
                  <EmptyState
                    icon={Zap}
                    title="Aucun service"
                    description="Ajoutez vos services pour montrer ce que vous offrez à vos clients."
                    action={{
                      label: 'Ajouter un service',
                      onClick: () => {
                        const newServices = [...data.services, { title: '', desc: '', icon: 'Zap' }];
                        updateData('services', newServices);
                      },
                    }}
                  />
                ) : (
                  <div className="space-y-4">
                    {data.services.map((service, index) => (
                    <div key={index} className="space-y-3 p-4 bg-neutral-800/50 rounded-xl border border-white/5">
                      <div className="flex justify-between items-center">
                        <span className="text-xs font-bold text-neutral-400 uppercase">Service {index + 1}</span>
                        <button
                          onClick={() => {
                            const newServices = data.services.filter((_, i) => i !== index);
                            updateData('services', newServices);
                          }}
                          className="text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300 text-xs"
                        >
                          Supprimer
                        </button>
                      </div>

                      <input
                        type="text"
                        value={service.title}
                        onChange={(e) => {
                          const newServices = [...data.services];
                          newServices[index] = { ...service, title: e.target.value };
                          updateData('services', newServices);
                        }}
                        placeholder="Titre du service"
                        className="w-full bg-neutral-100 dark:bg-neutral-700 text-neutral-900 dark:text-white text-sm rounded-xl p-3 border border-neutral-300 dark:border-transparent focus:border-brand-500 focus:ring-1 focus:ring-brand-500 outline-none transition"
                      />

                      <input
                        type="text"
                        value={service.icon}
                        onChange={(e) => {
                          const newServices = [...data.services];
                          newServices[index] = { ...service, icon: e.target.value };
                          updateData('services', newServices);
                        }}
                        placeholder="Icône (ex: Code, Zap, etc.)"
                        className="w-full bg-neutral-100 dark:bg-neutral-700 text-neutral-900 dark:text-white text-sm rounded-xl p-3 border border-neutral-300 dark:border-transparent focus:border-brand-500 focus:ring-1 focus:ring-brand-500 outline-none transition"
                      />

                      <textarea
                        value={service.desc}
                        onChange={(e) => {
                          const newServices = [...data.services];
                          newServices[index] = { ...service, desc: e.target.value };
                          updateData('services', newServices);
                        }}
                        rows={3}
                        placeholder="Description du service"
                        className="w-full bg-neutral-700 text-neutral-200 text-sm rounded-xl p-3 border border-transparent focus:border-brand-500 focus:ring-1 focus:ring-brand-500 outline-none transition resize-none"
                      />
                    </div>
                  ))}

                    <button
                      onClick={() => {
                        const newServices = [...data.services, { title: '', desc: '', icon: 'Zap' }];
                        updateData('services', newServices);
                      }}
                      className="w-full py-2.5 rounded-xl border border-dashed border-neutral-400 dark:border-neutral-600 text-neutral-600 dark:text-neutral-400 hover:border-brand-500 hover:text-brand-700 dark:hover:text-white transition text-sm"
                    >
                      + Ajouter un service
                    </button>
                  </div>
                )}
              </>
            )}

            {/* Section Projects */}
            {activeSection === 'projects' && (
              <>
                {data.projects.length === 0 ? (
                  <EmptyState
                    icon={Briefcase}
                    title="Aucun projet"
                    description="Ajoutez vos projets pour montrer votre travail et vos réalisations."
                    action={{
                      label: 'Ajouter un projet',
                      onClick: () => {
                        const newProjects = [...data.projects, { title: '', category: '', img: '' }];
                        updateData('projects', newProjects);
                      },
                    }}
                  />
                ) : (
                  <div className="space-y-4">
                    {data.projects.map((project, index) => (
                    <div key={index} className="space-y-3 p-4 bg-neutral-800/50 rounded-xl border border-white/5">
                      <div className="flex justify-between items-center">
                        <span className="text-xs font-bold text-neutral-400 uppercase">Projet {index + 1}</span>
                        <button
                          onClick={() => {
                            const newProjects = data.projects.filter((_, i) => i !== index);
                            updateData('projects', newProjects);
                          }}
                          className="text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300 text-xs"
                        >
                          Supprimer
                        </button>
                      </div>

                      <input
                        type="text"
                        value={project.title}
                        onChange={(e) => {
                          const newProjects = [...data.projects];
                          newProjects[index] = { ...project, title: e.target.value };
                          updateData('projects', newProjects);
                        }}
                        placeholder="Titre du projet"
                        className="w-full bg-neutral-100 dark:bg-neutral-700 text-neutral-900 dark:text-white text-sm rounded-xl p-3 border border-neutral-300 dark:border-transparent focus:border-brand-500 focus:ring-1 focus:ring-brand-500 outline-none transition"
                      />

                      <input
                        type="text"
                        value={project.category}
                        onChange={(e) => {
                          const newProjects = [...data.projects];
                          newProjects[index] = { ...project, category: e.target.value };
                          updateData('projects', newProjects);
                        }}
                        placeholder="Catégorie"
                        className="w-full bg-neutral-100 dark:bg-neutral-700 text-neutral-900 dark:text-white text-sm rounded-xl p-3 border border-neutral-300 dark:border-transparent focus:border-brand-500 focus:ring-1 focus:ring-brand-500 outline-none transition"
                      />

                      <input
                        type="text"
                        value={project.img}
                        onChange={(e) => {
                          const newProjects = [...data.projects];
                          newProjects[index] = { ...project, img: e.target.value };
                          updateData('projects', newProjects);
                        }}
                        placeholder="URL de l'image"
                        className="w-full bg-neutral-100 dark:bg-neutral-700 text-neutral-900 dark:text-white text-sm rounded-xl p-3 border border-neutral-300 dark:border-transparent focus:border-brand-500 focus:ring-1 focus:ring-brand-500 outline-none transition"
                      />
                    </div>
                  ))}

                    <button
                      onClick={() => {
                        const newProjects = [...data.projects, { title: '', category: '', img: '' }];
                        updateData('projects', newProjects);
                      }}
                      className="w-full py-2.5 rounded-xl border border-dashed border-neutral-400 dark:border-neutral-600 text-neutral-600 dark:text-neutral-400 hover:border-brand-500 hover:text-brand-700 dark:hover:text-white transition text-sm"
                    >
                      + Ajouter un projet
                    </button>
                  </div>
                )}
              </>
            )}

            {/* Section Experience */}
            {activeSection === 'experience' && (
              <>
                {data.experience.length === 0 ? (
                  <EmptyState
                    icon={Briefcase}
                    title="Aucune expérience"
                    description="Ajoutez votre parcours professionnel pour montrer votre expertise."
                    action={{
                      label: 'Ajouter une expérience',
                      onClick: () => {
                        const newExperience = [...data.experience, { role: '', company: '', date: '', desc: '' }];
                        updateData('experience', newExperience);
                      },
                    }}
                  />
                ) : (
                  <div className="space-y-4">
                    {data.experience.map((exp, index) => (
                    <div key={index} className="space-y-3 p-4 bg-neutral-800/50 rounded-xl border border-white/5">
                      <div className="flex justify-between items-center">
                        <span className="text-xs font-bold text-neutral-400 uppercase">Expérience {index + 1}</span>
                        <button
                          onClick={() => {
                            const newExperience = data.experience.filter((_, i) => i !== index);
                            updateData('experience', newExperience);
                          }}
                          className="text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300 text-xs"
                        >
                          Supprimer
                        </button>
                      </div>

                      <input
                        type="text"
                        value={exp.role}
                        onChange={(e) => {
                          const newExperience = [...data.experience];
                          newExperience[index] = { ...exp, role: e.target.value };
                          updateData('experience', newExperience);
                        }}
                        placeholder="Poste"
                        className="w-full bg-neutral-100 dark:bg-neutral-700 text-neutral-900 dark:text-white text-sm rounded-xl p-3 border border-neutral-300 dark:border-transparent focus:border-brand-500 focus:ring-1 focus:ring-brand-500 outline-none transition"
                      />

                      <input
                        type="text"
                        value={exp.company}
                        onChange={(e) => {
                          const newExperience = [...data.experience];
                          newExperience[index] = { ...exp, company: e.target.value };
                          updateData('experience', newExperience);
                        }}
                        placeholder="Entreprise"
                        className="w-full bg-neutral-100 dark:bg-neutral-700 text-neutral-900 dark:text-white text-sm rounded-xl p-3 border border-neutral-300 dark:border-transparent focus:border-brand-500 focus:ring-1 focus:ring-brand-500 outline-none transition"
                      />

                      <input
                        type="text"
                        value={exp.date}
                        onChange={(e) => {
                          const newExperience = [...data.experience];
                          newExperience[index] = { ...exp, date: e.target.value };
                          updateData('experience', newExperience);
                        }}
                        placeholder="Période (ex: 2020 - 2023)"
                        className="w-full bg-neutral-100 dark:bg-neutral-700 text-neutral-900 dark:text-white text-sm rounded-xl p-3 border border-neutral-300 dark:border-transparent focus:border-brand-500 focus:ring-1 focus:ring-brand-500 outline-none transition"
                      />

                      <textarea
                        value={exp.desc}
                        onChange={(e) => {
                          const newExperience = [...data.experience];
                          newExperience[index] = { ...exp, desc: e.target.value };
                          updateData('experience', newExperience);
                        }}
                        rows={3}
                        placeholder="Description"
                        className="w-full bg-neutral-700 text-neutral-200 text-sm rounded-xl p-3 border border-transparent focus:border-brand-500 focus:ring-1 focus:ring-brand-500 outline-none transition resize-none"
                      />
                    </div>
                  ))}

                    <button
                      onClick={() => {
                        const newExperience = [...data.experience, { role: '', company: '', date: '', desc: '' }];
                        updateData('experience', newExperience);
                      }}
                      className="w-full py-2.5 rounded-xl border border-dashed border-neutral-400 dark:border-neutral-600 text-neutral-600 dark:text-neutral-400 hover:border-brand-500 hover:text-brand-700 dark:hover:text-white transition text-sm"
                    >
                      + Ajouter une expérience
                    </button>
                  </div>
                )}
              </>
            )}

            {/* Section Testimonials */}
            {activeSection === 'testimonials' && (
              <>
                {data.testimonials.length === 0 ? (
                  <EmptyState
                    icon={MessageSquare}
                    title="Aucun témoignage"
                    description="Ajoutez des témoignages de clients pour renforcer votre crédibilité."
                    action={{
                      label: 'Ajouter un témoignage',
                      onClick: () => {
                        const newTestimonials = [...data.testimonials, { name: '', role: '', text: '', avatar: '' }];
                        updateData('testimonials', newTestimonials);
                      },
                    }}
                  />
                ) : (
                  <div className="space-y-4">
                    {data.testimonials.map((testimonial, index) => (
                    <div key={index} className="space-y-3 p-4 bg-neutral-800/50 rounded-xl border border-white/5">
                      <div className="flex justify-between items-center">
                        <span className="text-xs font-bold text-neutral-400 uppercase">Témoignage {index + 1}</span>
                        <button
                          onClick={() => {
                            const newTestimonials = data.testimonials.filter((_, i) => i !== index);
                            updateData('testimonials', newTestimonials);
                          }}
                          className="text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300 text-xs"
                        >
                          Supprimer
                        </button>
                      </div>

                      <input
                        type="text"
                        value={testimonial.name}
                        onChange={(e) => {
                          const newTestimonials = [...data.testimonials];
                          newTestimonials[index] = { ...testimonial, name: e.target.value };
                          updateData('testimonials', newTestimonials);
                        }}
                        placeholder="Nom"
                        className="w-full bg-neutral-100 dark:bg-neutral-700 text-neutral-900 dark:text-white text-sm rounded-xl p-3 border border-neutral-300 dark:border-transparent focus:border-brand-500 focus:ring-1 focus:ring-brand-500 outline-none transition"
                      />

                      <input
                        type="text"
                        value={testimonial.role}
                        onChange={(e) => {
                          const newTestimonials = [...data.testimonials];
                          newTestimonials[index] = { ...testimonial, role: e.target.value };
                          updateData('testimonials', newTestimonials);
                        }}
                        placeholder="Rôle / Entreprise"
                        className="w-full bg-neutral-100 dark:bg-neutral-700 text-neutral-900 dark:text-white text-sm rounded-xl p-3 border border-neutral-300 dark:border-transparent focus:border-brand-500 focus:ring-1 focus:ring-brand-500 outline-none transition"
                      />

                      <textarea
                        value={testimonial.text}
                        onChange={(e) => {
                          const newTestimonials = [...data.testimonials];
                          newTestimonials[index] = { ...testimonial, text: e.target.value };
                          updateData('testimonials', newTestimonials);
                        }}
                        rows={4}
                        placeholder="Témoignage"
                        className="w-full bg-neutral-700 text-neutral-200 text-sm rounded-xl p-3 border border-transparent focus:border-brand-500 focus:ring-1 focus:ring-brand-500 outline-none transition resize-none"
                      />

                      <input
                        type="text"
                        value={testimonial.avatar}
                        onChange={(e) => {
                          const newTestimonials = [...data.testimonials];
                          newTestimonials[index] = { ...testimonial, avatar: e.target.value };
                          updateData('testimonials', newTestimonials);
                        }}
                        placeholder="URL de l'avatar"
                        className="w-full bg-neutral-100 dark:bg-neutral-700 text-neutral-900 dark:text-white text-sm rounded-xl p-3 border border-neutral-300 dark:border-transparent focus:border-brand-500 focus:ring-1 focus:ring-brand-500 outline-none transition"
                      />
                    </div>
                  ))}

                    <button
                      onClick={() => {
                        const newTestimonials = [...data.testimonials, { name: '', role: '', text: '', avatar: '' }];
                        updateData('testimonials', newTestimonials);
                      }}
                      className="w-full py-2.5 rounded-xl border border-dashed border-neutral-400 dark:border-neutral-600 text-neutral-600 dark:text-neutral-400 hover:border-brand-500 hover:text-brand-700 dark:hover:text-white transition text-sm"
                    >
                      + Ajouter un témoignage
                    </button>
                  </div>
                )}
              </>
            )}

            {/* Section Blog */}
            {activeSection === 'blog' && (
              <>
                {data.blog_posts.length === 0 ? (
                  <EmptyState
                    icon={Newspaper}
                    title="Aucun article"
                    description="Ajoutez des articles de blog pour partager vos connaissances et votre expertise."
                    action={{
                      label: 'Ajouter un article',
                      onClick: () => {
                        const newPosts = [...data.blog_posts, { title: '', date: '', excerpt: '' }];
                        updateData('blog_posts', newPosts);
                      },
                    }}
                  />
                ) : (
                  <div className="space-y-4">
                    {data.blog_posts.map((post, index) => (
                    <div key={index} className="space-y-3 p-4 bg-neutral-800/50 rounded-xl border border-white/5">
                      <div className="flex justify-between items-center">
                        <span className="text-xs font-bold text-neutral-400 uppercase">Article {index + 1}</span>
                        <button
                          onClick={() => {
                            const newPosts = data.blog_posts.filter((_, i) => i !== index);
                            updateData('blog_posts', newPosts);
                          }}
                          className="text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300 text-xs"
                        >
                          Supprimer
                        </button>
                      </div>

                      <input
                        type="text"
                        value={post.title}
                        onChange={(e) => {
                          const newPosts = [...data.blog_posts];
                          newPosts[index] = { ...post, title: e.target.value };
                          updateData('blog_posts', newPosts);
                        }}
                        placeholder="Titre de l'article"
                        className="w-full bg-neutral-100 dark:bg-neutral-700 text-neutral-900 dark:text-white text-sm rounded-xl p-3 border border-neutral-300 dark:border-transparent focus:border-brand-500 focus:ring-1 focus:ring-brand-500 outline-none transition"
                      />

                      <input
                        type="text"
                        value={post.date}
                        onChange={(e) => {
                          const newPosts = [...data.blog_posts];
                          newPosts[index] = { ...post, date: e.target.value };
                          updateData('blog_posts', newPosts);
                        }}
                        placeholder="Date (ex: 12 Jan 2024)"
                        className="w-full bg-neutral-100 dark:bg-neutral-700 text-neutral-900 dark:text-white text-sm rounded-xl p-3 border border-neutral-300 dark:border-transparent focus:border-brand-500 focus:ring-1 focus:ring-brand-500 outline-none transition"
                      />

                      <textarea
                        value={post.excerpt}
                        onChange={(e) => {
                          const newPosts = [...data.blog_posts];
                          newPosts[index] = { ...post, excerpt: e.target.value };
                          updateData('blog_posts', newPosts);
                        }}
                        rows={3}
                        placeholder="Extrait de l'article"
                        className="w-full bg-neutral-700 text-neutral-200 text-sm rounded-xl p-3 border border-transparent focus:border-brand-500 focus:ring-1 focus:ring-brand-500 outline-none transition resize-none"
                      />
                    </div>
                  ))}

                    <button
                      onClick={() => {
                        const newPosts = [...data.blog_posts, { title: '', date: '', excerpt: '' }];
                        updateData('blog_posts', newPosts);
                      }}
                      className="w-full py-2.5 rounded-xl border border-dashed border-neutral-400 dark:border-neutral-600 text-neutral-600 dark:text-neutral-400 hover:border-brand-500 hover:text-brand-700 dark:hover:text-white transition text-sm"
                    >
                      + Ajouter un article
                    </button>
                  </div>
                )}
              </>
            )}

            {/* Section Style */}
            {activeSection === 'style' && (
              <>
                <div className="space-y-4">
                  <div className="space-y-3">
                    <label className="text-xs font-bold text-neutral-600 dark:text-neutral-400 uppercase tracking-wider">
                      Couleur Primaire
                    </label>
                    <div className="flex gap-2">
                      <input
                        type="color"
                        value={data.style_config.primary}
                        onChange={(e) => updateData('style_config', { ...data.style_config, primary: e.target.value })}
                        className="w-12 h-12 rounded border border-white/10 cursor-pointer"
                      />
                      <input
                        type="text"
                        value={data.style_config.primary}
                        onChange={(e) => updateData('style_config', { ...data.style_config, primary: e.target.value })}
                        className="flex-1 bg-neutral-700 text-white text-sm rounded-xl p-3 border border-transparent focus:border-brand-500 focus:ring-1 focus:ring-brand-500 outline-none transition"
                      />
                    </div>
                  </div>

                  <div className="space-y-3">
                    <label className="text-xs font-bold text-neutral-600 dark:text-neutral-400 uppercase tracking-wider">
                      Police Titres
                    </label>
                    <select
                      value={data.style_config.fontHead}
                      onChange={(e) => updateData('style_config', { ...data.style_config, fontHead: e.target.value })}
                      className="w-full bg-neutral-100 dark:bg-neutral-700 text-neutral-900 dark:text-white text-sm rounded-xl p-3 border border-neutral-300 dark:border-transparent focus:border-brand-500 focus:ring-1 focus:ring-brand-500 outline-none transition"
                    >
                      <option value="Inter">Inter</option>
                      <option value="Playfair Display">Playfair Display</option>
                      <option value="Montserrat">Montserrat</option>
                      <option value="Poppins">Poppins</option>
                    </select>
                  </div>

                  <div className="space-y-3">
                    <label className="text-xs font-bold text-neutral-600 dark:text-neutral-400 uppercase tracking-wider">
                      Police Texte
                    </label>
                    <select
                      value={data.style_config.fontBody}
                      onChange={(e) => updateData('style_config', { ...data.style_config, fontBody: e.target.value })}
                      className="w-full bg-neutral-100 dark:bg-neutral-700 text-neutral-900 dark:text-white text-sm rounded-xl p-3 border border-neutral-300 dark:border-transparent focus:border-brand-500 focus:ring-1 focus:ring-brand-500 outline-none transition"
                    >
                      <option value="Inter">Inter</option>
                      <option value="Manrope">Manrope</option>
                      <option value="Open Sans">Open Sans</option>
                      <option value="Roboto">Roboto</option>
                    </select>
                  </div>

                  <div className="space-y-3">
                    <label className="text-xs font-bold text-neutral-600 dark:text-neutral-400 uppercase tracking-wider">
                      Rayon de Bordure
                    </label>
                    <select
                      value={data.style_config.radius}
                      onChange={(e) => updateData('style_config', { ...data.style_config, radius: e.target.value })}
                      className="w-full bg-neutral-100 dark:bg-neutral-700 text-neutral-900 dark:text-white text-sm rounded-xl p-3 border border-neutral-300 dark:border-transparent focus:border-brand-500 focus:ring-1 focus:ring-brand-500 outline-none transition"
                    >
                      <option value="none">Aucun (0px)</option>
                      <option value="sm">Petit (4px)</option>
                      <option value="md">Moyen (8px)</option>
                      <option value="lg">Grand (12px)</option>
                      <option value="xl">Très grand (16px)</option>
                    </select>
                  </div>
                </div>
              </>
            )}

            {/* SEO Panel */}
            {activeSection === 'seo' && (
              <SEOPanel portfolio={data} />
            )}

            {/* History */}
            {activeSection === 'history' && (
              <VersionHistory
                portfolioId={data.id}
                onRestore={(versionData) => {
                  setData({ ...data, ...versionData });
                  savePortfolio();
                }}
              />
            )}
          </div>

          {/* Footer Actions */}
          <div className="border-t border-neutral-200 dark:border-white/5 p-4 space-y-2">
            <button
              onClick={onBack}
              className="w-full py-2.5 rounded-xl bg-neutral-200 dark:bg-neutral-800 hover:bg-neutral-300 dark:hover:bg-white/10 text-neutral-700 dark:text-neutral-300 hover:text-neutral-900 dark:hover:text-white transition text-sm font-medium flex items-center justify-center gap-2"
            >
              <HomeIcon size={16} />
              Retour au Dashboard
            </button>
            <button
              onClick={() => downloadHTML(data)}
              className="w-full py-2.5 rounded-xl bg-gradient-to-r from-accent-500 to-accent-600 hover:from-accent-600 hover:to-accent-700 text-white transition-all duration-200 shadow-medium hover:shadow-large text-sm flex items-center justify-center gap-2"
            >
              <Eye size={16} />
              Export HTML
            </button>
          </div>
        </aside>

        {/* Zone centrale avec grille */}
        <main className={`
          ${showPreview ? 'flex' : 'hidden md:flex'}
          flex-1 flex-col relative bg-neutral-100 dark:bg-neutral-900 bg-grid-pattern
        `}>
          {/* Top Bar - Responsive - Simplifié */}
          <header className="h-12 xs:h-14 md:h-16 flex items-center justify-between px-2 xs:px-3 sm:px-4 md:px-6 border-b border-neutral-200 dark:border-white/5 bg-white/80 dark:bg-neutral-900/80 backdrop-blur z-10">
            <div className="flex items-center gap-1.5 xs:gap-2 md:gap-4">
              {/* Retour vers l'édition sur mobile - Icône différente pour éviter confusion */}
              <button
                onClick={() => setShowPreview(false)}
                className="md:hidden p-1.5 xs:p-2 rounded-xl text-neutral-600 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition"
                aria-label="Retour à l'édition"
                title="Retour à l'édition"
              >
                <Eye size={18} className="xs:w-5 xs:h-5 rotate-180" />
              </button>

              {/* Switch Desktop/Mobile */}
              <div className="flex items-center gap-0.5 xs:gap-1 md:gap-2 bg-neutral-200 dark:bg-neutral-800 rounded-full px-0.5 xs:px-1 py-0.5 xs:py-1 border border-neutral-300 dark:border-white/5">
                <button
                  onClick={() => setViewport('desktop')}
                  className={`w-7 h-7 xs:w-8 xs:h-8 rounded-full flex items-center justify-center shadow-soft transition-all ${viewport === 'desktop'
                    ? 'bg-brand-600 text-white dark:bg-white dark:text-neutral-900'
                    : 'text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white'
                    }`}
                  aria-label="Vue Desktop"
                >
                  <Monitor size={14} className="xs:w-4 xs:h-4" />
                </button>
                <button
                  onClick={() => setViewport('mobile')}
                  className={`w-7 h-7 xs:w-8 xs:h-8 rounded-full flex items-center justify-center transition-all ${viewport === 'mobile'
                    ? 'bg-brand-600 text-white dark:bg-white dark:text-neutral-900'
                    : 'text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white'
                    }`}
                  aria-label="Vue Mobile"
                >
                  <Smartphone size={14} className="xs:w-4 xs:h-4" />
                </button>
              </div>

            </div>

            <div className="flex items-center gap-1.5 xs:gap-2 md:gap-3">
              {/* Indicateur sauvegarde */}
              <span className="text-[10px] xs:text-xs text-neutral-600 dark:text-neutral-400 mr-0.5 xs:mr-1 md:mr-2 flex items-center gap-0.5 xs:gap-1">
                {saving ? (
                  <>
                    <div className="w-1.5 h-1.5 xs:w-2 xs:h-2 rounded-full bg-accent-500 animate-pulse" />
                    <span className="hidden xs:inline">Sauvegarde...</span>
                  </>
                ) : (
                  <>
                    <CheckCheck size={12} className="xs:w-3.5 xs:h-3.5 text-accent-500" />
                    <span className="hidden xs:inline">Synchro</span>
                  </>
                )}
              </span>

              {/* Bouton Aperçu */}
              <button className="hidden sm:flex px-2.5 xs:px-3 md:px-4 py-1.5 xs:py-2 rounded-xl text-[10px] xs:text-xs md:text-sm font-medium text-neutral-700 dark:text-neutral-300 hover:text-neutral-900 dark:hover:text-white hover:bg-neutral-200 dark:hover:bg-white/5 transition">
                Aperçu
              </button>

              {/* Bouton Publier */}
              <button
                onClick={() => {
                  updateData('is_published', true);
                  savePortfolio();
                }}
                className="px-2.5 xs:px-3 md:px-5 py-1.5 xs:py-2 rounded-xl text-[10px] xs:text-xs md:text-sm font-medium bg-gradient-to-r from-accent-500 to-accent-600 hover:from-accent-600 hover:to-accent-700 text-white shadow-medium shadow-accent-500/25 transition flex items-center gap-1 xs:gap-1.5 md:gap-2"
              >
                <Rocket size={12} className="xs:w-3.5 xs:h-3.5 md:w-4 md:h-4" />
                <span className="hidden xs:inline sm:hidden md:inline">Publier</span>
              </button>
            </div>
          </header>

          {/* Canvas Preview avec fenêtre Chrome */}
          <div className="flex-1 flex items-center justify-center p-2 xs:p-4 sm:p-6 lg:p-8 overflow-y-auto overflow-x-hidden bg-gradient-to-br from-neutral-50 to-neutral-100 dark:from-neutral-900 dark:to-neutral-950">
            {viewport === 'mobile' ? (
              /* Device Mockup iPhone - Design Premium et Réaliste */
              <div className="relative flex-shrink-0 mx-auto my-2 xs:my-4" style={{ width: '560px', height: '1215px', maxWidth: 'calc(100vw - 1rem)', maxHeight: 'calc(100vh - 6rem)' }}>
                {/* Châssis externe iPhone - Design moderne */}
                <div className="absolute inset-0 bg-gradient-to-br from-neutral-800 via-neutral-900 to-neutral-950 dark:from-neutral-900 dark:via-neutral-950 dark:to-black rounded-[2.75rem] shadow-[0_25px_80px_rgba(0,0,0,0.7),0_0_0_1px_rgba(255,255,255,0.1)] p-2.5">
                  {/* Reflet métallique premium */}
                  <div className="absolute inset-0 rounded-[2.75rem] bg-gradient-to-br from-white/15 via-transparent to-transparent pointer-events-none"></div>

                  {/* Encoche iPhone (Dynamic Island style) */}
                  <div className="absolute top-2 left-1/2 -translate-x-1/2 w-32 h-6 bg-black dark:bg-black rounded-full z-30 flex items-center justify-center gap-1.5 pointer-events-none">
                    <div className="w-12 h-1 bg-neutral-800 rounded-full"></div>
                    <div className="w-2 h-2 bg-neutral-800 rounded-full"></div>
                  </div>

                  {/* Boutons latéraux iPhone */}
                  <div className="absolute -left-[1px] top-24 w-[1px] h-10 bg-neutral-700 dark:bg-neutral-800 rounded-l shadow-inner"></div>
                  <div className="absolute -left-[1px] top-36 w-[1px] h-14 bg-neutral-700 dark:bg-neutral-800 rounded-l shadow-inner"></div>
                  <div className="absolute -right-[1px] top-32 w-[1px] h-16 bg-neutral-700 dark:bg-neutral-800 rounded-r shadow-inner"></div>

                  {/* Écran interne iPhone */}
                  <div className="relative w-full h-full bg-white dark:bg-neutral-900 rounded-[2.5rem] overflow-hidden shadow-[inset_0_2px_8px_rgba(0,0,0,0.3),inset_0_0_0_1px_rgba(0,0,0,0.1)]">
                    {/* Preview du Portfolio - Scrollable avec gestion parfaite */}
                    <div
                      ref={scrollContainerRef}
                      className="iphone-scroll-container w-full h-full overflow-y-auto overflow-x-hidden bg-white dark:bg-neutral-900"
                      style={{
                        WebkitOverflowScrolling: 'touch',
                        scrollBehavior: 'auto',
                        scrollbarWidth: 'none',
                        msOverflowStyle: 'none',
                        overscrollBehavior: 'none',
                        overscrollBehaviorY: 'none'
                      }}
                    >
                      {/* Contenu du portfolio - Commence en haut */}
                      <div className="w-full" style={{ minHeight: '100%', maxWidth: '100%', overflowX: 'hidden', position: 'relative' }}>
                        <PortfolioPreview
                          portfolio={data}
                          forceDarkMode={isDark}
                          isMobilePreview={true}
                          containerWidth={560}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              /* Vue Desktop - Fenêtre Chrome classique */
              <div className="w-full h-full bg-white dark:bg-neutral-800 rounded-xl shadow-large flex flex-col overflow-hidden ring-1 ring-neutral-200 dark:ring-neutral-700 relative transition-all max-w-7xl">
                {/* Barre Chrome minimaliste */}
                <div className="h-10 bg-neutral-100 dark:bg-neutral-800 border-b border-neutral-200 dark:border-neutral-700 flex items-center px-4 gap-2">
                  <div className="flex gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-500"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                    <div className="w-3 h-3 rounded-full bg-green-500"></div>
                  </div>
                </div>

                {/* Preview du Portfolio */}
                <div className="flex-1 overflow-y-auto bg-white dark:bg-neutral-900">
                  <PortfolioPreview
                    portfolio={data}
                    forceDarkMode={isDark}
                  />
                </div>
              </div>
            )}
          </div>
        </main>
      </div>

      {/* Style du motif de grille et scrollbar iPhone */}
      <style>{`
        .bg-grid-pattern {
          background-image: radial-gradient(#334155 1px, transparent 1px);
          background-size: 20px 20px;
        }
        .iphone-scroll-container::-webkit-scrollbar {
          display: none;
        }
        .iphone-scroll-container {
          -ms-overflow-style: none;
          scrollbar-width: none;
          scroll-snap-type: none;
          -webkit-overflow-scrolling: touch;
        }
      `}</style>

      {/* Modal de génération IA */}
      <AIGeneratorModal
        isOpen={showAIModal}
        onClose={() => setShowAIModal(false)}
        section={aiSection}
        onGenerate={(generatedData) => {
          if (aiSection === 'hero') {
            updateData('hero_data', { ...data.hero_data, ...generatedData });
          } else if (aiSection === 'profile') {
            updateData('profile_data', { ...data.profile_data, ...generatedData });
          }
        }}
        existingData={
          aiSection === 'hero' ? (data.hero_data as unknown as Record<string, unknown>) : aiSection === 'profile' ? (data.profile_data as unknown as Record<string, unknown>) : undefined
        }
      />
    </>
  );
}
