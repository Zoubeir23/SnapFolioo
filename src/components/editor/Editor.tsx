import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { Portfolio, supabase } from '../../lib/supabase';
import { logger } from '../../lib/logger';
import {
  ArrowLeft,
  Home as HomeIcon,
  User,
  Zap,
  Image,
  Briefcase,
  MessageSquare,
  Newspaper,
  Palette,
  Rocket,
  Eye,
  Download,
  Search,
  History,
  Moon,
  Sun,
  CheckCircle,
} from 'lucide-react';
import { useDarkMode } from '../../hooks/useDarkMode';
import { PortfolioPreview } from '../portfolio/PortfolioPreview';
import { downloadHTML } from '../../utils/htmlExporter';
import { ImageUploader } from '../features/ImageUploader';
import { SEOPanel } from './SEOPanel';
import { VersionHistory } from '../features/VersionHistory';
import { useDebouncedCallback } from '../../hooks/useDebouncedCallback';
import { useUnsavedChanges } from '../../hooks/useUnsavedChanges';
import { ErrorNotification } from '../common/ErrorNotification';
import { Logo } from '../common/Logo';
import { SEO } from '../common/SEO';

interface EditorProps {
  portfolio: Portfolio;
  onBack: () => void;
  onUpdate: (portfolio: Portfolio) => void;
}

type Section = 'hero' | 'profile' | 'services' | 'projects' | 'experience' | 'testimonials' | 'blog' | 'style' | 'seo' | 'history';

