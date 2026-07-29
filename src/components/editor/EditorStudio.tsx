import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react';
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
  CheckCheck,
  Upload,
  Menu,
  X,
} from 'lucide-react';
import { PortfolioPreview } from '../portfolio/PortfolioPreview';
import { downloadHTML } from '../../utils/htmlExporter';
import { ImageUploader } from '../features/ImageUploader';
import { SEOPanel } from './SEOPanel';
import { SEO } from '../common/SEO';
import { VersionHistory } from '../features/VersionHistory';
import { ColorPicker, PaletteSelector } from '../ui/ColorPicker';
import { useDebouncedCallback } from '../../hooks/useDebouncedCallback';
import { ErrorNotification } from '../common/ErrorNotification';
import { useDarkMode } from '../../hooks/useDarkMode';
import { logger } from '../../lib/logger';
import { EmptyState } from '../ui/EmptyState';
import { useToast } from '../../contexts/ToastContext';
import { getLogoPath } from '../../utils/logo';

interface EditorStudioProps {
  portfolio: Portfolio;
  onBack: () => void;
  onUpdate: (portfolio: Portfolio) => void;
}

type Section = 'hero' | 'profile' | 'services' | 'projects' | 'experience' | 'testimonials' | 'blog' | 'style' | 'seo' | 'history' | 'contact';
type Viewport = 'desktop' | 'mobile';

// iPhone 8 Specifications (Source: https://yesviz.com/devices/iphone8/)
// Physical: 138.4 x 67.3 x 7.4 mm
// Screen: 4.7" - 750 x 1334 pixels - 326 PPI
// CSS Viewport: 375 x 667 (logical pixels with 2x pixel ratio)
// Aspect Ratio: 9:16 (portrait)
const IPHONE_8_VIEWPORT = {
  width: 375,
  height: 667,
  aspectRatio: 9 / 16,
  pixelRatio: 2,
  physicalWidth: 67.3, // mm
  physicalHeight: 138.4, // mm
  borderRadius: 44, // Pour simuler les coins arrondis de l'iPhone 8
} as const;

