import { useState, useEffect, useCallback, useMemo } from 'react';
import { Portfolio, supabase } from '../lib/supabase';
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
import { PortfolioPreview } from './PortfolioPreview';
import { downloadHTML } from '../utils/htmlExporter';
import { ImageUploader } from './ImageUploader';
import { SEOPanel } from './SEOPanel';
import { VersionHistory } from './VersionHistory';
import { useDebouncedCallback } from '../hooks/useDebouncedCallback';
import { ErrorNotification } from './ErrorNotification';
import { Logo } from './Logo';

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

  const savePortfolio = useCallback(async () => {
    try {
      setSaving(true);
      setError(null);

      if (!data.id) {
        throw new Error('ID du portfolio manquant');
      }

      const { data: updated, error } = await supabase
        .from('portfolios')
        .update({
          title: data.title?.trim() || 'Sans titre',
          hero_data: data.hero_data,
          profile_data: data.profile_data,
          services: data.services || [],
          skills: data.skills || [],
          projects: data.projects || [],
          experience: data.experience || [],
          testimonials: data.testimonials || [],
          blog_posts: data.blog_posts || [],
          style_config: data.style_config,
          is_published: data.is_published,
          updated_at: new Date().toISOString(),
        })
        .eq('id', data.id)
        .select()
        .maybeSingle();

      if (error) {
        throw new Error(`Erreur de sauvegarde: ${error.message}`);
      }

      if (updated) {
        onUpdate(updated);
        setLastSaved(new Date());
      }
    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : 'Erreur de sauvegarde inconnue';
      console.error('Erreur de sauvegarde:', errorMessage);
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

  const sectionTitles: Record<Section, string> = {
    hero: 'Accueil & Hero',
    profile: 'Profil & Bio',
    services: 'Services & Skills',
    projects: 'Portfolio',
    experience: 'CV & Parcours',
    testimonials: 'Témoignages',
    blog: 'Blog / News',
    style: 'Apparence',
    seo: 'SEO',
    history: 'Historique',
  };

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
      <div className="h-screen flex overflow-hidden bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white selection:bg-indigo-500 selection:text-white">
        {/* Micro-Sidebar 64px */}
        <nav className="w-16 flex flex-col items-center py-6 border-r border-slate-200 dark:border-white/10 bg-white dark:bg-slate-900 z-20">
          {/* Logo */}
          <div className="mb-8 p-2 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg shadow-lg shadow-indigo-500/30">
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
                      ? 'bg-indigo-100 dark:bg-white/10 text-indigo-600 dark:text-white shadow-inner ring-1 ring-indigo-200 dark:ring-white/20'
                      : 'text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-white/5 hover:text-slate-900 dark:hover:text-white'
                    }
                  `}
                  aria-label={section.label}
                >
                  <Icon size={18} />

                  {/* Tooltip */}
                  <span className="absolute left-14 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition whitespace-nowrap border border-slate-200 dark:border-white/10 pointer-events-none z-50 shadow-lg">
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
              className={`flex justify-center items-center w-full aspect-square rounded-xl transition ${
                activeSection === 'style'
                  ? 'bg-indigo-100 dark:bg-white/10 text-indigo-600 dark:text-white'
                  : 'text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-white/5 hover:text-slate-900 dark:hover:text-white'
              }`}
              aria-label="Style"
            >
              <Palette size={18} />
            </button>
            <button
              onClick={() => setActiveSection('seo')}
              className={`flex justify-center items-center w-full aspect-square rounded-xl transition ${
                activeSection === 'seo'
                  ? 'bg-indigo-100 dark:bg-white/10 text-indigo-600 dark:text-white'
                  : 'text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-white/5 hover:text-slate-900 dark:hover:text-white'
              }`}
              aria-label="SEO"
            >
              <Search size={18} />
            </button>
          </div>

          {/* Settings Icon */}
          <button
            onClick={() => setActiveSection('history')}
            className="flex justify-center items-center w-10 h-10 rounded-full hover:bg-slate-100 dark:hover:bg-white/5 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition"
            aria-label="Historique"
          >
            <History size={18} />
          </button>
        </nav>

        {/* Panel d'édition Glassmorphism */}
        <aside className="w-80 flex flex-col border-r border-slate-200 dark:border-white/10 bg-white/95 dark:bg-slate-900/95 backdrop-blur-sm z-10">
          {/* Header */}
          <div className="min-h-[72px] flex items-center justify-between px-6 py-4 border-b border-slate-200 dark:border-slate-700/50 bg-slate-50/50 dark:bg-slate-800/30">
            <div className="flex-1 min-w-0">
              <h2 className="font-semibold text-base tracking-tight text-slate-900 dark:text-white truncate">{sectionTitles[activeSection]}</h2>
              {lastSaved && (
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 flex items-center gap-1.5">
                  <CheckCheck size={12} className="text-green-500 dark:text-green-400 flex-shrink-0" />
                  Sauvegardé • {formatTime(lastSaved)}
                </p>
              )}
            </div>
            <button
              onClick={onBack}
              className="ml-3 p-2 rounded-lg text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-700/50 transition-all duration-200 flex-shrink-0"
              aria-label="Retour"
            >
              <HomeIcon size={18} />
            </button>
          </div>

          {/* Contenu du panel - Custom scrollbar */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar">
            {/* Section Hero */}
            {activeSection === 'hero' && (
              <>
                {/* Titre Principal */}
                <div className="space-y-2.5">
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2">
                    Titre Principal
                  </label>
                  <textarea
                    value={data.hero_data.title}
                    onChange={(e) => updateData('hero_data', { ...data.hero_data, title: e.target.value })}
                    rows={3}
                    className="w-full bg-slate-50 dark:bg-slate-800/50 text-slate-900 dark:text-white text-sm rounded-xl p-4 border-2 border-slate-200 dark:border-slate-700/50 focus:border-indigo-500 dark:focus:border-indigo-400 focus:ring-2 focus:ring-indigo-500/20 dark:focus:ring-indigo-400/20 outline-none transition-all duration-200 resize-none placeholder-slate-400 dark:placeholder-slate-500 shadow-sm hover:border-slate-300 dark:hover:border-slate-600"
                    placeholder="Votre titre accrocheur..."
                    spellCheck={false}
                  />
                </div>

                {/* Sous-titre */}
                <div className="space-y-2.5">
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2">
                    Sous-titre
                  </label>
                  <textarea
                    value={data.hero_data.subtitle}
                    onChange={(e) => updateData('hero_data', { ...data.hero_data, subtitle: e.target.value })}
                    rows={4}
                    className="w-full bg-slate-50 dark:bg-slate-800/50 text-slate-900 dark:text-slate-200 text-sm rounded-xl p-4 border-2 border-slate-200 dark:border-slate-700/50 focus:border-indigo-500 dark:focus:border-indigo-400 focus:ring-2 focus:ring-indigo-500/20 dark:focus:ring-indigo-400/20 outline-none transition-all duration-200 resize-none leading-relaxed placeholder-slate-400 dark:placeholder-slate-500 shadow-sm hover:border-slate-300 dark:hover:border-slate-600"
                    placeholder="Décrivez votre expertise..."
                    spellCheck={false}
                  />
                </div>

                {/* Image de Fond */}
                <div className="space-y-2.5">
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2">
                    Image de Fond
                  </label>

                  <div
                    onClick={() => openImageUploader('hero_data.bgImage')}
                    className="group relative w-full h-36 rounded-xl border-2 border-dashed border-slate-300 dark:border-slate-600 hover:border-indigo-500 dark:hover:border-indigo-400 hover:bg-indigo-50/50 dark:hover:bg-indigo-900/10 transition-all duration-200 flex flex-col items-center justify-center cursor-pointer overflow-hidden bg-slate-50 dark:bg-slate-800/30"
                  >
                    {data.hero_data.bgImage && (
                      <img
                        src={data.hero_data.bgImage}
                        alt="Background"
                        className="absolute inset-0 w-full h-full object-cover opacity-30 group-hover:opacity-20 transition-opacity duration-200"
                      />
                    )}
                    <div className="relative z-10 flex flex-col items-center gap-2">
                      <Upload size={20} className="text-slate-400 dark:text-slate-500 group-hover:text-indigo-500 dark:group-hover:text-indigo-400 transition-colors" />
                      <span className="text-xs font-medium text-slate-500 dark:text-slate-400 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                        {data.hero_data.bgImage ? "Changer l'image" : "Ajouter une image"}
                      </span>
                    </div>
                  </div>

                  <input
                    type="text"
                    value={data.hero_data.bgImage || ''}
                    onChange={(e) => updateData('hero_data', { ...data.hero_data, bgImage: e.target.value })}
                    placeholder="URL de l'image..."
                    className="w-full bg-slate-50 dark:bg-slate-800/50 text-slate-700 dark:text-slate-300 text-xs rounded-lg px-3 py-2 border-2 border-slate-200 dark:border-slate-700/50 focus:border-indigo-500 dark:focus:border-indigo-400 focus:ring-2 focus:ring-indigo-500/20 dark:focus:ring-indigo-400/20 outline-none transition-all duration-200 placeholder-slate-400 dark:placeholder-slate-500"
                  />
                </div>

                {/* Bouton AI */}
                <div className="pt-6 border-t border-slate-200 dark:border-slate-700/50">
                  <button
                    onClick={() => console.log('Générer avec AI')}
                    className="w-full py-3 rounded-xl border-2 border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-300 hover:border-indigo-500 dark:hover:border-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-900/20 hover:text-indigo-600 dark:hover:text-indigo-400 transition-all duration-200 text-sm font-medium flex items-center justify-center gap-2 shadow-sm hover:shadow-md"
                  >
                    <Sparkles size={16} className="text-indigo-500" />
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
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2">
                    Nom Complet
                  </label>
                  <input
                    type="text"
                    value={data.profile_data.name}
                    onChange={(e) => updateData('profile_data', { ...data.profile_data, name: e.target.value })}
                    className="w-full bg-slate-50 dark:bg-slate-800/50 text-slate-900 dark:text-white text-sm rounded-xl p-4 border-2 border-slate-200 dark:border-slate-700/50 focus:border-indigo-500 dark:focus:border-indigo-400 focus:ring-2 focus:ring-indigo-500/20 dark:focus:ring-indigo-400/20 outline-none transition-all duration-200 placeholder-slate-400 dark:placeholder-slate-500 shadow-sm hover:border-slate-300 dark:hover:border-slate-600"
                    placeholder="Votre nom complet"
                  />
                </div>

                {/* Rôle */}
                <div className="space-y-2.5">
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2">
                    Titre / Rôle
                  </label>
                  <input
                    type="text"
                    value={data.profile_data.role}
                    onChange={(e) => updateData('profile_data', { ...data.profile_data, role: e.target.value })}
                    className="w-full bg-slate-50 dark:bg-slate-800/50 text-slate-900 dark:text-white text-sm rounded-xl p-4 border-2 border-slate-200 dark:border-slate-700/50 focus:border-indigo-500 dark:focus:border-indigo-400 focus:ring-2 focus:ring-indigo-500/20 dark:focus:ring-indigo-400/20 outline-none transition-all duration-200 placeholder-slate-400 dark:placeholder-slate-500 shadow-sm hover:border-slate-300 dark:hover:border-slate-600"
                    placeholder="Votre titre professionnel"
                  />
                </div>

                {/* Bio */}
                <div className="space-y-2.5">
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2">
                    Bio / Description
                  </label>
                  <textarea
                    value={data.profile_data.bio}
                    onChange={(e) => updateData('profile_data', { ...data.profile_data, bio: e.target.value })}
                    rows={6}
                    className="w-full bg-slate-50 dark:bg-slate-800/50 text-slate-900 dark:text-slate-200 text-sm rounded-xl p-4 border-2 border-slate-200 dark:border-slate-700/50 focus:border-indigo-500 dark:focus:border-indigo-400 focus:ring-2 focus:ring-indigo-500/20 dark:focus:ring-indigo-400/20 outline-none transition-all duration-200 resize-none leading-relaxed placeholder-slate-400 dark:placeholder-slate-500 shadow-sm hover:border-slate-300 dark:hover:border-slate-600"
                    placeholder="Décrivez votre parcours et vos compétences..."
                    spellCheck={false}
                  />
                </div>

                {/* Avatar */}
                <div className="space-y-2.5">
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2">
                    Photo de Profil
                  </label>

                  <div
                    onClick={() => openImageUploader('profile_data.avatar')}
                    className="group relative w-full h-36 rounded-xl border-2 border-dashed border-slate-300 dark:border-slate-600 hover:border-indigo-500 dark:hover:border-indigo-400 hover:bg-indigo-50/50 dark:hover:bg-indigo-900/10 transition-all duration-200 flex flex-col items-center justify-center cursor-pointer overflow-hidden bg-slate-50 dark:bg-slate-800/30"
                  >
                    {data.profile_data.avatar && (
                      <img
                        src={data.profile_data.avatar}
                        alt="Avatar"
                        className="absolute inset-0 w-full h-full object-cover opacity-30 group-hover:opacity-20 transition-opacity duration-200"
                      />
                    )}
                    <div className="relative z-10 flex flex-col items-center gap-2">
                      <Upload size={20} className="text-slate-400 dark:text-slate-500 group-hover:text-indigo-500 dark:group-hover:text-indigo-400 transition-colors" />
                      <span className="text-xs font-medium text-slate-500 dark:text-slate-400 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                        {data.profile_data.avatar ? "Changer l'avatar" : "Ajouter un avatar"}
                      </span>
                    </div>
                  </div>

                  <input
                    type="text"
                    value={data.profile_data.avatar || ''}
                    onChange={(e) => updateData('profile_data', { ...data.profile_data, avatar: e.target.value })}
                    placeholder="URL de l'avatar..."
                    className="w-full bg-slate-50 dark:bg-slate-800/50 text-slate-700 dark:text-slate-300 text-xs rounded-lg px-3 py-2 border-2 border-slate-200 dark:border-slate-700/50 focus:border-indigo-500 dark:focus:border-indigo-400 focus:ring-2 focus:ring-indigo-500/20 dark:focus:ring-indigo-400/20 outline-none transition-all duration-200 placeholder-slate-400 dark:placeholder-slate-500"
                  />
                </div>

                {/* Email */}
                <div className="space-y-2.5">
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    value={data.profile_data.email}
                    onChange={(e) => updateData('profile_data', { ...data.profile_data, email: e.target.value })}
                    className="w-full bg-slate-50 dark:bg-slate-800/50 text-slate-900 dark:text-white text-sm rounded-xl p-4 border-2 border-slate-200 dark:border-slate-700/50 focus:border-indigo-500 dark:focus:border-indigo-400 focus:ring-2 focus:ring-indigo-500/20 dark:focus:ring-indigo-400/20 outline-none transition-all duration-200 placeholder-slate-400 dark:placeholder-slate-500 shadow-sm hover:border-slate-300 dark:hover:border-slate-600"
                    placeholder="votre@email.com"
                  />
                </div>

                {/* Téléphone */}
                <div className="space-y-2.5">
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2">
                    Téléphone
                  </label>
                  <input
                    type="tel"
                    value={data.profile_data.phone}
                    onChange={(e) => updateData('profile_data', { ...data.profile_data, phone: e.target.value })}
                    className="w-full bg-slate-50 dark:bg-slate-800/50 text-slate-900 dark:text-white text-sm rounded-xl p-4 border-2 border-slate-200 dark:border-slate-700/50 focus:border-indigo-500 dark:focus:border-indigo-400 focus:ring-2 focus:ring-indigo-500/20 dark:focus:ring-indigo-400/20 outline-none transition-all duration-200 placeholder-slate-400 dark:placeholder-slate-500 shadow-sm hover:border-slate-300 dark:hover:border-slate-600"
                    placeholder="+33 6 12 34 56 78"
                  />
                </div>

                {/* Bouton AI */}
                <div className="pt-6 border-t border-slate-200 dark:border-slate-700/50">
                  <button
                    onClick={() => console.log('Générer avec AI')}
                    className="w-full py-3 rounded-xl border-2 border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-300 hover:border-indigo-500 dark:hover:border-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-900/20 hover:text-indigo-600 dark:hover:text-indigo-400 transition-all duration-200 text-sm font-medium flex items-center justify-center gap-2 shadow-sm hover:shadow-md"
                  >
                    <Sparkles size={16} className="text-indigo-500" />
                    Générer avec l'IA
                  </button>
                </div>
              </>
            )}

            {/* Section Services */}
            {activeSection === 'services' && (
              <>
                <div className="space-y-4">
                  {data.services.map((service, index) => (
                    <div key={index} className="space-y-3 p-4 bg-slate-800/50 rounded-lg border border-white/5">
                      <div className="flex justify-between items-center">
                        <span className="text-xs font-bold text-slate-400 uppercase">Service {index + 1}</span>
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
                        className="w-full bg-slate-100 dark:bg-slate-700 text-slate-900 dark:text-white text-sm rounded-lg p-3 border border-slate-300 dark:border-transparent focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none transition"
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
                        className="w-full bg-slate-100 dark:bg-slate-700 text-slate-900 dark:text-white text-sm rounded-lg p-3 border border-slate-300 dark:border-transparent focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none transition"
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
                        className="w-full bg-slate-700 text-slate-200 text-sm rounded-lg p-3 border border-transparent focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none transition resize-none"
                      />
                    </div>
                  ))}

                  <button
                    onClick={() => {
                      const newServices = [...data.services, { title: '', desc: '', icon: 'Zap' }];
                      updateData('services', newServices);
                    }}
                    className="w-full py-2.5 rounded-lg border border-dashed border-slate-400 dark:border-slate-600 text-slate-600 dark:text-slate-400 hover:border-indigo-500 hover:text-indigo-600 dark:hover:text-white transition text-sm"
                  >
                    + Ajouter un service
                  </button>
                </div>
              </>
            )}

            {/* Section Projects */}
            {activeSection === 'projects' && (
              <>
                <div className="space-y-4">
                  {data.projects.map((project, index) => (
                    <div key={index} className="space-y-3 p-4 bg-slate-800/50 rounded-lg border border-white/5">
                      <div className="flex justify-between items-center">
                        <span className="text-xs font-bold text-slate-400 uppercase">Projet {index + 1}</span>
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
                        className="w-full bg-slate-100 dark:bg-slate-700 text-slate-900 dark:text-white text-sm rounded-lg p-3 border border-slate-300 dark:border-transparent focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none transition"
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
                        className="w-full bg-slate-100 dark:bg-slate-700 text-slate-900 dark:text-white text-sm rounded-lg p-3 border border-slate-300 dark:border-transparent focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none transition"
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
                        className="w-full bg-slate-100 dark:bg-slate-700 text-slate-900 dark:text-white text-sm rounded-lg p-3 border border-slate-300 dark:border-transparent focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none transition"
                      />
                    </div>
                  ))}

                  <button
                    onClick={() => {
                      const newProjects = [...data.projects, { title: '', category: '', img: '' }];
                      updateData('projects', newProjects);
                    }}
                    className="w-full py-2.5 rounded-lg border border-dashed border-slate-400 dark:border-slate-600 text-slate-600 dark:text-slate-400 hover:border-indigo-500 hover:text-indigo-600 dark:hover:text-white transition text-sm"
                  >
                    + Ajouter un projet
                  </button>
                </div>
              </>
            )}

            {/* Section Experience */}
            {activeSection === 'experience' && (
              <>
                <div className="space-y-4">
                  {data.experience.map((exp, index) => (
                    <div key={index} className="space-y-3 p-4 bg-slate-800/50 rounded-lg border border-white/5">
                      <div className="flex justify-between items-center">
                        <span className="text-xs font-bold text-slate-400 uppercase">Expérience {index + 1}</span>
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
                        className="w-full bg-slate-100 dark:bg-slate-700 text-slate-900 dark:text-white text-sm rounded-lg p-3 border border-slate-300 dark:border-transparent focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none transition"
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
                        className="w-full bg-slate-100 dark:bg-slate-700 text-slate-900 dark:text-white text-sm rounded-lg p-3 border border-slate-300 dark:border-transparent focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none transition"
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
                        className="w-full bg-slate-100 dark:bg-slate-700 text-slate-900 dark:text-white text-sm rounded-lg p-3 border border-slate-300 dark:border-transparent focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none transition"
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
                        className="w-full bg-slate-700 text-slate-200 text-sm rounded-lg p-3 border border-transparent focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none transition resize-none"
                      />
                    </div>
                  ))}

                  <button
                    onClick={() => {
                      const newExperience = [...data.experience, { role: '', company: '', date: '', desc: '' }];
                      updateData('experience', newExperience);
                    }}
                    className="w-full py-2.5 rounded-lg border border-dashed border-slate-400 dark:border-slate-600 text-slate-600 dark:text-slate-400 hover:border-indigo-500 hover:text-indigo-600 dark:hover:text-white transition text-sm"
                  >
                    + Ajouter une expérience
                  </button>
                </div>
              </>
            )}

            {/* Section Testimonials */}
            {activeSection === 'testimonials' && (
              <>
                <div className="space-y-4">
                  {data.testimonials.map((testimonial, index) => (
                    <div key={index} className="space-y-3 p-4 bg-slate-800/50 rounded-lg border border-white/5">
                      <div className="flex justify-between items-center">
                        <span className="text-xs font-bold text-slate-400 uppercase">Témoignage {index + 1}</span>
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
                        className="w-full bg-slate-100 dark:bg-slate-700 text-slate-900 dark:text-white text-sm rounded-lg p-3 border border-slate-300 dark:border-transparent focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none transition"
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
                        className="w-full bg-slate-100 dark:bg-slate-700 text-slate-900 dark:text-white text-sm rounded-lg p-3 border border-slate-300 dark:border-transparent focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none transition"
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
                        className="w-full bg-slate-700 text-slate-200 text-sm rounded-lg p-3 border border-transparent focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none transition resize-none"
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
                        className="w-full bg-slate-100 dark:bg-slate-700 text-slate-900 dark:text-white text-sm rounded-lg p-3 border border-slate-300 dark:border-transparent focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none transition"
                      />
                    </div>
                  ))}

                  <button
                    onClick={() => {
                      const newTestimonials = [...data.testimonials, { name: '', role: '', text: '', avatar: '' }];
                      updateData('testimonials', newTestimonials);
                    }}
                    className="w-full py-2.5 rounded-lg border border-dashed border-slate-400 dark:border-slate-600 text-slate-600 dark:text-slate-400 hover:border-indigo-500 hover:text-indigo-600 dark:hover:text-white transition text-sm"
                  >
                    + Ajouter un témoignage
                  </button>
                </div>
              </>
            )}

            {/* Section Blog */}
            {activeSection === 'blog' && (
              <>
                <div className="space-y-4">
                  {data.blog_posts.map((post, index) => (
                    <div key={index} className="space-y-3 p-4 bg-slate-800/50 rounded-lg border border-white/5">
                      <div className="flex justify-between items-center">
                        <span className="text-xs font-bold text-slate-400 uppercase">Article {index + 1}</span>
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
                        className="w-full bg-slate-100 dark:bg-slate-700 text-slate-900 dark:text-white text-sm rounded-lg p-3 border border-slate-300 dark:border-transparent focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none transition"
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
                        className="w-full bg-slate-100 dark:bg-slate-700 text-slate-900 dark:text-white text-sm rounded-lg p-3 border border-slate-300 dark:border-transparent focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none transition"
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
                        className="w-full bg-slate-700 text-slate-200 text-sm rounded-lg p-3 border border-transparent focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none transition resize-none"
                      />
                    </div>
                  ))}

                  <button
                    onClick={() => {
                      const newPosts = [...data.blog_posts, { title: '', date: '', excerpt: '' }];
                      updateData('blog_posts', newPosts);
                    }}
                    className="w-full py-2.5 rounded-lg border border-dashed border-slate-400 dark:border-slate-600 text-slate-600 dark:text-slate-400 hover:border-indigo-500 hover:text-indigo-600 dark:hover:text-white transition text-sm"
                  >
                    + Ajouter un article
                  </button>
                </div>
              </>
            )}

            {/* Section Style */}
            {activeSection === 'style' && (
              <>
                <div className="space-y-4">
                  <div className="space-y-3">
                    <label className="text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider">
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
                        className="flex-1 bg-slate-700 text-white text-sm rounded-lg p-3 border border-transparent focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none transition"
                      />
                    </div>
                  </div>

                  <div className="space-y-3">
                    <label className="text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider">
                      Police Titres
                    </label>
                    <select
                      value={data.style_config.fontHead}
                      onChange={(e) => updateData('style_config', { ...data.style_config, fontHead: e.target.value })}
                      className="w-full bg-slate-100 dark:bg-slate-700 text-slate-900 dark:text-white text-sm rounded-lg p-3 border border-slate-300 dark:border-transparent focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none transition"
                    >
                      <option value="Inter">Inter</option>
                      <option value="Playfair Display">Playfair Display</option>
                      <option value="Montserrat">Montserrat</option>
                      <option value="Poppins">Poppins</option>
                    </select>
                  </div>

                  <div className="space-y-3">
                    <label className="text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider">
                      Police Texte
                    </label>
                    <select
                      value={data.style_config.fontBody}
                      onChange={(e) => updateData('style_config', { ...data.style_config, fontBody: e.target.value })}
                      className="w-full bg-slate-100 dark:bg-slate-700 text-slate-900 dark:text-white text-sm rounded-lg p-3 border border-slate-300 dark:border-transparent focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none transition"
                    >
                      <option value="Inter">Inter</option>
                      <option value="Manrope">Manrope</option>
                      <option value="Open Sans">Open Sans</option>
                      <option value="Roboto">Roboto</option>
                    </select>
                  </div>

                  <div className="space-y-3">
                    <label className="text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider">
                      Rayon de Bordure
                    </label>
                    <select
                      value={data.style_config.radius}
                      onChange={(e) => updateData('style_config', { ...data.style_config, radius: e.target.value })}
                      className="w-full bg-slate-100 dark:bg-slate-700 text-slate-900 dark:text-white text-sm rounded-lg p-3 border border-slate-300 dark:border-transparent focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none transition"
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
          <div className="border-t border-slate-200 dark:border-white/5 p-4 space-y-2">
            <button
              onClick={onBack}
              className="w-full py-2.5 rounded-lg bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-white/10 text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition text-sm flex items-center justify-center gap-2"
            >
              <HomeIcon size={16} />
              Retour
            </button>
            <button
              onClick={() => downloadHTML(data)}
              className="w-full py-2.5 rounded-lg bg-purple-600 hover:bg-purple-700 text-white transition text-sm flex items-center justify-center gap-2"
            >
              <Eye size={16} />
              Export HTML
            </button>
          </div>
        </aside>

        {/* Zone centrale avec grille */}
        <main className="flex-1 flex flex-col relative bg-slate-100 dark:bg-slate-900 bg-grid-pattern">
          {/* Top Bar */}
          <header className="h-16 flex items-center justify-between px-6 border-b border-slate-200 dark:border-white/5 bg-white/80 dark:bg-slate-900/80 backdrop-blur z-10">
            <div className="flex items-center gap-4">
              {/* Switch Desktop/Mobile */}
              <div className="flex items-center gap-2 bg-slate-200 dark:bg-slate-800 rounded-full px-1 py-1 border border-slate-300 dark:border-white/5">
                <button
                  onClick={() => setViewport('desktop')}
                  className={`w-8 h-8 rounded-full flex items-center justify-center shadow-sm transition-all ${
                    viewport === 'desktop'
                      ? 'bg-indigo-600 text-white dark:bg-white dark:text-slate-900'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                  aria-label="Vue Desktop"
                >
                  <Monitor size={16} />
                </button>
                <button
                  onClick={() => setViewport('mobile')}
                  className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ${
                    viewport === 'mobile'
                      ? 'bg-indigo-600 text-white dark:bg-white dark:text-slate-900'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                  aria-label="Vue Mobile"
                >
                  <Smartphone size={16} />
                </button>
              </div>

            </div>

            <div className="flex items-center gap-3">
              {/* Indicateur sauvegarde */}
              <span className="text-xs text-slate-600 dark:text-slate-400 mr-2 flex items-center gap-1">
                {saving ? (
                  <>
                    <div className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse" />
                    Sauvegarde...
                  </>
                ) : (
                  <>
                    <CheckCheck size={14} className="text-green-500" />
                    Synchro
                  </>
                )}
              </span>

              {/* Bouton Aperçu */}
              <button className="px-4 py-2 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-white/5 transition">
                Aperçu
              </button>

              {/* Bouton Publier */}
              <button
                onClick={() => {
                  updateData('is_published', true);
                  savePortfolio();
                }}
                className="px-5 py-2 rounded-lg text-sm font-medium bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-500/25 transition flex items-center gap-2"
              >
                <Rocket size={16} />
                Publier
              </button>
            </div>
          </header>

          {/* Canvas Preview avec fenêtre Chrome */}
          <div className="flex-1 flex items-center justify-center p-4 overflow-y-auto bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-950">
            {viewport === 'mobile' ? (
              /* Device Mockup - Châssis de téléphone */
              <div className="relative my-8" style={{ width: '395px', height: '832px' }}>
                {/* Châssis externe du téléphone */}
                <div className="absolute inset-0 bg-gradient-to-br from-slate-800 via-slate-900 to-slate-950 dark:from-slate-900 dark:via-slate-950 dark:to-black rounded-[3.5rem] shadow-[0_20px_60px_rgba(0,0,0,0.6)] p-3">
                  {/* Reflet métallique */}
                  <div className="absolute inset-0 rounded-[3.5rem] bg-gradient-to-br from-white/10 to-transparent pointer-events-none"></div>

                  {/* Encoche (notch) en haut */}
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-40 h-7 bg-slate-900 dark:bg-black rounded-b-3xl z-20 flex items-center justify-center gap-2">
                    <div className="w-16 h-1.5 bg-slate-800 dark:bg-slate-900 rounded-full"></div>
                    <div className="w-2.5 h-2.5 bg-slate-800 dark:bg-slate-900 rounded-full"></div>
                  </div>

                  {/* Boutons latéraux */}
                  <div className="absolute -left-[2px] top-28 w-[2px] h-12 bg-slate-700 dark:bg-slate-800 rounded-l shadow-inner"></div>
                  <div className="absolute -left-[2px] top-44 w-[2px] h-16 bg-slate-700 dark:bg-slate-800 rounded-l shadow-inner"></div>
                  <div className="absolute -right-[2px] top-40 w-[2px] h-20 bg-slate-700 dark:bg-slate-800 rounded-r shadow-inner"></div>

                  {/* Écran interne */}
                  <div className="relative w-full h-full bg-white dark:bg-slate-800 rounded-[3rem] overflow-hidden shadow-[inset_0_2px_8px_rgba(0,0,0,0.15)] ring-1 ring-slate-300/50 dark:ring-slate-700/50">
                    {/* Barre Chrome minimaliste */}
                    <div className="h-10 bg-slate-100 dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 flex items-center px-4 gap-2 flex-shrink-0">
                      <div className="flex gap-2">
                        <div className="w-3 h-3 rounded-full bg-red-500 shadow-sm"></div>
                        <div className="w-3 h-3 rounded-full bg-yellow-500 shadow-sm"></div>
                        <div className="w-3 h-3 rounded-full bg-green-500 shadow-sm"></div>
                      </div>
                    </div>

                    {/* Preview du Portfolio */}
                    <div className="overflow-y-auto overflow-x-hidden bg-white dark:bg-slate-900" style={{ height: 'calc(100% - 2.5rem)', WebkitOverflowScrolling: 'touch' }}>
                      <div className="w-full" style={{ maxWidth: '100%', minHeight: '100%' }}>
                        <PortfolioPreview
                          portfolio={data}
                          isMobilePreview={true}
                          containerWidth={375}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              /* Vue Desktop - Fenêtre Chrome classique */
              <div className="w-full h-full bg-white dark:bg-slate-800 rounded-xl shadow-2xl flex flex-col overflow-hidden ring-1 ring-slate-200 dark:ring-slate-700 relative transition-all max-w-7xl">
                {/* Barre Chrome minimaliste */}
                <div className="h-10 bg-slate-100 dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 flex items-center px-4 gap-2">
                  <div className="flex gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-500"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                    <div className="w-3 h-3 rounded-full bg-green-500"></div>
                  </div>
                </div>

                {/* Preview du Portfolio */}
                <div className="flex-1 overflow-y-auto bg-white dark:bg-slate-900">
                  <PortfolioPreview
                    portfolio={data}
                  />
                </div>
              </div>
            )}
          </div>
        </main>
      </div>

      {/* Style du motif de grille */}
      <style>{`
        .bg-grid-pattern {
          background-image: radial-gradient(#334155 1px, transparent 1px);
          background-size: 20px 20px;
        }
      `}</style>
    </>
  );
}