export function Editor({ portfolio, onBack, onUpdate }: EditorProps) {
  const [activeSection, setActiveSection] = useState<Section>('hero');
  const [data, setData] = useState(portfolio);
  const [saving, setSaving] = useState(false);
  const [lastSaved, setLastSaved] = useState<Date | null>(null);
  const [showImageUploader, setShowImageUploader] = useState(false);
  const [currentImageField, setCurrentImageField] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const { isDark, toggle: toggleDarkMode } = useDarkMode();
  const [portfolioDarkMode, setPortfolioDarkMode] = useState(false);
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);

  // Fonction de sauvegarde optimisée avec useCallback
  const savePortfolio = useCallback(async () => {
    try {
      setSaving(true);
      setError(null);

      const { data: updated, error } = await supabase
        .from('portfolios')
        .update({
          title: data.title,
          hero_data: data.hero_data,
          profile_data: data.profile_data,
          services: data.services,
          skills: data.skills,
          projects: data.projects,
          experience: data.experience,
          testimonials: data.testimonials,
          blog_posts: data.blog_posts,
          style_config: data.style_config,
          is_published: data.is_published,
          updated_at: new Date().toISOString(),
        })
        .eq('id', data.id)
        .select()
        .single();

      if (error) throw error;
      if (updated) {
        onUpdate(updated);
        setLastSaved(new Date());
        setHasUnsavedChanges(false); // Marquer comme sauvegardé
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Une erreur est survenue lors de la sauvegarde';
      setError(errorMessage);

      logger.error('Error saving', err);
    } finally {
      setSaving(false);
    }
  }, [data, onUpdate]);

  // Debounce de la sauvegarde automatique (5 secondes pour réduire les requêtes)
  const debouncedSave = useDebouncedCallback(savePortfolio, 5000);

  // Déclencher la sauvegarde automatique quand data change
  useEffect(() => {
    setHasUnsavedChanges(true); // Marquer comme modifié dès qu'il y a un changement
    debouncedSave();
  }, [data, debouncedSave]);

  // Hook pour avertir des changements non sauvegardés
  const { confirmNavigation } = useUnsavedChanges(
    hasUnsavedChanges,
    '⚠️ Vous avez des modifications non sauvegardées.\nVoulez-vous vraiment quitter sans sauvegarder ?'
  );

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

  // Fonction updateData optimisée avec useCallback
  const updateData = useCallback(<K extends keyof Portfolio>(key: K, value: Portfolio[K]) => {
    setData((prevData) => ({ ...prevData, [key]: value }));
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

  // Mémoriser la liste des sections pour éviter les re-créations
  const sections = useMemo(() => [
    { id: 'hero', icon: HomeIcon, label: 'Accueil & Hero' },
    { id: 'profile', icon: User, label: 'Profil & Bio' },
    { id: 'services', icon: Zap, label: 'Services & Skills' },
    { id: 'projects', icon: Image, label: 'Portfolio' },
    { id: 'experience', icon: Briefcase, label: 'CV & Parcours' },
    { id: 'testimonials', icon: MessageSquare, label: 'Témoignages' },
    { id: 'blog', icon: Newspaper, label: 'Blog / News' },
    { id: 'style', icon: Palette, label: 'Apparence' },
    { id: 'seo', icon: Search, label: 'SEO' },
  ] as const, []);

  return (
    <>
      <SEO
        title={`Éditeur Portfolio - ${data.title || 'Créer un portfolio'}`}
        description="Créez et personnalisez votre portfolio professionnel, publiez-le et partagez le lien public." 
        url="https://snapfolioo.com/portfolio/create"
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
            (currentImageField.includes('hero_data') ? data.hero_data.bgImage : data.profile_data.avatar)
            : undefined
          }
        />
      )}
      <div className="h-screen flex overflow-hidden bg-neutral-50 dark:bg-neutral-900">
      <aside className="w-20 lg:w-64 bg-white dark:bg-neutral-800 border-r border-neutral-200 dark:border-neutral-700 flex flex-col shrink-0">
        <div className="h-16 flex items-center justify-between lg:px-6 px-2 border-b border-neutral-100 dark:border-neutral-700">
          <Logo size="sm" showText={false} className="lg:hidden" />
          <Logo size="sm" showText={true} className="hidden lg:flex" />
          <div className="flex items-center gap-2">
            <button
              onClick={toggleDarkMode}
              className="p-2 hover:bg-neutral-100 dark:hover:bg-neutral-700 rounded-xl transition-colors"
              aria-label={isDark ? 'Mode clair' : 'Mode sombre'}
              title={isDark ? 'Passer en mode clair' : 'Passer en mode sombre'}
            >
              {isDark ? (
                <Sun className="w-5 h-5 text-neutral-400" />
              ) : (
                <Moon className="w-5 h-5 text-neutral-600" />
              )}
            </button>
            <button
              onClick={() => {
                if (confirmNavigation()) {
                  onBack();
                }
              }}
              className="lg:hidden p-2 hover:bg-neutral-100 dark:hover:bg-neutral-700 rounded-xl transition-colors"
              aria-label="Retour au tableau de bord"
              title="Retour à l'accueil"
            >
              <HomeIcon className="w-5 h-5 text-neutral-600 dark:text-neutral-400" />
            </button>
          </div>
        </div>

        <nav className="flex-1 overflow-y-auto py-6 space-y-1">
          <p className="hidden lg:block px-6 text-xs font-bold text-neutral-400 dark:text-neutral-500 uppercase mb-2">
            Contenu
          </p>
          {sections.slice(0, 7).map((section) => {
            const Icon = section.icon;
            return (
              <button
                key={section.id}
                onClick={() => setActiveSection(section.id as Section)}
                className={`w-full h-12 px-4 lg:px-6 flex items-center gap-3 transition ${
                  activeSection === section.id
                    ? 'bg-neutral-100 dark:bg-neutral-700 text-neutral-900 dark:text-white border-r-4 border-brand-600 dark:border-brand-400'
                    : 'text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white hover:bg-neutral-50 dark:hover:bg-neutral-700'
                }`}
                title={section.label}
              >
                <Icon className="w-5 h-5" />
                <span className="hidden lg:inline text-sm font-medium">{section.label}</span>
              </button>
            );
          })}

          <div className="my-4 border-t border-neutral-100 dark:border-neutral-700"></div>

          <p className="hidden lg:block px-6 text-xs font-bold text-neutral-400 dark:text-neutral-500 uppercase mb-2">Paramètres</p>
          <button
            onClick={() => setActiveSection('style')}
            className={`w-full h-12 px-4 lg:px-6 flex items-center gap-3 transition ${
              activeSection === 'style'
                ? 'bg-slate-100 dark:bg-slate-700 text-slate-900 dark:text-white border-r-4 border-blue-600 dark:border-blue-400'
                : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-700'
            }`}
            title="Apparence"
          >
            <Palette className="w-5 h-5" />
            <span className="hidden lg:inline text-sm font-medium">Apparence</span>
          </button>
          <button
            onClick={() => setActiveSection('seo')}
            className={`w-full h-12 px-4 lg:px-6 flex items-center gap-3 transition ${
              activeSection === 'seo'
                ? 'bg-slate-100 dark:bg-slate-700 text-slate-900 dark:text-white border-r-4 border-blue-600 dark:border-blue-400'
                : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-700'
            }`}
            title="SEO"
          >
            <Search className="w-5 h-5" />
            <span className="hidden lg:inline text-sm font-medium">SEO</span>
          </button>
          <button
            onClick={() => setActiveSection('history')}
            className={`w-full h-12 px-4 lg:px-6 flex items-center gap-3 transition ${
              activeSection === 'history'
                ? 'bg-slate-100 dark:bg-slate-700 text-slate-900 dark:text-white border-r-4 border-blue-600 dark:border-blue-400'
                : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-700'
            }`}
            title="Historique"
          >
            <History className="w-5 h-5" />
            <span className="hidden lg:inline text-sm font-medium">Historique</span>
          </button>
        </nav>

        <div className="p-4 border-t border-slate-200 dark:border-slate-700 space-y-2">
          <button
            onClick={() => {
              if (confirmNavigation()) {
                onBack();
              }
            }}
            className="w-full py-3 px-4 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200 rounded-lg font-semibold hover:bg-slate-200 dark:hover:bg-slate-600 transition flex items-center justify-center gap-2"
            aria-label="Retour au tableau de bord"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span className="hidden lg:inline">Retour</span>
          </button>
          <button
            onClick={() => downloadHTML(data)}
            className="w-full py-3 px-4 bg-purple-600 dark:bg-purple-700 text-white rounded-lg font-semibold hover:bg-purple-700 dark:hover:bg-purple-600 transition flex items-center justify-center gap-2"
            aria-label="Exporter en HTML statique"
            title="Exporter en HTML statique"
          >
            <Download className="w-4 h-4" aria-hidden="true" />
            <span className="hidden lg:inline">Export HTML</span>
          </button>
          <button
            onClick={() => updateData('is_published', !data.is_published)}
            className={`w-full py-3 px-4 rounded-lg font-semibold transition flex items-center justify-center gap-2 ${
              data.is_published
                ? 'bg-green-600 dark:bg-green-700 text-white hover:bg-green-700 dark:hover:bg-green-600'
                : 'bg-blue-600 dark:bg-blue-700 text-white hover:bg-blue-700 dark:hover:bg-blue-600'
            }`}
            aria-label={data.is_published ? 'Portfolio publié - cliquer pour dépublier' : 'Publier le portfolio'}
          >
            <Rocket className="w-4 h-4" aria-hidden="true" />
            <span className="hidden lg:inline">{data.is_published ? 'Publié' : 'Publier'}</span>
          </button>
        </div>
      </aside>

      <section className="w-full lg:w-[400px] bg-white dark:bg-slate-800 border-r border-slate-200 dark:border-slate-700 flex flex-col overflow-y-auto">
        <div className="px-6 py-5 border-b border-slate-100 dark:border-slate-700 sticky top-0 bg-white dark:bg-slate-800 z-10">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            {sections.find((s) => s.id === activeSection)?.label}
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">Personnalisez cette section</p>
          <div className="flex items-center gap-2 mt-2">
            {saving ? (
              <div className="flex items-center gap-2 text-xs text-blue-600 dark:text-blue-400">
                <div className="w-3 h-3 border-2 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
                <span>Sauvegarde en cours...</span>
              </div>
            ) : lastSaved ? (
              <div className="flex items-center gap-2 text-xs text-green-600 dark:text-green-400">
                <CheckCircle className="w-3 h-3" />
                <span>Sauvegardé à {lastSaved.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}</span>
              </div>
            ) : null}
          </div>
        </div>

        <div className="p-6 space-y-6">
          {activeSection === 'hero' && (
            <>
              <div>
                <label className="text-xs font-bold uppercase text-slate-400 mb-2 block">
                  Titre Principal
                </label>
                <textarea
                  value={data.hero_data.title}
                  onChange={(e) =>
                    updateData('hero_data', { ...data.hero_data, title: e.target.value })
                  }
                  rows={2}
                  className="w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg p-3 text-sm text-slate-900 dark:text-slate-200 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none resize-none"
                  placeholder="Votre titre principal..."
                />
              </div>

              <div>
                <label className="text-xs font-bold uppercase text-slate-400 mb-2 block">
                  Sous-titre
                </label>
                <textarea
                  value={data.hero_data.subtitle}
                  onChange={(e) =>
                    updateData('hero_data', { ...data.hero_data, subtitle: e.target.value })
                  }
                  rows={3}
                  className="w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg p-3 text-sm text-slate-900 dark:text-slate-200 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none resize-none"
                  placeholder="Votre sous-titre..."
                />
              </div>

              <div>
                <label className="text-xs font-bold uppercase text-slate-400 mb-2 block">
                  Image de fond
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={data.hero_data.bgImage}
                    onChange={(e) =>
                      updateData('hero_data', { ...data.hero_data, bgImage: e.target.value })
                    }
                    placeholder="URL de l'image"
                    className="flex-1 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg p-3 text-sm text-slate-900 dark:text-slate-200 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none"
                  />
                  <button
                    onClick={() => openImageUploader('hero_data.bgImage')}
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition flex items-center gap-2 whitespace-nowrap"
                  >
                    <Image className="w-4 h-4" />
                    <span className="hidden sm:inline">Upload</span>
                  </button>
                </div>
                {data.hero_data.bgImage && (
                  <img src={data.hero_data.bgImage} alt="Aperçu" className="mt-2 rounded-lg w-full h-32 object-cover" />
                )}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold uppercase text-slate-400 mb-2 block">
                    Bouton Principal
                  </label>
                  <input
                    type="text"
                    value={data.hero_data.ctaPrimary}
                    onChange={(e) =>
                      updateData('hero_data', { ...data.hero_data, ctaPrimary: e.target.value })
                    }
                    placeholder="Texte du bouton..."
                    className="w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg p-3 text-sm text-slate-900 dark:text-slate-200 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold uppercase text-slate-400 mb-2 block">
                    Bouton Secondaire
                  </label>
                  <input
                    type="text"
                    value={data.hero_data.ctaSecondary}
                    onChange={(e) =>
                      updateData('hero_data', { ...data.hero_data, ctaSecondary: e.target.value })
                    }
                    placeholder="Texte du bouton..."
                    className="w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg p-3 text-sm text-slate-900 dark:text-slate-200 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none"
                  />
                </div>
              </div>
            </>
          )}

          {activeSection === 'profile' && (
            <>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold uppercase text-slate-400 mb-2 block">Nom</label>
                  <input
                    type="text"
                    value={data.profile_data.name}
                    onChange={(e) =>
                      updateData('profile_data', { ...data.profile_data, name: e.target.value })
                    }
                    placeholder="Votre nom..."
                    className="w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg p-3 text-sm text-slate-900 dark:text-slate-200 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold uppercase text-slate-400 mb-2 block">Rôle</label>
                  <input
                    type="text"
                    value={data.profile_data.role}
                    onChange={(e) =>
                      updateData('profile_data', { ...data.profile_data, role: e.target.value })
                    }
                    placeholder="Votre métier..."
                    className="w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg p-3 text-sm text-slate-900 dark:text-slate-200 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold uppercase text-slate-400 mb-2 block">Bio</label>
                <textarea
                  value={data.profile_data.bio}
                  onChange={(e) =>
                    updateData('profile_data', { ...data.profile_data, bio: e.target.value })
                  }
                  rows={4}
                  placeholder="Présentez-vous en quelques lignes..."
                  className="w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg p-3 text-sm text-slate-900 dark:text-slate-200 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none resize-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold uppercase text-slate-400 mb-2 block">Email</label>
                  <input
                    type="email"
                    value={data.profile_data.email}
                    onChange={(e) =>
                      updateData('profile_data', { ...data.profile_data, email: e.target.value })
                    }
                    placeholder="email@exemple.com"
                    className="w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg p-3 text-sm text-slate-900 dark:text-slate-200 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold uppercase text-slate-400 mb-2 block">
                    Téléphone
                  </label>
                  <input
                    type="text"
                    value={data.profile_data.phone}
                    onChange={(e) =>
                      updateData('profile_data', { ...data.profile_data, phone: e.target.value })
                    }
                    placeholder="+33 6 12 34 56 78"
                    className="w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg p-3 text-sm text-slate-900 dark:text-slate-200 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold uppercase text-slate-400 mb-2 block">
                  Avatar
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={data.profile_data.avatar}
                    onChange={(e) =>
                      updateData('profile_data', { ...data.profile_data, avatar: e.target.value })
                    }
                    placeholder="URL de l'avatar"
                    className="flex-1 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg p-3 text-sm text-slate-900 dark:text-slate-200 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none"
                  />
                  <button
                    onClick={() => openImageUploader('profile_data.avatar')}
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition flex items-center gap-2 whitespace-nowrap"
                  >
                    <Image className="w-4 h-4" />
                    <span className="hidden sm:inline">Upload</span>
                  </button>
                </div>
                {data.profile_data.avatar && (
                  <img src={data.profile_data.avatar} alt="Avatar" className="mt-2 rounded-full w-20 h-20 object-cover mx-auto" />
                )}
              </div>
            </>
          )}

          {activeSection === 'services' && (
            <>
              <div>
                <label className="text-xs font-bold uppercase text-slate-400 mb-2 block">
                  Compétences (séparées par virgule)
                </label>
                <input
                  type="text"
                  value={data.skills.join(', ')}
                  onChange={(e) =>
                    updateData(
                      'skills',
                      e.target.value.split(',').map((s) => s.trim())
                    )
                  }
                  placeholder="React, TypeScript, Node.js, Design..."
                  className="w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg p-3 text-sm text-slate-900 dark:text-slate-200 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none"
                />
              </div>

              <div className="border-t border-slate-100 pt-4">
                <div className="flex justify-between items-center mb-3">
                  <label className="text-xs font-bold uppercase text-slate-400">Services</label>
                  <button
                    onClick={() =>
                      updateData('services', [
                        ...data.services,
                        { title: 'Nouveau Service', desc: 'Description', icon: 'ph-star' },
                      ])
                    }
                    className="text-xs font-semibold text-blue-600 hover:underline"
                  >
                    + Ajouter
                  </button>
                </div>
                <div className="space-y-3">
                  {data.services.map((service, i) => (
                    <div key={i} className="border border-slate-200 rounded-lg p-3 bg-slate-50 relative">
                      <input
                        type="text"
                        value={service.title}
                        onChange={(e) => {
                          const newServices = [...data.services];
                          newServices[i].title = e.target.value;
                          updateData('services', newServices);
                        }}
                        placeholder="Titre du service"
                        className="font-bold bg-white dark:bg-slate-800 w-full outline-none text-sm mb-2 border border-slate-200 dark:border-slate-700 rounded p-2 text-slate-900 dark:text-slate-200 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:ring-2 focus:ring-blue-500"
                      />
                      <textarea
                        value={service.desc}
                        onChange={(e) => {
                          const newServices = [...data.services];
                          newServices[i].desc = e.target.value;
                          updateData('services', newServices);
                        }}
                        rows={2}
                        placeholder="Description du service"
                        className="text-xs bg-white dark:bg-slate-800 w-full outline-none resize-none border border-slate-200 dark:border-slate-700 rounded p-2 text-slate-700 dark:text-slate-200 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:ring-2 focus:ring-blue-500"
                      />
                      <button
                        onClick={() =>
                          updateData(
                            'services',
                            data.services.filter((_, idx) => idx !== i)
                          )
                        }
                        className="absolute top-2 right-2 text-slate-400 hover:text-red-600"
                      >
                        ×
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}

          {activeSection === 'projects' && (
            <div>
              <div className="flex justify-between items-center mb-3">
                <label className="text-xs font-bold uppercase text-slate-400">Projets</label>
                <button
                  onClick={() =>
                    updateData('projects', [
                      ...data.projects,
                      {
                        title: 'Nouveau Projet',
                        category: 'Web',
                        img: 'https://images.unsplash.com/photo-1555421689-3f034debb7a6?q=80&w=600',
                      },
                    ])
                  }
                  className="text-xs font-semibold text-blue-600 hover:underline"
                >
                  + Ajouter
                </button>
              </div>
              <div className="space-y-3">
                {data.projects.map((project, i) => (
                  <div key={i} className="border border-slate-200 rounded-lg p-3 bg-slate-50 relative">
                    <input
                      type="text"
                      value={project.title}
                      onChange={(e) => {
                        const newProjects = [...data.projects];
                        newProjects[i].title = e.target.value;
                        updateData('projects', newProjects);
                      }}
                      className="font-bold bg-white dark:bg-slate-800 w-full outline-none text-sm mb-2 border border-slate-200 dark:border-slate-700 rounded p-2 text-slate-900 dark:text-slate-200 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:ring-2 focus:ring-blue-500"
                      placeholder="Titre du projet"
                    />
                    <input
                      type="text"
                      value={project.category}
                      onChange={(e) => {
                        const newProjects = [...data.projects];
                        newProjects[i].category = e.target.value;
                        updateData('projects', newProjects);
                      }}
                      className="text-xs bg-white dark:bg-slate-800 w-full outline-none mb-2 border border-slate-200 dark:border-slate-700 rounded p-2 text-slate-700 dark:text-slate-200 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:ring-2 focus:ring-blue-500"
                      placeholder="Catégorie"
                    />
                    <input
                      type="text"
                      value={project.img}
                      onChange={(e) => {
                        const newProjects = [...data.projects];
                        newProjects[i].img = e.target.value;
                        updateData('projects', newProjects);
                      }}
                      className="text-xs bg-white dark:bg-slate-800 w-full outline-none border border-slate-200 dark:border-slate-700 rounded p-2 text-slate-700 dark:text-slate-200 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:ring-2 focus:ring-blue-500"
                      placeholder="URL de l'image"
                    />
                    <button
                      onClick={() =>
                        updateData(
                          'projects',
                          data.projects.filter((_, idx) => idx !== i)
                        )
                      }
                      className="absolute top-2 right-2 text-slate-400 hover:text-red-600"
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeSection === 'style' && (
            <>
              <div>
                <label className="text-xs font-bold uppercase text-slate-400 mb-3 block">
                  Couleur Principale
                </label>
                <div className="flex gap-3 flex-wrap mb-4">
                  {[
                    { color: '#2563eb', name: 'Bleu' },
                    { color: '#dc2626', name: 'Rouge' },
                    { color: '#16a34a', name: 'Vert' },
                    { color: '#0f172a', name: 'Noir' },
                    { color: '#d946ef', name: 'Rose' },
                    { color: '#ea580c', name: 'Orange' },
                  ].map((c) => (
                    <button
                      key={c.color}
                      onClick={() =>
                        updateData('style_config', { ...data.style_config, primary: c.color })
                      }
                      className={`w-12 h-12 rounded-full transition ${
                        data.style_config.primary === c.color
                          ? 'ring-4 ring-offset-2 ring-blue-500'
                          : 'hover:ring-2 hover:ring-offset-2 hover:ring-slate-300'
                      }`}
                      style={{ backgroundColor: c.color }}
                      title={c.name}
                    />
                  ))}
                </div>

                <label className="text-xs font-bold uppercase text-slate-400 mb-2 block">
                  Couleur Personnalisée
                </label>
                <div className="flex gap-2 items-center">
                  <div
                    className="w-10 h-10 rounded-lg border-2 border-slate-300 dark:border-slate-600 flex-shrink-0"
                    style={{ backgroundColor: data.style_config.primary }}
                  ></div>
                  <input
                    type="text"
                    value={data.style_config.primary}
                    onChange={(e) => {
                      const value = e.target.value;
                      if (/^#[0-9A-Fa-f]{0,6}$/.test(value)) {
                        updateData('style_config', { ...data.style_config, primary: value });
                      }
                    }}
                    maxLength={7}
                    placeholder="#2563eb"
                    className="flex-1 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg p-3 text-sm text-slate-900 dark:text-slate-200 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold uppercase text-slate-400 mb-2 block">
                  Police des Titres
                </label>
                <select
                  value={data.style_config.fontHead}
                  onChange={(e) =>
                    updateData('style_config', { ...data.style_config, fontHead: e.target.value })
                  }
                  className="w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg p-3 text-sm text-slate-900 dark:text-slate-200 focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none"
                >
                  <option value="Playfair Display">Serif (Playfair)</option>
                  <option value="Manrope">Sans-Serif (Manrope)</option>
                </select>
              </div>
            </>
          )}

          {activeSection === 'blog' && (
            <div>
              <div className="flex justify-between items-center mb-4">
                <label className="text-xs font-bold uppercase text-slate-400">Articles de blog</label>
                <button
                  onClick={() =>
                    updateData('blog_posts', [
                      ...data.blog_posts,
                      {
                        title: 'Nouvel Article',
                        date: new Date().toLocaleDateString('fr-FR'),
                        excerpt: 'Description de l\'article...',
                      },
                    ])
                  }
                  className="text-xs font-semibold text-blue-600 hover:underline"
                >
                  + Ajouter
                </button>
              </div>
              <div className="space-y-4">
                {data.blog_posts.map((post, i) => (
                  <div key={i} className="border border-slate-200 rounded-lg p-4 bg-slate-50 relative">
                    <button
                      onClick={() =>
                        updateData(
                          'blog_posts',
                          data.blog_posts.filter((_, idx) => idx !== i)
                        )
                      }
                      className="absolute top-2 right-2 text-slate-400 hover:text-red-600 text-xl"
                    >
                      ×
                    </button>
                    <div className="space-y-3">
                      <div>
                        <label className="text-xs font-bold text-slate-500 mb-1 block">Titre</label>
                        <input
                          type="text"
                          value={post.title}
                          onChange={(e) => {
                            const newPosts = [...data.blog_posts];
                            newPosts[i].title = e.target.value;
                            updateData('blog_posts', newPosts);
                          }}
                          className="w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded p-2 text-sm outline-none focus:ring-2 focus:ring-blue-600 text-slate-900 dark:text-slate-200 placeholder:text-slate-400 dark:placeholder:text-slate-500"
                          placeholder="Titre de l'article"
                        />
                      </div>
                      <div>
                        <label className="text-xs font-bold text-slate-500 mb-1 block">Date</label>
                        <input
                          type="text"
                          value={post.date}
                          onChange={(e) => {
                            const newPosts = [...data.blog_posts];
                            newPosts[i].date = e.target.value;
                            updateData('blog_posts', newPosts);
                          }}
                          className="w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded p-2 text-sm outline-none focus:ring-2 focus:ring-blue-600 text-slate-900 dark:text-slate-200 placeholder:text-slate-400 dark:placeholder:text-slate-500"
                          placeholder="15 Nov 2024"
                        />
                      </div>
                      <div>
                        <label className="text-xs font-bold text-slate-500 mb-1 block">Extrait</label>
                        <textarea
                          value={post.excerpt}
                          onChange={(e) => {
                            const newPosts = [...data.blog_posts];
                            newPosts[i].excerpt = e.target.value;
                            updateData('blog_posts', newPosts);
                          }}
                          rows={3}
                          className="w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded p-2 text-sm outline-none focus:ring-2 focus:ring-blue-600 resize-none text-slate-900 dark:text-slate-200 placeholder:text-slate-400 dark:placeholder:text-slate-500"
                          placeholder="Résumé de l'article..."
                        />
                      </div>
                    </div>
                  </div>
                ))}
                {data.blog_posts.length === 0 && (
                  <div className="text-center py-8 text-slate-400 italic">
                    Aucun article. Cliquez sur "+ Ajouter" pour créer votre premier article.
                  </div>
                )}
              </div>
            </div>
          )}

          {(activeSection === 'experience' || activeSection === 'testimonials') && (
            <div>
              {activeSection === 'experience' && (
                <>
                  <div className="flex justify-between items-center mb-4">
                    <label className="text-xs font-bold uppercase text-slate-400">Expériences</label>
                    <button
                      onClick={() =>
                        updateData('experience', [
                          ...data.experience,
                          {
                            role: 'Poste',
                            company: 'Entreprise',
                            date: '2024 - Présent',
                            desc: 'Description de votre rôle',
                          },
                        ])
                      }
                      className="text-xs font-semibold text-blue-600 hover:underline"
                    >
                      + Ajouter
                    </button>
                  </div>
                  <div className="space-y-3">
                    {data.experience.map((exp, i) => (
                      <div key={i} className="border border-slate-200 rounded-lg p-4 bg-slate-50 relative">
                        <button
                          onClick={() =>
                            updateData(
                              'experience',
                              data.experience.filter((_, idx) => idx !== i)
                            )
                          }
                          className="absolute top-2 right-2 text-slate-400 hover:text-red-600 text-xl"
                        >
                          ×
                        </button>
                        <div className="space-y-2">
                          <input
                            type="text"
                            value={exp.role}
                            onChange={(e) => {
                              const newExp = [...data.experience];
                              newExp[i].role = e.target.value;
                              updateData('experience', newExp);
                            }}
                            className="w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded p-2 text-sm font-bold outline-none text-slate-900 dark:text-slate-200 placeholder:text-slate-400 dark:placeholder:text-slate-500"
                            placeholder="Poste"
                          />
                          <input
                            type="text"
                            value={exp.company}
                            onChange={(e) => {
                              const newExp = [...data.experience];
                              newExp[i].company = e.target.value;
                              updateData('experience', newExp);
                            }}
                            className="w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded p-2 text-sm outline-none text-slate-900 dark:text-slate-200 placeholder:text-slate-400 dark:placeholder:text-slate-500"
                            placeholder="Entreprise"
                          />
                          <input
                            type="text"
                            value={exp.date}
                            onChange={(e) => {
                              const newExp = [...data.experience];
                              newExp[i].date = e.target.value;
                              updateData('experience', newExp);
                            }}
                            className="w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded p-2 text-xs outline-none text-slate-900 dark:text-slate-200 placeholder:text-slate-400 dark:placeholder:text-slate-500"
                            placeholder="2024 - Présent"
                          />
                          <textarea
                            value={exp.desc}
                            onChange={(e) => {
                              const newExp = [...data.experience];
                              newExp[i].desc = e.target.value;
                              updateData('experience', newExp);
                            }}
                            rows={2}
                            className="w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded p-2 text-xs outline-none resize-none text-slate-900 dark:text-slate-200 placeholder:text-slate-400 dark:placeholder:text-slate-500"
                            placeholder="Description"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </>
              )}

              {activeSection === 'testimonials' && (
                <>
                  <div className="flex justify-between items-center mb-4">
                    <label className="text-xs font-bold uppercase text-slate-400">Témoignages</label>
                    <button
                      onClick={() =>
                        updateData('testimonials', [
                          ...data.testimonials,
                          {
                            name: 'Nom Client',
                            role: 'Poste, Entreprise',
                            text: 'Témoignage du client...',
                            avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=400',
                          },
                        ])
                      }
                      className="text-xs font-semibold text-blue-600 hover:underline"
                    >
                      + Ajouter
                    </button>
                  </div>
                  <div className="space-y-3">
                    {data.testimonials.map((test, i) => (
                      <div key={i} className="border border-slate-200 rounded-lg p-4 bg-slate-50 relative">
                        <button
                          onClick={() =>
                            updateData(
                              'testimonials',
                              data.testimonials.filter((_, idx) => idx !== i)
                            )
                          }
                          className="absolute top-2 right-2 text-slate-400 hover:text-red-600 text-xl"
                        >
                          ×
                        </button>
                        <div className="space-y-2">
                          <input
                            type="text"
                            value={test.name}
                            onChange={(e) => {
                              const newTest = [...data.testimonials];
                              newTest[i].name = e.target.value;
                              updateData('testimonials', newTest);
                            }}
                            className="w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded p-2 text-sm font-bold outline-none text-slate-900 dark:text-slate-200 placeholder:text-slate-400 dark:placeholder:text-slate-500"
                            placeholder="Nom"
                          />
                          <input
                            type="text"
                            value={test.role}
                            onChange={(e) => {
                              const newTest = [...data.testimonials];
                              newTest[i].role = e.target.value;
                              updateData('testimonials', newTest);
                            }}
                            className="w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded p-2 text-xs outline-none text-slate-900 dark:text-slate-200 placeholder:text-slate-400 dark:placeholder:text-slate-500"
                            placeholder="Poste, Entreprise"
                          />
                          <textarea
                            value={test.text}
                            onChange={(e) => {
                              const newTest = [...data.testimonials];
                              newTest[i].text = e.target.value;
                              updateData('testimonials', newTest);
                            }}
                            rows={3}
                            className="w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded p-2 text-xs outline-none resize-none text-slate-900 dark:text-slate-200 placeholder:text-slate-400 dark:placeholder:text-slate-500"
                            placeholder="Témoignage..."
                          />
                          <input
                            type="text"
                            value={test.avatar}
                            onChange={(e) => {
                              const newTest = [...data.testimonials];
                              newTest[i].avatar = e.target.value;
                              updateData('testimonials', newTest);
                            }}
                            className="w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded p-2 text-xs outline-none text-slate-900 dark:text-slate-200 placeholder:text-slate-400 dark:placeholder:text-slate-500"
                            placeholder="URL de l'avatar"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </>
              )}
            </div>
          )}

          {activeSection === 'seo' && (
            <SEOPanel portfolio={data} />
          )}

          {activeSection === 'history' && (
            <VersionHistory
              portfolioId={data.id}
              onRestore={(versionData) => {
                setData(versionData);
              }}
            />
          )}
        </div>
      </section>

      <main className="flex-1 bg-slate-100 dark:bg-slate-900 flex flex-col overflow-hidden">
        <div className="h-14 bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 flex justify-between items-center px-4">
          <div className="flex items-center gap-2">
            <Eye className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">Aperçu en direct</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="hidden sm:inline text-xs text-slate-400">Modification en temps réel</span>
            <button
              onClick={() => setPortfolioDarkMode(!portfolioDarkMode)}
              className="p-2 hover:bg-neutral-100 dark:hover:bg-neutral-700 rounded-xl transition-colors"
              aria-label={portfolioDarkMode ? 'Mode clair du portfolio' : 'Mode sombre du portfolio'}
              title={portfolioDarkMode ? 'Passer en mode clair' : 'Passer en mode sombre'}
            >
              {portfolioDarkMode ? (
                <Sun className="w-5 h-5 text-slate-400" />
              ) : (
                <Moon className="w-5 h-5 text-slate-600 dark:text-slate-400" />
              )}
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto bg-white dark:bg-slate-900">
          <PortfolioPreview portfolio={data} forceDarkMode={portfolioDarkMode} />
        </div>
      </main>
    </div>
    </>
  );
}