export function EditorStudio({ portfolio, onBack, onUpdate }: EditorStudioProps) {
  const { showToast } = useToast();
  const [activeSection, setActiveSection] = useState<Section>('hero');
  const [viewport, setViewport] = useState<Viewport>('desktop');
  const [data, setData] = useState(portfolio);
  const [saving, setSaving] = useState(false);
  const [lastSaved, setLastSaved] = useState<Date | null>(null);
  const [showImageUploader, setShowImageUploader] = useState(false);
  const [currentImageField, setCurrentImageField] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const { isDark } = useDarkMode();
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const savePortfolio = useCallback(async (): Promise<boolean> => {
    try {
      setSaving(true);
      setError(null);

      if (!data.id) {
        throw new Error('ID du portfolio manquant');
      }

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

      if (!updated) {
        throw new Error('Aucun portfolio n\'a été mis à jour');
      }

      onUpdate(updated);
      setLastSaved(new Date());
      return true;
    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : 'Erreur de sauvegarde inconnue';
      logger.error('Erreur de sauvegarde', err);
      setError(errorMessage);
      return false;
    } finally {
      setSaving(false);
    }
  }, [data, onUpdate]);

  const debouncedSave = useDebouncedCallback(savePortfolio, 5000);

  useEffect(() => {
    debouncedSave();
  }, [data, debouncedSave]);

  // Scroll auto au top lors du changement de viewport mobile
  useEffect(() => {
    if (viewport === 'mobile' && scrollContainerRef.current) {
      const scrollContainer = scrollContainerRef.current;

      const scrollToTop = () => {
        scrollContainer.scrollTop = 0;
        scrollContainer.scrollLeft = 0;
      };

      scrollToTop();

      // Force multiple fois pour garantir
      requestAnimationFrame(() => {
        scrollToTop();
        setTimeout(scrollToTop, 50);
        setTimeout(scrollToTop, 150);
      });
    }
  }, [viewport, data]);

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
    } else if (parts[0] === 'projects') {
      // Format: projects.0.img ou projects.1.img
      const projectIndex = parseInt(parts[1]);
      const newProjects = [...data.projects];
      newProjects[projectIndex] = { ...newProjects[projectIndex], img: url };
      updateData('projects', newProjects);
    }

    setShowImageUploader(false);
    setCurrentImageField(null);
  };

  const sections = useMemo(() => [
    { id: 'hero', icon: HomeIcon, label: 'Accueil & Hero' },
    { id: 'profile', icon: User, label: 'Profil & Bio' },
    { id: 'services', icon: Zap, label: 'Services & Skills' },
    { id: 'projects', icon: ImageIcon, label: 'Portfolio' },
    { id: 'contact', icon: MessageSquare, label: 'Contact & Réseaux' },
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
      <SEO
        title={`Studio - Édition ${data.title || 'Portfolio'}`}
        description="Éditez et personnalisez votre portfolio en temps réel avec notre studio visuel."
        url="https://snapfolioo.com/studio"
      />
      {error && (
        <ErrorNotification
          error={error}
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
            (currentImageField.includes('hero_data') ? data.hero_data.bgImage :
             currentImageField.includes('profile_data') ? data.profile_data.avatar :
             currentImageField.includes('projects') ? (() => {
               const parts = currentImageField.split('.');
               const projectIndex = parseInt(parts[1]);
               return data.projects[projectIndex]?.img;
             })() : undefined)
            : undefined
          }
        />
      )}

      {/* Layout Studio - FULLY RESPONSIVE & MOBILE-FIRST */}
      <div className="h-screen max-h-screen flex flex-col lg:flex-row overflow-hidden bg-neutral-50 dark:bg-neutral-900 text-neutral-900 dark:text-white">
        {/* Mobile Menu Button - Fixed at top on mobile - ENHANCED */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="group relative lg:hidden fixed top-3 left-3 z-50 w-12 h-12 rounded-xl bg-white dark:bg-neutral-800 shadow-xl border-2 border-neutral-200 dark:border-neutral-700 flex items-center justify-center text-neutral-700 dark:text-neutral-300 hover:bg-neutral-50 dark:hover:bg-neutral-700 active:scale-95 transition-all touch-manipulation"
          aria-label="Toggle Menu"
          style={{ WebkitTapHighlightColor: 'transparent' }}
        >
          {mobileMenuOpen ? <X size={22} strokeWidth={2.5} /> : <Menu size={22} strokeWidth={2.5} />}
          {/* Tooltip */}
          <span className="absolute top-full left-1/2 -translate-x-1/2 mt-2 px-2.5 py-1.5 bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 text-xs font-medium rounded-lg opacity-0 group-hover:opacity-100 transition-all duration-200 whitespace-nowrap pointer-events-none z-[10001] shadow-xl border border-neutral-700 dark:border-neutral-300">
            {mobileMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
          </span>
        </button>

        {/* Menu mobile overlay - ENHANCED with smooth fade */}
        {mobileMenuOpen && (
          <div
            className="lg:hidden fixed inset-0 bg-black/60 z-30 transition-opacity duration-300"
            onClick={() => setMobileMenuOpen(false)}
            style={{
              backdropFilter: 'none',
              WebkitBackdropFilter: 'none',
              filter: 'none'
            } as React.CSSProperties}
          />
        )}

        {/* Menu mobile drawer - ENHANCED for touch with better spacing */}
        <nav className={`lg:hidden fixed left-0 top-0 h-full w-72 sm:w-80 max-w-[90vw] flex flex-col border-r border-neutral-200 dark:border-white/10 bg-white dark:bg-neutral-900 z-40 transform transition-transform duration-300 ease-out shadow-2xl ${
          mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
        style={{ WebkitOverflowScrolling: 'touch' }}
        >
          {/* Header mobile - ENHANCED */}
          <div className="w-full px-4 sm:px-6 pt-20 pb-6 flex items-center gap-3 border-b border-neutral-200 dark:border-white/10 flex-shrink-0">
            <img
              src={getLogoPath(isDark)}
              alt="SnapFolioo"
              className="w-10 h-10 sm:w-12 sm:h-12 object-contain flex-shrink-0"
              style={{ imageRendering: 'crisp-edges' }}
              width="48"
              height="48"
              loading="eager"
            />
            <span className="text-lg sm:text-xl font-bold text-neutral-900 dark:text-white">SnapFolioo</span>
          </div>
          
          {/* Navigation principale - ENHANCED with better touch targets */}
          <div className="flex-1 w-full px-3 sm:px-4 py-4 space-y-1.5 overflow-y-auto custom-scrollbar" style={{ WebkitOverflowScrolling: 'touch' }}>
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
                  className={`w-full flex items-center gap-3 sm:gap-4 px-4 sm:px-5 py-4 sm:py-4.5 rounded-xl transition-all min-h-[52px] active:scale-[0.98] touch-manipulation ${
                    isActive
                      ? 'bg-brand-500 dark:bg-brand-600 text-white shadow-md'
                      : 'text-neutral-600 dark:text-neutral-400 bg-neutral-50 dark:bg-neutral-800/50 active:bg-neutral-100 dark:active:bg-neutral-700'
                  }`}
                  style={{ WebkitTapHighlightColor: 'transparent' }}
                >
                  <Icon size={22} strokeWidth={isActive ? 2.5 : 2} />
                  <span className="font-semibold text-base sm:text-base">{section.label}</span>
                </button>
              );
            })}
          </div>
          {/* Footer actions - ENHANCED */}
          <div className="w-full px-3 sm:px-4 py-4 space-y-1.5 border-t border-neutral-200 dark:border-white/10 flex-shrink-0">
            <button
              onClick={() => {
                setActiveSection('style');
                setMobileMenuOpen(false);
              }}
              className={`w-full flex items-center gap-3 sm:gap-4 px-4 sm:px-5 py-4 sm:py-4.5 rounded-xl transition-all min-h-[52px] active:scale-[0.98] touch-manipulation ${
                activeSection === 'style'
                  ? 'bg-brand-500 dark:bg-brand-600 text-white shadow-md'
                  : 'text-neutral-600 dark:text-neutral-400 bg-neutral-50 dark:bg-neutral-800/50 active:bg-neutral-100 dark:active:bg-neutral-700'
              }`}
              style={{ WebkitTapHighlightColor: 'transparent' }}
            >
              <Palette size={22} strokeWidth={activeSection === 'style' ? 2.5 : 2} />
              <span className="font-semibold text-base sm:text-base">Style</span>
            </button>
            <button
              onClick={() => {
                setActiveSection('seo');
                setMobileMenuOpen(false);
              }}
              className={`w-full flex items-center gap-3 sm:gap-4 px-4 sm:px-5 py-4 sm:py-4.5 rounded-xl transition-all min-h-[52px] active:scale-[0.98] touch-manipulation ${
                activeSection === 'seo'
                  ? 'bg-brand-500 dark:bg-brand-600 text-white shadow-md'
                  : 'text-neutral-600 dark:text-neutral-400 bg-neutral-50 dark:bg-neutral-800/50 active:bg-neutral-100 dark:active:bg-neutral-700'
              }`}
              style={{ WebkitTapHighlightColor: 'transparent' }}
            >
              <Search size={22} strokeWidth={activeSection === 'seo' ? 2.5 : 2} />
              <span className="font-semibold text-base sm:text-base">SEO</span>
            </button>
            <button
              onClick={() => {
                setActiveSection('history');
                setMobileMenuOpen(false);
              }}
              className="w-full flex items-center gap-3 sm:gap-4 px-4 sm:px-5 py-4 sm:py-4.5 rounded-xl text-neutral-600 dark:text-neutral-400 bg-neutral-50 dark:bg-neutral-800/50 active:bg-neutral-100 dark:active:bg-neutral-700 transition-all min-h-[52px] active:scale-[0.98] touch-manipulation"
              style={{ WebkitTapHighlightColor: 'transparent' }}
            >
              <History size={22} strokeWidth={2} />
              <span className="font-semibold text-base sm:text-base">Historique</span>
            </button>
          </div>
        </nav>

        {/* Micro-Sidebar Desktop - SCROLLABLE & OPTIMIZED FOR 100% ZOOM */}
        <nav className="hidden lg:flex w-20 flex-col items-center border-r border-neutral-200 dark:border-white/10 bg-white dark:bg-neutral-900 z-20 overflow-visible">
          {/* Logo - Fixed at top with tooltip */}
          <div className="flex-shrink-0 pt-4 pb-3 px-2 group relative">
            <img
              src={getLogoPath(isDark)}
              alt="SnapFolioo"
              className="w-12 h-12 object-contain transition-all duration-300 hover:scale-110 cursor-pointer relative z-10"
              style={{ imageRendering: 'crisp-edges' }}
              width="48"
              height="48"
              loading="eager"
            />
            {/* Tooltip pour le logo */}
            <span className="absolute left-full ml-3 top-1/2 -translate-y-1/2 bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white text-xs px-2.5 py-1.5 rounded-xl opacity-0 group-hover:opacity-100 transition-all duration-200 whitespace-nowrap pointer-events-none z-[10001] shadow-xl border border-neutral-200 dark:border-white/10">
              SnapFolioo
            </span>
          </div>

          {/* Scrollable section with all navigation items - CRITICAL FIX */}
          <div className="flex-1 w-full overflow-y-auto overflow-x-visible custom-scrollbar px-2 py-2" style={{ WebkitOverflowScrolling: 'touch' }}>
            <div className="flex flex-col gap-2.5 w-full">
              {/* Main sections - Reduced gap for better fit */}
              {sections.map((section) => {
                const Icon = section.icon;
                const isActive = activeSection === section.id;

                return (
                  <button
                    key={section.id}
                    onClick={() => setActiveSection(section.id as Section)}
                    className={`
                      group relative flex justify-center items-center w-full h-12 rounded-xl transition-all flex-shrink-0
                      ${isActive
                        ? 'bg-brand-100 dark:bg-white/10 text-brand-600 dark:text-white shadow-inner ring-1 ring-brand-200 dark:ring-white/20'
                        : 'text-neutral-500 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-white/5 hover:text-neutral-900 dark:hover:text-white'
                      }
                    `}
                    aria-label={section.label}
                    title={section.label}
                  >
                    <Icon size={18} className="relative z-10" />
                    <span className="absolute left-full ml-3 top-1/2 -translate-y-1/2 bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white text-xs px-2.5 py-1.5 rounded-xl opacity-0 group-hover:opacity-100 transition-all duration-200 whitespace-nowrap border border-neutral-200 dark:border-white/10 pointer-events-none z-[10001] shadow-xl">
                      {section.label}
                    </span>
                  </button>
                );
              })}

              {/* Divider */}
              <div className="my-1.5 border-t border-neutral-200 dark:border-white/10"></div>

              {/* Style & SEO - Reduced gap with tooltips */}
              <button
                onClick={() => setActiveSection('style')}
                className={`group relative flex justify-center items-center w-full h-12 rounded-xl transition flex-shrink-0 ${
                  activeSection === 'style'
                    ? 'bg-brand-100 dark:bg-white/10 text-brand-700 dark:text-white'
                    : 'text-neutral-500 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-white/5 hover:text-neutral-900 dark:hover:text-white'
                }`}
                aria-label="Style"
                title="Style & Couleurs"
              >
                <Palette size={18} className="relative z-10" />
                {/* Tooltip */}
                <span className="absolute left-full ml-3 top-1/2 -translate-y-1/2 bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white text-xs px-2.5 py-1.5 rounded-xl opacity-0 group-hover:opacity-100 transition-all duration-200 whitespace-nowrap border border-neutral-200 dark:border-white/10 pointer-events-none z-[10001] shadow-xl">
                  Style & Couleurs
                </span>
              </button>
              <button
                onClick={() => setActiveSection('seo')}
                className={`group relative flex justify-center items-center w-full h-12 rounded-xl transition flex-shrink-0 ${
                  activeSection === 'seo'
                    ? 'bg-brand-100 dark:bg-white/10 text-brand-700 dark:text-white'
                    : 'text-neutral-500 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-white/5 hover:text-neutral-900 dark:hover:text-white'
                }`}
                aria-label="SEO"
                title="Référencement (SEO)"
              >
                <Search size={18} className="relative z-10" />
                {/* Tooltip */}
                <span className="absolute left-full ml-3 top-1/2 -translate-y-1/2 bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white text-xs px-2.5 py-1.5 rounded-xl opacity-0 group-hover:opacity-100 transition-all duration-200 whitespace-nowrap border border-neutral-200 dark:border-white/10 pointer-events-none z-[10001] shadow-xl">
                  Référencement (SEO)
                </span>
              </button>
            </div>
          </div>

          {/* History button - Fixed at bottom with tooltip */}
          <div className="flex-shrink-0 pb-4 px-2">
            <button
              onClick={() => setActiveSection('history')}
              className="group relative flex justify-center items-center w-12 h-12 rounded-xl hover:bg-neutral-100 dark:hover:bg-white/5 text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white transition"
              aria-label="Historique"
              title="Historique des versions"
            >
              <History size={18} className="relative z-10" />
              {/* Tooltip */}
              <span className="absolute left-full ml-3 top-1/2 -translate-y-1/2 bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white text-xs px-2.5 py-1.5 rounded-xl opacity-0 group-hover:opacity-100 transition-all duration-200 whitespace-nowrap border border-neutral-200 dark:border-white/10 pointer-events-none z-[10001] shadow-xl">
                Historique des versions
              </span>
            </button>
          </div>
        </nav>

        {/* Panel d'édition - FULLY RESPONSIVE & MOBILE-OPTIMIZED */}
        <aside className={`
          ${showPreview ? 'hidden lg:flex' : 'flex'}
          w-full lg:w-96 xl:w-[28rem]
          flex-col
          border-r border-neutral-200 dark:border-white/10
          bg-white dark:bg-neutral-900
          overflow-hidden
        `}
        style={{
          backdropFilter: 'none',
          WebkitBackdropFilter: 'none',
          filter: 'none'
        } as React.CSSProperties}
        >
          {/* Header - ENHANCED for mobile */}
          <div className="min-h-[64px] sm:min-h-[60px] lg:min-h-[56px] flex items-center justify-between px-4 sm:px-5 lg:px-6 py-3 sm:py-3.5 border-b border-neutral-200 dark:border-neutral-700/50 bg-white dark:bg-neutral-900 flex-shrink-0">
            <div className="flex-1 min-w-0">
              {saving ? (
                <p className="text-xs lg:text-[11px] text-neutral-500 dark:text-neutral-400 flex items-center gap-1.5">
                  <span>Enregistrement...</span>
                </p>
              ) : lastSaved ? (
                <p className="text-xs lg:text-[11px] text-neutral-500 dark:text-neutral-400 flex items-center gap-1.5">
                  <CheckCheck size={14} className="text-accent-500 dark:text-accent-400 flex-shrink-0" />
                  <span>Sauvegardé {formatTime(lastSaved)}</span>
                </p>
              ) : null}
            </div>
            <button
              onClick={() => setShowPreview(true)}
              className="lg:hidden px-4 sm:px-5 py-3 sm:py-3 bg-gradient-to-r from-brand-500 to-accent-500 text-white rounded-xl text-sm sm:text-base font-semibold flex items-center gap-2 hover:from-brand-600 hover:to-accent-600 active:scale-95 transition-all shadow-md hover:shadow-lg min-h-[48px] touch-manipulation"
              style={{ WebkitTapHighlightColor: 'transparent' }}
            >
              <Eye size={18} strokeWidth={2.5} />
              <span>Aperçu</span>
            </button>
          </div>

          {/* Contenu scrollable - ENHANCED Touch-optimized */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-5 lg:p-6 space-y-5 sm:space-y-6 custom-scrollbar" style={{ WebkitOverflowScrolling: 'touch' }}>
            {/* Section Hero */}
            {activeSection === 'hero' && (
              <>
                <div className="space-y-2.5 sm:space-y-3">
                  <label className="block text-xs sm:text-xs font-bold text-neutral-700 dark:text-neutral-300 uppercase tracking-wider mb-2.5 sm:mb-2">
                    Titre Principal
                  </label>
                  <textarea
                    value={data.hero_data.title}
                    onChange={(e) => updateData('hero_data', { ...data.hero_data, title: e.target.value })}
                    rows={3}
                    className="w-full bg-neutral-50 dark:bg-neutral-800/50 text-neutral-900 dark:text-white text-base sm:text-base lg:text-sm rounded-xl p-4 sm:p-4 lg:p-3.5 border-2 border-neutral-200 dark:border-neutral-700/50 focus:border-brand-500 dark:focus:border-brand-400 focus:ring-2 focus:ring-brand-500/20 dark:focus:ring-brand-400/20 outline-none transition-all duration-200 resize-none placeholder-neutral-400 dark:placeholder-neutral-500 shadow-sm hover:border-neutral-300 dark:hover:border-neutral-600 min-h-[56px] sm:min-h-[52px] leading-relaxed"
                    placeholder="Votre titre accrocheur..."
                    spellCheck={false}
                    style={{ fontSize: '16px' }} // Prevent zoom on iOS
                  />
                </div>

                <div className="space-y-2.5 sm:space-y-3">
                  <label className="block text-xs sm:text-xs font-bold text-neutral-700 dark:text-neutral-300 uppercase tracking-wider mb-2.5 sm:mb-2">
                    Sous-titre
                  </label>
                  <textarea
                    value={data.hero_data.subtitle}
                    onChange={(e) => updateData('hero_data', { ...data.hero_data, subtitle: e.target.value })}
                    rows={4}
                    className="w-full bg-neutral-50 dark:bg-neutral-800/50 text-neutral-900 dark:text-neutral-200 text-base sm:text-base lg:text-sm rounded-xl p-4 sm:p-4 lg:p-3.5 border-2 border-neutral-200 dark:border-neutral-700/50 focus:border-brand-500 dark:focus:border-brand-400 focus:ring-2 focus:ring-brand-500/20 dark:focus:ring-brand-400/20 outline-none transition-all duration-200 resize-none leading-relaxed placeholder-neutral-400 dark:placeholder-neutral-500 shadow-sm hover:border-neutral-300 dark:hover:border-neutral-600 min-h-[56px] sm:min-h-[52px]"
                    placeholder="Décrivez votre expertise..."
                    spellCheck={false}
                    style={{ fontSize: '16px' }} // Prevent zoom on iOS
                  />
                </div>

                <div className="space-y-3">
                  <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 uppercase tracking-wider mb-2">
                    Image de Fond
                  </label>

                  <div
                    onClick={() => openImageUploader('hero_data.bgImage')}
                    className="group relative w-full h-40 lg:h-36 rounded-xl border-2 border-dashed border-neutral-300 dark:border-neutral-600 hover:border-brand-500 dark:hover:border-brand-400 hover:bg-brand-50/50 dark:hover:bg-brand-900/10 transition-all duration-200 flex flex-col items-center justify-center cursor-pointer overflow-hidden bg-neutral-50 dark:bg-neutral-800/30 active:scale-[0.98]"
                  >
                    {data.hero_data.bgImage && (
                      <img
                        src={data.hero_data.bgImage}
                        alt="Background"
                        className="absolute inset-0 w-full h-full object-cover opacity-30 group-hover:opacity-20 transition-opacity duration-200"
                      />
                    )}
                    <div className="relative z-10 flex flex-col items-center gap-2">
                      <Upload size={24} className="text-neutral-400 dark:text-neutral-500 group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors" />
                      <span className="text-sm font-medium text-neutral-500 dark:text-neutral-400 group-hover:text-brand-700 dark:group-hover:text-brand-400 transition-colors">
                        {data.hero_data.bgImage ? "Changer l'image" : "Ajouter une image"}
                      </span>
                    </div>
                  </div>

                  <input
                    type="text"
                    value={data.hero_data.bgImage || ''}
                    onChange={(e) => updateData('hero_data', { ...data.hero_data, bgImage: e.target.value })}
                    placeholder="URL de l'image..."
                    className="w-full bg-neutral-50 dark:bg-neutral-800/50 text-neutral-700 dark:text-neutral-300 text-sm rounded-xl px-4 py-3 border-2 border-neutral-200 dark:border-neutral-700/50 focus:border-brand-500 dark:focus:border-brand-400 focus:ring-2 focus:ring-brand-500/20 dark:focus:ring-brand-400/20 outline-none transition-all duration-200 placeholder-neutral-400 dark:placeholder-neutral-500 min-h-[48px]"
                  />
                </div>

              </>
            )}

            {/* Section Profile */}
            {activeSection === 'profile' && (
              <>
                <div className="space-y-3">
                  <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 uppercase tracking-wider mb-2">
                    Nom Complet
                  </label>
                  <input
                    type="text"
                    value={data.profile_data.name}
                    onChange={(e) => updateData('profile_data', { ...data.profile_data, name: e.target.value })}
                    className="w-full bg-neutral-50 dark:bg-neutral-800/50 text-neutral-900 dark:text-white text-base lg:text-sm rounded-xl p-4 lg:p-3.5 border-2 border-neutral-200 dark:border-neutral-700/50 focus:border-brand-500 dark:focus:border-brand-400 focus:ring-2 focus:ring-brand-500/20 dark:focus:ring-brand-400/20 outline-none transition-all duration-200 placeholder-neutral-400 dark:placeholder-neutral-500 shadow-soft hover:border-neutral-300 dark:hover:border-neutral-600 min-h-[52px]"
                    placeholder="Votre nom complet"
                  />
                </div>

                <div className="space-y-3">
                  <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 uppercase tracking-wider mb-2">
                    Titre / Rôle
                  </label>
                  <input
                    type="text"
                    value={data.profile_data.role}
                    onChange={(e) => updateData('profile_data', { ...data.profile_data, role: e.target.value })}
                    className="w-full bg-neutral-50 dark:bg-neutral-800/50 text-neutral-900 dark:text-white text-base lg:text-sm rounded-xl p-4 lg:p-3.5 border-2 border-neutral-200 dark:border-neutral-700/50 focus:border-brand-500 dark:focus:border-brand-400 focus:ring-2 focus:ring-brand-500/20 dark:focus:ring-brand-400/20 outline-none transition-all duration-200 placeholder-neutral-400 dark:placeholder-neutral-500 shadow-soft hover:border-neutral-300 dark:hover:border-neutral-600 min-h-[52px]"
                    placeholder="Votre titre professionnel"
                  />
                </div>

                <div className="space-y-3">
                  <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 uppercase tracking-wider mb-2">
                    Bio / Description
                  </label>
                  <textarea
                    value={data.profile_data.bio}
                    onChange={(e) => updateData('profile_data', { ...data.profile_data, bio: e.target.value })}
                    rows={6}
                    className="w-full bg-neutral-50 dark:bg-neutral-800/50 text-neutral-900 dark:text-neutral-200 text-base lg:text-sm rounded-xl p-4 lg:p-3.5 border-2 border-neutral-200 dark:border-neutral-700/50 focus:border-brand-500 dark:focus:border-brand-400 focus:ring-2 focus:ring-brand-500/20 dark:focus:ring-brand-400/20 outline-none transition-all duration-200 resize-none leading-relaxed placeholder-neutral-400 dark:placeholder-neutral-500 shadow-soft hover:border-neutral-300 dark:hover:border-neutral-600 min-h-[52px]"
                    placeholder="Décrivez votre parcours et vos compétences..."
                    spellCheck={false}
                  />
                </div>

                <div className="space-y-3">
                  <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 uppercase tracking-wider mb-2">
                    Photo de Profil
                  </label>

                  <div
                    onClick={() => openImageUploader('profile_data.avatar')}
                    className="group relative w-full h-40 lg:h-36 rounded-xl border-2 border-dashed border-neutral-300 dark:border-neutral-600 hover:border-brand-500 dark:hover:border-brand-400 hover:bg-brand-50/50 dark:hover:bg-brand-900/10 transition-all duration-200 flex flex-col items-center justify-center cursor-pointer overflow-hidden bg-neutral-50 dark:bg-neutral-800/30 active:scale-[0.98]"
                  >
                    {data.profile_data.avatar && (
                      <img
                        src={data.profile_data.avatar}
                        alt="Avatar"
                        className="absolute inset-0 w-full h-full object-cover opacity-30 group-hover:opacity-20 transition-opacity duration-200"
                      />
                    )}
                    <div className="relative z-10 flex flex-col items-center gap-2">
                      <Upload size={24} className="text-neutral-400 dark:text-neutral-500 group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors" />
                      <span className="text-sm font-medium text-neutral-500 dark:text-neutral-400 group-hover:text-brand-700 dark:group-hover:text-brand-400 transition-colors">
                        {data.profile_data.avatar ? "Changer l'avatar" : "Ajouter un avatar"}
                      </span>
                    </div>
                  </div>

                  <input
                    type="text"
                    value={data.profile_data.avatar || ''}
                    onChange={(e) => updateData('profile_data', { ...data.profile_data, avatar: e.target.value })}
                    placeholder="URL de l'avatar..."
                    className="w-full bg-neutral-50 dark:bg-neutral-800/50 text-neutral-700 dark:text-neutral-300 text-sm rounded-xl px-4 py-3 border-2 border-neutral-200 dark:border-neutral-700/50 focus:border-brand-500 dark:focus:border-brand-400 focus:ring-2 focus:ring-brand-500/20 dark:focus:ring-brand-400/20 outline-none transition-all duration-200 placeholder-neutral-400 dark:placeholder-neutral-500 min-h-[48px]"
                  />
                </div>

                <div className="space-y-3">
                  <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 uppercase tracking-wider mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    value={data.profile_data.email}
                    onChange={(e) => updateData('profile_data', { ...data.profile_data, email: e.target.value })}
                    className="w-full bg-neutral-50 dark:bg-neutral-800/50 text-neutral-900 dark:text-white text-base lg:text-sm rounded-xl p-4 lg:p-3.5 border-2 border-neutral-200 dark:border-neutral-700/50 focus:border-brand-500 dark:focus:border-brand-400 focus:ring-2 focus:ring-brand-500/20 dark:focus:ring-brand-400/20 outline-none transition-all duration-200 placeholder-neutral-400 dark:placeholder-neutral-500 shadow-soft hover:border-neutral-300 dark:hover:border-neutral-600 min-h-[52px]"
                    placeholder="votre@email.com"
                  />
                </div>

                <div className="space-y-3">
                  <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 uppercase tracking-wider mb-2">
                    Téléphone
                  </label>
                  <input
                    type="tel"
                    value={data.profile_data.phone}
                    onChange={(e) => updateData('profile_data', { ...data.profile_data, phone: e.target.value })}
                    className="w-full bg-neutral-50 dark:bg-neutral-800/50 text-neutral-900 dark:text-white text-base lg:text-sm rounded-xl p-4 lg:p-3.5 border-2 border-neutral-200 dark:border-neutral-700/50 focus:border-brand-500 dark:focus:border-brand-400 focus:ring-2 focus:ring-brand-500/20 dark:focus:ring-brand-400/20 outline-none transition-all duration-200 placeholder-neutral-400 dark:placeholder-neutral-500 shadow-soft hover:border-neutral-300 dark:hover:border-neutral-600 min-h-[52px]"
                    placeholder="+33 6 12 34 56 78"
                  />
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
                    <div key={index} className="space-y-3 p-4 lg:p-4 bg-neutral-50 dark:bg-neutral-800/50 rounded-xl border-2 border-neutral-200 dark:border-white/5">
                      <div className="flex justify-between items-center">
                        <span className="text-xs font-bold text-neutral-600 dark:text-neutral-400 uppercase">Service {index + 1}</span>
                        <button
                          onClick={() => {
                            const newServices = data.services.filter((_, i) => i !== index);
                            updateData('services', newServices);
                          }}
                          className="text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300 text-sm font-medium px-3 py-1.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 transition min-h-[36px]"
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
                        className="w-full bg-white dark:bg-neutral-700 text-neutral-900 dark:text-white text-base lg:text-sm rounded-xl p-4 lg:p-3 border-2 border-neutral-200 dark:border-transparent focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 outline-none transition min-h-[48px]"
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
                        className="w-full bg-white dark:bg-neutral-700 text-neutral-900 dark:text-white text-base lg:text-sm rounded-xl p-4 lg:p-3 border-2 border-neutral-200 dark:border-transparent focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 outline-none transition min-h-[48px]"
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
                        className="w-full bg-white dark:bg-neutral-700 text-neutral-900 dark:text-neutral-200 text-base lg:text-sm rounded-xl p-4 lg:p-3 border-2 border-neutral-200 dark:border-transparent focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 outline-none transition resize-none min-h-[48px]"
                      />
                    </div>
                  ))}

                    <button
                      onClick={() => {
                        const newServices = [...data.services, { title: '', desc: '', icon: 'Zap' }];
                        updateData('services', newServices);
                      }}
                      className="w-full py-3.5 lg:py-2.5 rounded-xl border-2 border-dashed border-neutral-300 dark:border-neutral-600 text-neutral-600 dark:text-neutral-400 hover:border-brand-500 hover:text-brand-700 dark:hover:text-white transition text-base lg:text-sm font-medium min-h-[48px] active:scale-[0.98]"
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
                    <div key={index} className="space-y-3 p-4 bg-neutral-50 dark:bg-neutral-800/50 rounded-xl border-2 border-neutral-200 dark:border-white/5">
                      <div className="flex justify-between items-center">
                        <span className="text-xs font-bold text-neutral-600 dark:text-neutral-400 uppercase">Projet {index + 1}</span>
                        <button
                          onClick={() => {
                            const newProjects = data.projects.filter((_, i) => i !== index);
                            updateData('projects', newProjects);
                          }}
                          className="text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300 text-sm font-medium px-3 py-1.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 transition min-h-[36px]"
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
                        className="w-full bg-white dark:bg-neutral-700 text-neutral-900 dark:text-white text-base lg:text-sm rounded-xl p-4 lg:p-3 border-2 border-neutral-200 dark:border-transparent focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 outline-none transition min-h-[48px]"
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
                        className="w-full bg-white dark:bg-neutral-700 text-neutral-900 dark:text-white text-base lg:text-sm rounded-xl p-4 lg:p-3 border-2 border-neutral-200 dark:border-transparent focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 outline-none transition min-h-[48px]"
                      />

                      <div className="space-y-2">
                        <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 uppercase tracking-wider">
                          Image du Projet
                        </label>
                        <div
                          onClick={() => openImageUploader(`projects.${index}.img`)}
                          className="group relative w-full h-32 lg:h-28 rounded-xl border-2 border-dashed border-neutral-300 dark:border-neutral-600 hover:border-brand-500 dark:hover:border-brand-400 hover:bg-brand-50/50 dark:hover:bg-brand-900/10 transition-all duration-200 flex flex-col items-center justify-center cursor-pointer overflow-hidden bg-neutral-50 dark:bg-neutral-800/30 active:scale-[0.98]"
                        >
                          {project.img && (
                            <img
                              src={project.img}
                              alt={project.title || 'Project image'}
                              className="absolute inset-0 w-full h-full object-cover opacity-30 group-hover:opacity-20 transition-opacity duration-200"
                            />
                          )}
                          <div className="relative z-10 flex flex-col items-center gap-2">
                            <Upload size={20} className="text-neutral-400 dark:text-neutral-500 group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors" />
                            <span className="text-xs font-medium text-neutral-500 dark:text-neutral-400 group-hover:text-brand-700 dark:group-hover:text-brand-400 transition-colors">
                              {project.img ? "Changer l'image" : "Upload image"}
                            </span>
                          </div>
                        </div>
                        {project.img && (
                          <button
                            onClick={() => {
                              const newProjects = [...data.projects];
                              newProjects[index] = { ...project, img: '' };
                              updateData('projects', newProjects);
                            }}
                            className="text-xs text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300 font-medium px-2 py-1 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 transition"
                          >
                            Supprimer l'image
                          </button>
                        )}
                      </div>
                    </div>
                  ))}

                    <button
                      onClick={() => {
                        const newProjects = [...data.projects, { title: '', category: '', img: '' }];
                        updateData('projects', newProjects);
                      }}
                      className="w-full py-3.5 lg:py-2.5 rounded-xl border-2 border-dashed border-neutral-300 dark:border-neutral-600 text-neutral-600 dark:text-neutral-400 hover:border-brand-500 hover:text-brand-700 dark:hover:text-white transition text-base lg:text-sm font-medium min-h-[48px] active:scale-[0.98]"
                    >
                      + Ajouter un projet
                    </button>
                  </div>
                )}
              </>
            )}

            {/* Section Contact & Réseaux sociaux */}
            {activeSection === 'contact' && (
              <>
                <div className="space-y-4">
                  <div className="bg-blue-50 dark:bg-blue-900/20 border-2 border-blue-200 dark:border-blue-800 rounded-xl p-4 mb-4">
                    <p className="text-sm text-blue-800 dark:text-blue-200">
                      💡 <strong>Configurez vos réseaux sociaux</strong> pour que les visiteurs puissent vous contacter facilement. Les liens seront affichés dans la section contact de votre portfolio.
                    </p>
                  </div>

                  <div className="space-y-3">
                    <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 uppercase tracking-wider mb-2">
                      LinkedIn
                    </label>
                    <input
                      type="url"
                      value={data.profile_data.socials?.linkedin || ''}
                      onChange={(e) => updateData('profile_data', { 
                        ...data.profile_data, 
                        socials: { 
                          ...data.profile_data.socials, 
                          linkedin: e.target.value || '#' 
                        } 
                      })}
                      className="w-full bg-neutral-50 dark:bg-neutral-800/50 text-neutral-900 dark:text-white text-base lg:text-sm rounded-xl p-4 lg:p-3.5 border-2 border-neutral-200 dark:border-neutral-700/50 focus:border-brand-500 dark:focus:border-brand-400 focus:ring-2 focus:ring-brand-500/20 dark:focus:ring-brand-400/20 outline-none transition-all duration-200 placeholder-neutral-400 dark:placeholder-neutral-500 shadow-soft hover:border-neutral-300 dark:hover:border-neutral-600 min-h-[52px]"
                      placeholder="https://linkedin.com/in/votre-profil"
                    />
                  </div>

                  <div className="space-y-3">
                    <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 uppercase tracking-wider mb-2">
                      Twitter / X
                    </label>
                    <input
                      type="url"
                      value={data.profile_data.socials?.twitter || ''}
                      onChange={(e) => updateData('profile_data', { 
                        ...data.profile_data, 
                        socials: { 
                          ...data.profile_data.socials, 
                          twitter: e.target.value || '#' 
                        } 
                      })}
                      className="w-full bg-neutral-50 dark:bg-neutral-800/50 text-neutral-900 dark:text-white text-base lg:text-sm rounded-xl p-4 lg:p-3.5 border-2 border-neutral-200 dark:border-neutral-700/50 focus:border-brand-500 dark:focus:border-brand-400 focus:ring-2 focus:ring-brand-500/20 dark:focus:ring-brand-400/20 outline-none transition-all duration-200 placeholder-neutral-400 dark:placeholder-neutral-500 shadow-soft hover:border-neutral-300 dark:hover:border-neutral-600 min-h-[52px]"
                      placeholder="https://twitter.com/votre-compte"
                    />
                  </div>

                  <div className="space-y-3">
                    <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 uppercase tracking-wider mb-2">
                      Instagram
                    </label>
                    <input
                      type="url"
                      value={data.profile_data.socials?.instagram || ''}
                      onChange={(e) => updateData('profile_data', { 
                        ...data.profile_data, 
                        socials: { 
                          ...data.profile_data.socials, 
                          instagram: e.target.value || '#' 
                        } 
                      })}
                      className="w-full bg-neutral-50 dark:bg-neutral-800/50 text-neutral-900 dark:text-white text-base lg:text-sm rounded-xl p-4 lg:p-3.5 border-2 border-neutral-200 dark:border-neutral-700/50 focus:border-brand-500 dark:focus:border-brand-400 focus:ring-2 focus:ring-brand-500/20 dark:focus:ring-brand-400/20 outline-none transition-all duration-200 placeholder-neutral-400 dark:placeholder-neutral-500 shadow-soft hover:border-neutral-300 dark:hover:border-neutral-600 min-h-[52px]"
                      placeholder="https://instagram.com/votre-compte"
                    />
                  </div>

                  <div className="space-y-3">
                    <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 uppercase tracking-wider mb-2">
                      Facebook
                    </label>
                    <input
                      type="url"
                      value={data.profile_data.socials?.facebook || ''}
                      onChange={(e) => updateData('profile_data', { 
                        ...data.profile_data, 
                        socials: { 
                          ...data.profile_data.socials, 
                          facebook: e.target.value || '#' 
                        } 
                      })}
                      className="w-full bg-neutral-50 dark:bg-neutral-800/50 text-neutral-900 dark:text-white text-base lg:text-sm rounded-xl p-4 lg:p-3.5 border-2 border-neutral-200 dark:border-neutral-700/50 focus:border-brand-500 dark:focus:border-brand-400 focus:ring-2 focus:ring-brand-500/20 dark:focus:ring-brand-400/20 outline-none transition-all duration-200 placeholder-neutral-400 dark:placeholder-neutral-500 shadow-soft hover:border-neutral-300 dark:hover:border-neutral-600 min-h-[52px]"
                      placeholder="https://facebook.com/votre-profil"
                    />
                  </div>

                  <div className="space-y-3">
                    <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 uppercase tracking-wider mb-2">
                      Gmail / Email
                    </label>
                    <input
                      type="email"
                      value={data.profile_data.socials?.gmail || ''}
                      onChange={(e) => updateData('profile_data', { 
                        ...data.profile_data, 
                        socials: { 
                          ...data.profile_data.socials, 
                          gmail: e.target.value || '#' 
                        } 
                      })}
                      className="w-full bg-neutral-50 dark:bg-neutral-800/50 text-neutral-900 dark:text-white text-base lg:text-sm rounded-xl p-4 lg:p-3.5 border-2 border-neutral-200 dark:border-neutral-700/50 focus:border-brand-500 dark:focus:border-brand-400 focus:ring-2 focus:ring-brand-500/20 dark:focus:ring-brand-400/20 outline-none transition-all duration-200 placeholder-neutral-400 dark:placeholder-neutral-500 shadow-soft hover:border-neutral-300 dark:hover:border-neutral-600 min-h-[52px]"
                      placeholder="votre.email@gmail.com"
                    />
                    <p className="text-xs text-neutral-500 dark:text-neutral-400">
                      L'adresse email sera utilisée pour créer un lien "mailto:" dans le portfolio
                    </p>
                  </div>
                </div>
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
                    <div key={index} className="space-y-3 p-4 bg-neutral-50 dark:bg-neutral-800/50 rounded-xl border-2 border-neutral-200 dark:border-white/5">
                      <div className="flex justify-between items-center">
                        <span className="text-xs font-bold text-neutral-600 dark:text-neutral-400 uppercase">Expérience {index + 1}</span>
                        <button
                          onClick={() => {
                            const newExperience = data.experience.filter((_, i) => i !== index);
                            updateData('experience', newExperience);
                          }}
                          className="text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300 text-sm font-medium px-3 py-1.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 transition min-h-[36px]"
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
                        className="w-full bg-white dark:bg-neutral-700 text-neutral-900 dark:text-white text-base lg:text-sm rounded-xl p-4 lg:p-3 border-2 border-neutral-200 dark:border-transparent focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 outline-none transition min-h-[48px]"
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
                        className="w-full bg-white dark:bg-neutral-700 text-neutral-900 dark:text-white text-base lg:text-sm rounded-xl p-4 lg:p-3 border-2 border-neutral-200 dark:border-transparent focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 outline-none transition min-h-[48px]"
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
                        className="w-full bg-white dark:bg-neutral-700 text-neutral-900 dark:text-white text-base lg:text-sm rounded-xl p-4 lg:p-3 border-2 border-neutral-200 dark:border-transparent focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 outline-none transition min-h-[48px]"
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
                        className="w-full bg-white dark:bg-neutral-700 text-neutral-900 dark:text-neutral-200 text-base lg:text-sm rounded-xl p-4 lg:p-3 border-2 border-neutral-200 dark:border-transparent focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 outline-none transition resize-none min-h-[48px]"
                      />
                    </div>
                  ))}

                    <button
                      onClick={() => {
                        const newExperience = [...data.experience, { role: '', company: '', date: '', desc: '' }];
                        updateData('experience', newExperience);
                      }}
                      className="w-full py-3.5 lg:py-2.5 rounded-xl border-2 border-dashed border-neutral-300 dark:border-neutral-600 text-neutral-600 dark:text-neutral-400 hover:border-brand-500 hover:text-brand-700 dark:hover:text-white transition text-base lg:text-sm font-medium min-h-[48px] active:scale-[0.98]"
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
                    <div key={index} className="space-y-3 p-4 bg-neutral-50 dark:bg-neutral-800/50 rounded-xl border-2 border-neutral-200 dark:border-white/5">
                      <div className="flex justify-between items-center">
                        <span className="text-xs font-bold text-neutral-600 dark:text-neutral-400 uppercase">Témoignage {index + 1}</span>
                        <button
                          onClick={() => {
                            const newTestimonials = data.testimonials.filter((_, i) => i !== index);
                            updateData('testimonials', newTestimonials);
                          }}
                          className="text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300 text-sm font-medium px-3 py-1.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 transition min-h-[36px]"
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
                        className="w-full bg-white dark:bg-neutral-700 text-neutral-900 dark:text-white text-base lg:text-sm rounded-xl p-4 lg:p-3 border-2 border-neutral-200 dark:border-transparent focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 outline-none transition min-h-[48px]"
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
                        className="w-full bg-white dark:bg-neutral-700 text-neutral-900 dark:text-white text-base lg:text-sm rounded-xl p-4 lg:p-3 border-2 border-neutral-200 dark:border-transparent focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 outline-none transition min-h-[48px]"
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
                        className="w-full bg-white dark:bg-neutral-700 text-neutral-900 dark:text-neutral-200 text-base lg:text-sm rounded-xl p-4 lg:p-3 border-2 border-neutral-200 dark:border-transparent focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 outline-none transition resize-none min-h-[48px]"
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
                        className="w-full bg-white dark:bg-neutral-700 text-neutral-900 dark:text-white text-base lg:text-sm rounded-xl p-4 lg:p-3 border-2 border-neutral-200 dark:border-transparent focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 outline-none transition min-h-[48px]"
                      />
                    </div>
                  ))}

                    <button
                      onClick={() => {
                        const newTestimonials = [...data.testimonials, { name: '', role: '', text: '', avatar: '' }];
                        updateData('testimonials', newTestimonials);
                      }}
                      className="w-full py-3.5 lg:py-2.5 rounded-xl border-2 border-dashed border-neutral-300 dark:border-neutral-600 text-neutral-600 dark:text-neutral-400 hover:border-brand-500 hover:text-brand-700 dark:hover:text-white transition text-base lg:text-sm font-medium min-h-[48px] active:scale-[0.98]"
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
                    <div key={index} className="space-y-3 p-4 bg-neutral-50 dark:bg-neutral-800/50 rounded-xl border-2 border-neutral-200 dark:border-white/5">
                      <div className="flex justify-between items-center">
                        <span className="text-xs font-bold text-neutral-600 dark:text-neutral-400 uppercase">Article {index + 1}</span>
                        <button
                          onClick={() => {
                            const newPosts = data.blog_posts.filter((_, i) => i !== index);
                            updateData('blog_posts', newPosts);
                          }}
                          className="text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300 text-sm font-medium px-3 py-1.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 transition min-h-[36px]"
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
                        className="w-full bg-white dark:bg-neutral-700 text-neutral-900 dark:text-white text-base lg:text-sm rounded-xl p-4 lg:p-3 border-2 border-neutral-200 dark:border-transparent focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 outline-none transition min-h-[48px]"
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
                        className="w-full bg-white dark:bg-neutral-700 text-neutral-900 dark:text-white text-base lg:text-sm rounded-xl p-4 lg:p-3 border-2 border-neutral-200 dark:border-transparent focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 outline-none transition min-h-[48px]"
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
                        className="w-full bg-white dark:bg-neutral-700 text-neutral-900 dark:text-neutral-200 text-base lg:text-sm rounded-xl p-4 lg:p-3 border-2 border-neutral-200 dark:border-transparent focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 outline-none transition resize-none min-h-[48px]"
                      />
                    </div>
                  ))}

                    <button
                      onClick={() => {
                        const newPosts = [...data.blog_posts, { title: '', date: '', excerpt: '' }];
                        updateData('blog_posts', newPosts);
                      }}
                      className="w-full py-3.5 lg:py-2.5 rounded-xl border-2 border-dashed border-neutral-300 dark:border-neutral-600 text-neutral-600 dark:text-neutral-400 hover:border-brand-500 hover:text-brand-700 dark:hover:text-white transition text-base lg:text-sm font-medium min-h-[48px] active:scale-[0.98]"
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
                <div className="space-y-6">
                  {/* Sélecteur de palette harmonieuse */}
                  <div className="space-y-3">
                    <label className="text-xs font-bold text-neutral-600 dark:text-neutral-400 uppercase tracking-wider flex items-center gap-2">
                      <Palette className="w-4 h-4" />
                      Palettes Harmonieuses
                    </label>
                    <PaletteSelector
                      onSelect={(palette) => {
                        updateData('style_config', {
                          ...data.style_config,
                          primary: palette.primary,
                          primaryDark: palette.primaryDark,
                          secondary: palette.secondary,
                          secondaryDark: palette.secondaryDark,
                          accent: palette.accent,
                          accentDark: palette.accentDark,
                          background: palette.background,
                          backgroundDark: palette.backgroundDark,
                        });
                      }}
                    />
                  </div>

                  {/* Séparateur */}
                  <div className="relative">
                    <div className="absolute inset-0 flex items-center">
                      <div className="w-full border-t border-neutral-200 dark:border-neutral-700"></div>
                    </div>
                    <div className="relative flex justify-center text-xs uppercase">
                      <span className="bg-white dark:bg-neutral-800 px-3 text-neutral-500 dark:text-neutral-400 font-medium">
                        ou personnaliser
                      </span>
                    </div>
                  </div>

                  {/* Couleurs Mode Clair */}
                  <div className="space-y-4">
                    <div className="flex items-center gap-2 text-sm font-semibold text-neutral-700 dark:text-neutral-300">
                      <div className="w-4 h-4 rounded-full bg-gradient-to-br from-yellow-300 to-orange-400"></div>
                      Mode Clair
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <ColorPicker
                        value={data.style_config.primary || '#2563eb'}
                        onChange={(color) => updateData('style_config', { ...data.style_config, primary: color })}
                        label="Primaire"
                        compact
                      />
                      <ColorPicker
                        value={data.style_config.secondary || '#6366f1'}
                        onChange={(color) => updateData('style_config', { ...data.style_config, secondary: color })}
                        label="Secondaire"
                        compact
                      />
                      <ColorPicker
                        value={data.style_config.accent || '#06b6d4'}
                        onChange={(color) => updateData('style_config', { ...data.style_config, accent: color })}
                        label="Accent"
                        compact
                      />
                      <ColorPicker
                        value={data.style_config.background || '#ffffff'}
                        onChange={(color) => updateData('style_config', { ...data.style_config, background: color })}
                        label="Fond"
                        compact
                      />
                    </div>
                  </div>

                  {/* Couleurs Mode Sombre */}
                  <div className="space-y-4">
                    <div className="flex items-center gap-2 text-sm font-semibold text-neutral-700 dark:text-neutral-300">
                      <div className="w-4 h-4 rounded-full bg-gradient-to-br from-indigo-600 to-purple-800"></div>
                      Mode Sombre
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <ColorPicker
                        value={data.style_config.primaryDark || data.style_config.primary || '#3b82f6'}
                        onChange={(color) => updateData('style_config', { ...data.style_config, primaryDark: color })}
                        label="Primaire"
                        compact
                      />
                      <ColorPicker
                        value={data.style_config.secondaryDark || data.style_config.secondary || '#818cf8'}
                        onChange={(color) => updateData('style_config', { ...data.style_config, secondaryDark: color })}
                        label="Secondaire"
                        compact
                      />
                      <ColorPicker
                        value={data.style_config.accentDark || data.style_config.accent || '#22d3ee'}
                        onChange={(color) => updateData('style_config', { ...data.style_config, accentDark: color })}
                        label="Accent"
                        compact
                      />
                      <ColorPicker
                        value={data.style_config.backgroundDark || '#0f172a'}
                        onChange={(color) => updateData('style_config', { ...data.style_config, backgroundDark: color })}
                        label="Fond"
                        compact
                      />
                    </div>
                  </div>

                  {/* Aperçu des couleurs */}
                  <div className="p-4 rounded-xl bg-neutral-100 dark:bg-neutral-700/50 space-y-3">
                    <p className="text-xs font-bold text-neutral-600 dark:text-neutral-400 uppercase tracking-wider">
                      Aperçu des couleurs
                    </p>
                    <div className="flex gap-2">
                      <div className="flex-1 space-y-1">
                        <p className="text-[10px] text-neutral-500 dark:text-neutral-400 text-center">Clair</p>
                        <div className="flex rounded-lg overflow-hidden h-8">
                          <div className="flex-1" style={{ backgroundColor: data.style_config.primary || '#2563eb' }} />
                          <div className="flex-1" style={{ backgroundColor: data.style_config.secondary || '#6366f1' }} />
                          <div className="flex-1" style={{ backgroundColor: data.style_config.accent || '#06b6d4' }} />
                          <div className="flex-1 border-l border-neutral-300" style={{ backgroundColor: data.style_config.background || '#ffffff' }} />
                        </div>
                      </div>
                      <div className="flex-1 space-y-1">
                        <p className="text-[10px] text-neutral-500 dark:text-neutral-400 text-center">Sombre</p>
                        <div className="flex rounded-lg overflow-hidden h-8">
                          <div className="flex-1" style={{ backgroundColor: data.style_config.primaryDark || data.style_config.primary || '#3b82f6' }} />
                          <div className="flex-1" style={{ backgroundColor: data.style_config.secondaryDark || data.style_config.secondary || '#818cf8' }} />
                          <div className="flex-1" style={{ backgroundColor: data.style_config.accentDark || data.style_config.accent || '#22d3ee' }} />
                          <div className="flex-1 border-l border-neutral-600" style={{ backgroundColor: data.style_config.backgroundDark || '#0f172a' }} />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Séparateur */}
                  <div className="border-t border-neutral-200 dark:border-neutral-700"></div>

                  {/* Typographie */}
                  <div className="space-y-4">
                    <p className="text-xs font-bold text-neutral-600 dark:text-neutral-400 uppercase tracking-wider">
                      Typographie
                    </p>

                    <div className="grid grid-cols-2 gap-3">
                      <div className="space-y-2">
                        <label className="text-xs font-medium text-neutral-600 dark:text-neutral-400">
                          Titres
                        </label>
                        <select
                          value={data.style_config.fontHead}
                          onChange={(e) => updateData('style_config', { ...data.style_config, fontHead: e.target.value })}
                          className="w-full bg-neutral-50 dark:bg-neutral-700 text-neutral-900 dark:text-white text-sm rounded-lg p-2.5 border-2 border-neutral-200 dark:border-transparent focus:border-brand-500 outline-none transition"
                        >
                          <option value="Inter">Inter</option>
                          <option value="Playfair Display">Playfair Display</option>
                          <option value="Montserrat">Montserrat</option>
                          <option value="Poppins">Poppins</option>
                          <option value="DM Sans">DM Sans</option>
                          <option value="Space Grotesk">Space Grotesk</option>
                        </select>
                      </div>

                      <div className="space-y-2">
                        <label className="text-xs font-medium text-neutral-600 dark:text-neutral-400">
                          Texte
                        </label>
                        <select
                          value={data.style_config.fontBody}
                          onChange={(e) => updateData('style_config', { ...data.style_config, fontBody: e.target.value })}
                          className="w-full bg-neutral-50 dark:bg-neutral-700 text-neutral-900 dark:text-white text-sm rounded-lg p-2.5 border-2 border-neutral-200 dark:border-transparent focus:border-brand-500 outline-none transition"
                        >
                          <option value="Inter">Inter</option>
                          <option value="Manrope">Manrope</option>
                          <option value="Open Sans">Open Sans</option>
                          <option value="Roboto">Roboto</option>
                          <option value="DM Sans">DM Sans</option>
                          <option value="Nunito">Nunito</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  {/* Style des éléments */}
                  <div className="space-y-4">
                    <p className="text-xs font-bold text-neutral-600 dark:text-neutral-400 uppercase tracking-wider">
                      Style des éléments
                    </p>

                    <div className="space-y-3">
                      <label className="text-xs font-medium text-neutral-600 dark:text-neutral-400">
                        Coins arrondis
                      </label>
                      <div className="grid grid-cols-3 gap-2">
                        {[
                          { value: '0px', label: 'Carré', icon: '◻️' },
                          { value: '0.5rem', label: 'Léger', icon: '⬜' },
                          { value: '0.75rem', label: 'Moyen', icon: '🔲' },
                          { value: '1rem', label: 'Arrondi', icon: '⭕' },
                          { value: '1.5rem', label: 'Très arrondi', icon: '🟢' },
                          { value: '100px', label: 'Pillule', icon: '💊' },
                        ].map((option) => (
                          <button
                            key={option.value}
                            type="button"
                            onClick={() => updateData('style_config', { ...data.style_config, radius: option.value })}
                            className={`p-2.5 rounded-lg border-2 transition-all text-center ${
                              data.style_config.radius === option.value
                                ? 'border-brand-500 bg-brand-50 dark:bg-brand-900/20'
                                : 'border-neutral-200 dark:border-neutral-600 hover:border-brand-300'
                            }`}
                          >
                            <span className="text-lg">{option.icon}</span>
                            <p className="text-[10px] font-medium text-neutral-600 dark:text-neutral-400 mt-1">
                              {option.label}
                            </p>
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-3">
                      <label className="text-xs font-medium text-neutral-600 dark:text-neutral-400">
                        Style d'ombre
                      </label>
                      <div className="grid grid-cols-2 gap-2">
                        {[
                          { value: 'none', label: 'Aucune', desc: 'Design plat' },
                          { value: 'soft', label: 'Douce', desc: 'Subtile et moderne' },
                          { value: 'medium', label: 'Moyenne', desc: 'Standard' },
                          { value: 'hard', label: 'Forte', desc: 'Effet de relief' },
                          { value: 'glow', label: 'Lumineux', desc: 'Effet néon' },
                        ].map((option) => (
                          <button
                            key={option.value}
                            type="button"
                            onClick={() => updateData('style_config', { ...data.style_config, shadow: option.value })}
                            className={`p-3 rounded-lg border-2 transition-all text-left ${
                              data.style_config.shadow === option.value
                                ? 'border-brand-500 bg-brand-50 dark:bg-brand-900/20'
                                : 'border-neutral-200 dark:border-neutral-600 hover:border-brand-300'
                            }`}
                          >
                            <p className="text-sm font-semibold text-neutral-800 dark:text-white">
                              {option.label}
                            </p>
                            <p className="text-[10px] text-neutral-500 dark:text-neutral-400">
                              {option.desc}
                            </p>
                          </button>
                        ))}
                      </div>
                    </div>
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

          {/* Footer Actions - Touch-friendly */}
          <div className="border-t border-neutral-200 dark:border-white/5 p-4 lg:p-4 space-y-3 lg:space-y-2 flex-shrink-0">
            <button
              disabled={saving}
              onClick={async () => {
                const ok = await savePortfolio();
                if (ok) onBack();
              }}
              className="group relative w-full py-3.5 lg:py-2.5 rounded-xl bg-neutral-200 dark:bg-neutral-800 hover:bg-neutral-300 dark:hover:bg-white/10 text-neutral-700 dark:text-neutral-300 hover:text-neutral-900 dark:hover:text-white transition text-base lg:text-sm font-medium flex items-center justify-center gap-2 min-h-[48px] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"
              aria-label="Retour au Dashboard"
              title="Retour au Dashboard"
            >
              <HomeIcon size={18} />
              Retour au Dashboard
              {/* Tooltip pour mobile/tablette */}
              <span className="lg:hidden absolute top-full left-1/2 -translate-x-1/2 mt-2 px-2.5 py-1.5 bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 text-xs font-medium rounded-lg opacity-0 group-hover:opacity-100 transition-all duration-200 whitespace-nowrap pointer-events-none z-[10001] shadow-xl border border-neutral-700 dark:border-neutral-300">
                Retour au Dashboard
              </span>
            </button>
            <button
              onClick={() => {
                try {
                  downloadHTML(data);
                  showToast('success', 'Portfolio exporté en HTML avec succès !');
                } catch {
                  showToast('error', 'Erreur lors de l\'export HTML');
                }
              }}
              className="group relative w-full py-3.5 lg:py-2.5 rounded-xl bg-gradient-to-r from-accent-500 to-accent-600 hover:from-accent-600 hover:to-accent-700 text-white transition-all duration-200 shadow-medium hover:shadow-large text-base lg:text-sm font-medium flex items-center justify-center gap-2 min-h-[48px] active:scale-[0.98]"
              aria-label="Exporter le portfolio en HTML"
              title="Exporter le portfolio en HTML"
            >
              <Eye size={18} />
              Export HTML
              {/* Tooltip pour mobile/tablette */}
              <span className="lg:hidden absolute top-full left-1/2 -translate-x-1/2 mt-2 px-2.5 py-1.5 bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 text-xs font-medium rounded-lg opacity-0 group-hover:opacity-100 transition-all duration-200 whitespace-nowrap pointer-events-none z-[10001] shadow-xl border border-neutral-700 dark:border-neutral-300">
                Exporter le portfolio en HTML
              </span>
            </button>
          </div>
        </aside>

        {/* Zone de Preview - FULLY RESPONSIVE */}
        <main className={`
          ${showPreview ? 'flex' : 'hidden lg:flex'}
          flex-1 flex-col relative bg-neutral-100 dark:bg-neutral-900 overflow-hidden
        `}>
          {/* Top Bar - Touch-friendly */}
          <header className="h-16 lg:h-16 flex items-center justify-between px-4 lg:px-6 border-b border-neutral-200 dark:border-white/5 bg-white/80 dark:bg-neutral-900/80 backdrop-blur z-10 flex-shrink-0">
            <div className="flex items-center gap-3 lg:gap-4">
              {/* Retour sur mobile */}
              <button
                onClick={() => setShowPreview(false)}
                className="group relative lg:hidden p-2.5 rounded-xl text-neutral-600 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition min-w-[44px] min-h-[44px] flex items-center justify-center"
                aria-label="Retour à l'édition"
                title="Retour à l'édition"
              >
                <Eye size={20} className="rotate-180" />
                {/* Tooltip */}
                <span className="absolute top-full left-1/2 -translate-x-1/2 mt-2 px-2.5 py-1.5 bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 text-xs font-medium rounded-lg opacity-0 group-hover:opacity-100 transition-all duration-200 whitespace-nowrap pointer-events-none z-[10001] shadow-xl border border-neutral-700 dark:border-neutral-300">
                  Retour à l'édition
                </span>
              </button>

              {/* Switch Desktop/Mobile - Touch-optimized */}
              <div className="flex items-center gap-1.5 bg-neutral-200 dark:bg-neutral-800 rounded-full p-1 border border-neutral-300 dark:border-white/5">
              <button
                onClick={() => setViewport('desktop')}
                className={`group relative w-10 h-10 lg:w-9 lg:h-9 rounded-full flex items-center justify-center shadow-soft transition-all ${
                  viewport === 'desktop'
                    ? 'bg-brand-600 text-white dark:bg-white dark:text-neutral-900'
                    : 'text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white'
                }`}
                aria-label="Vue Desktop"
                title="Vue Desktop"
              >
                <Monitor size={18} />
                {/* Tooltip */}
                <span className="absolute top-full left-1/2 -translate-x-1/2 mt-2 px-2.5 py-1.5 bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 text-xs font-medium rounded-lg opacity-0 group-hover:opacity-100 transition-all duration-200 whitespace-nowrap pointer-events-none z-[10001] shadow-xl border border-neutral-700 dark:border-neutral-300">
                  Vue Desktop
                </span>
              </button>
              <button
                onClick={() => setViewport('mobile')}
                className={`group relative w-10 h-10 lg:w-9 lg:h-9 rounded-full flex items-center justify-center transition-all ${
                  viewport === 'mobile'
                    ? 'bg-brand-600 text-white dark:bg-white dark:text-neutral-900'
                    : 'text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white'
                }`}
                aria-label="Vue Mobile"
                title="Vue Mobile"
              >
                <Smartphone size={18} />
                {/* Tooltip */}
                <span className="absolute top-full left-1/2 -translate-x-1/2 mt-2 px-2.5 py-1.5 bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 text-xs font-medium rounded-lg opacity-0 group-hover:opacity-100 transition-all duration-200 whitespace-nowrap pointer-events-none z-[10001] shadow-xl border border-neutral-700 dark:border-neutral-300">
                  Vue Mobile
                </span>
              </button>
              </div>
            </div>

            <div className="flex items-center gap-2.5 sm:gap-3 lg:gap-3">
              {/* Indicateur sauvegarde retiré - redondant avec celui du panneau d'édition */}
            </div>
          </header>

          {/* Canvas Preview - Optimized scaling */}
          <div className="flex-1 flex items-center justify-center p-3 sm:p-4 lg:p-8 overflow-auto bg-gradient-to-br from-neutral-50 to-neutral-100 dark:from-neutral-900 dark:to-neutral-950">
            {viewport === 'mobile' ? (
              /* iPhone 8 Mockup - RESPONSIVE with proper proportions */
              <div
                className="relative flex-shrink-0 mx-auto"
                style={{
                  width: 'min(375px, calc(100vw - 1.5rem))',
                  aspectRatio: `${IPHONE_8_VIEWPORT.width} / ${IPHONE_8_VIEWPORT.height}`,
                  maxHeight: 'calc(100vh - 10rem)'
                }}
              >
                {/* Châssis iPhone 8 */}
                <div className="absolute inset-0 bg-gradient-to-br from-neutral-800 via-neutral-900 to-neutral-950 dark:from-neutral-900 dark:via-neutral-950 dark:to-black rounded-[2.75rem] shadow-[0_25px_80px_rgba(0,0,0,0.7),0_0_0_1px_rgba(255,255,255,0.1)] p-3">
                  {/* Reflet métallique */}
                  <div className="absolute inset-0 rounded-[2.75rem] bg-gradient-to-br from-white/15 via-transparent to-transparent pointer-events-none"></div>

                  {/* Notch supérieure */}
                  <div className="absolute top-2 left-1/2 -translate-x-1/2 w-28 h-5 bg-black dark:bg-black rounded-full z-30 flex items-center justify-center gap-1.5 pointer-events-none">
                    <div className="w-10 h-1 bg-neutral-800 rounded-full"></div>
                    <div className="w-1.5 h-1.5 bg-neutral-800 rounded-full"></div>
                  </div>

                  {/* Boutons latéraux */}
                  <div className="absolute -left-[1px] top-20 w-[1px] h-8 bg-neutral-700 dark:bg-neutral-800 rounded-l shadow-inner"></div>
                  <div className="absolute -left-[1px] top-32 w-[1px] h-12 bg-neutral-700 dark:bg-neutral-800 rounded-l shadow-inner"></div>
                  <div className="absolute -right-[1px] top-28 w-[1px] h-14 bg-neutral-700 dark:bg-neutral-800 rounded-r shadow-inner"></div>

                  {/* Écran */}
                  <div className="relative w-full h-full bg-white dark:bg-neutral-900 rounded-[2.5rem] overflow-hidden shadow-[inset_0_2px_8px_rgba(0,0,0,0.3)]">
                    {/* Preview scrollable */}
                    <div
                      ref={scrollContainerRef}
                      className="w-full h-full overflow-y-auto overflow-x-hidden bg-white dark:bg-neutral-900 custom-scrollbar-mobile"
                      style={{
                        WebkitOverflowScrolling: 'touch',
                      }}
                    >
                      <div className="w-full min-h-full">
                        <PortfolioPreview
                          portfolio={data}
                          forceDarkMode={isDark}
                          isMobilePreview={true}
                          containerWidth={IPHONE_8_VIEWPORT.width}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              /* Vue Desktop - Responsive */
              <div className="w-full h-full max-w-7xl bg-white dark:bg-neutral-800 rounded-xl shadow-large flex flex-col overflow-hidden ring-1 ring-neutral-200 dark:ring-neutral-700">
                {/* Barre Chrome */}
                <div className="h-10 bg-neutral-100 dark:bg-neutral-800 border-b border-neutral-200 dark:border-neutral-700 flex items-center px-4 gap-2 flex-shrink-0">
                  <div className="flex gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-500"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                    <div className="w-3 h-3 rounded-full bg-green-500"></div>
                  </div>
                </div>

                {/* Preview */}
                <div className="flex-1 overflow-y-auto bg-white dark:bg-neutral-900 custom-scrollbar">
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

      {/* Styles - Enhanced for mobile */}
      <style>{`
        .bg-grid-pattern {
          background-image: radial-gradient(#334155 1px, transparent 1px);
          background-size: 20px 20px;
        }

        /* Scrollbar personnalisée desktop */
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(156, 163, 175, 0.3);
          border-radius: 3px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(156, 163, 175, 0.5);
        }

        /* Cacher scrollbar iPhone - slim version for better UX */
        .custom-scrollbar-mobile::-webkit-scrollbar {
          width: 2px;
        }
        .custom-scrollbar-mobile::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar-mobile::-webkit-scrollbar-thumb {
          background: rgba(156, 163, 175, 0.2);
          border-radius: 1px;
        }

        /* Support for Firefox */
        .custom-scrollbar-mobile {
          scrollbar-width: thin;
          scrollbar-color: rgba(156, 163, 175, 0.2) transparent;
        }

        /* Touch optimization */
        @media (hover: none) and (pointer: coarse) {
          button, input, select, textarea {
            -webkit-tap-highlight-color: rgba(0, 0, 0, 0.1);
          }
        }

        /* Prevent zoom on input focus on mobile - ENHANCED */
        @media screen and (max-width: 768px) {
          input[type="text"],
          input[type="email"],
          input[type="tel"],
          input[type="color"],
          input[type="url"],
          select,
          textarea {
            font-size: 16px !important;
            -webkit-appearance: none;
            -moz-appearance: none;
            appearance: none;
          }
        }

        /* Enhanced touch targets for mobile */
        @media (hover: none) and (pointer: coarse) {
          button, a, input[type="button"], input[type="submit"] {
            min-height: 44px;
            min-width: 44px;
          }
        }

        /* Smooth scrolling on mobile */
        @media (hover: none) and (pointer: coarse) {
          * {
            -webkit-overflow-scrolling: touch;
          }
        }

        /* Better text rendering on mobile */
        @media screen and (max-width: 768px) {
          body {
            -webkit-font-smoothing: antialiased;
            -moz-osx-font-smoothing: grayscale;
            text-rendering: optimizeLegibility;
          }
        }
      `}</style>

    </>
  );
}
