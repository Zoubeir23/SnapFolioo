import { useState, useEffect, useMemo, lazy, Suspense } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { supabase, Portfolio } from '../lib/supabase';
import { Plus, LogOut, Edit, Trash2, ExternalLink, BarChart3, Search, Filter, ArrowUpDown, Moon, Sun, Download, Share2 } from 'lucide-react';
import { PortfolioTemplate } from '../data/templates';
import { Logo } from './Logo';
import { Loading } from './Loading';
import { useToast } from '../contexts/ToastContext';
import { useDebounce } from '../hooks/useDebounce';
import { useDarkMode } from '../hooks/useDarkMode';
import { exportPortfolioAsJSON, sharePortfolio } from '../utils/export';
import { useHistoryBlocker } from '../hooks/useHistoryBlocker';

// Lazy loading des composants lourds
const Editor = lazy(() => import('./EditorStudio').then(module => ({ default: module.EditorStudio })));
const TemplateSelector = lazy(() => import('./TemplateSelector').then(module => ({ default: module.TemplateSelector })));
const Analytics = lazy(() => import('./Analytics').then(module => ({ default: module.Analytics })));

type SortOption = 'newest' | 'oldest' | 'title-asc' | 'title-desc';
type FilterOption = 'all' | 'published' | 'draft';

export function Dashboard() {
  const { user, signOut } = useAuth();
  const { isDark, toggle: toggleDarkMode } = useDarkMode();
  const { showToast } = useToast();
  const [portfolios, setPortfolios] = useState<Portfolio[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedPortfolio, setSelectedPortfolio] = useState<Portfolio | null>(null);
  const [showEditor, setShowEditor] = useState(false);
  const [showTemplateSelector, setShowTemplateSelector] = useState(false);
  const [showAnalytics, setShowAnalytics] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('newest');
  const [filterBy, setFilterBy] = useState<FilterOption>('all');
  const debouncedSearch = useDebounce(searchQuery, 300);

  // Bloquer le retour en arrière sur le Dashboard (page d'accueil)
  useHistoryBlocker(!showEditor && !showTemplateSelector && !showAnalytics);

  useEffect(() => {
    loadPortfolios();
  }, []);

  const loadPortfolios = async () => {
    try {
      const { data, error } = await supabase
        .from('portfolios')
        .select('*')
        .order('updated_at', { ascending: false });

      if (error) {
        throw new Error(`Erreur de chargement: ${error.message}`);
      }

      setPortfolios(data || []);
    } catch (error: unknown) {
      const errorMessage = error instanceof Error ? error.message : 'Erreur inconnue';
      console.error('Erreur lors du chargement des portfolios:', errorMessage);
      showToast('error', 'Erreur lors du chargement des portfolios');
    } finally {
      setLoading(false);
    }
  };

  const createPortfolioFromTemplate = async (template?: PortfolioTemplate) => {
    try {
      const slug = `portfolio-${Date.now()}`;
      const templateData = template?.data || {
        title: 'Nouveau Portfolio',
        hero_data: {
          title: 'Créer des expériences numériques inoubliables.',
          subtitle: 'Product Designer & Développeur Front-end. J\'aide les startups à transformer leurs idées en produits.',
          ctaPrimary: 'Voir mes travaux',
          ctaSecondary: 'Me contacter',
          bgImage: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2000',
        },
        profile_data: {
          name: user?.email?.split('@')[0] || 'Votre Nom',
          role: 'Votre Métier',
          email: user?.email || '',
          phone: '+33 6 12 34 56 78',
          bio: 'Votre bio professionnelle ici.',
          avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=400',
          socials: { linkedin: '#', twitter: '#', instagram: '#' },
        },
        services: [
          { title: 'Service 1', desc: 'Description du service', icon: 'ph-paint-brush' },
          { title: 'Service 2', desc: 'Description du service', icon: 'ph-code' },
        ],
        skills: ['Compétence 1', 'Compétence 2', 'Compétence 3'],
        projects: [
          {
            title: 'Projet Example',
            category: 'Web Design',
            img: 'https://images.unsplash.com/photo-1555421689-3f034debb7a6?q=80&w=600',
          },
        ],
        experience: [
          {
            role: 'Votre Poste',
            company: 'Entreprise',
            date: '2023 - Présent',
            desc: 'Description de votre expérience',
          },
        ],
        testimonials: [],
        blog_posts: [],
        style_config: {
          primary: '#2563eb',
          fontBody: 'Manrope',
          fontHead: 'Playfair Display',
          radius: '0.5rem',
        },
        is_published: false,
      };

      // Mettre à jour l'email dans le template
      if (template) {
        templateData.profile_data.email = user?.email || '';
      }

      const { data, error } = await supabase
        .from('portfolios')
        .insert([
          {
            user_id: user?.id,
            title: templateData.title,
            slug,
            hero_data: templateData.hero_data,
            profile_data: templateData.profile_data,
            services: templateData.services,
            skills: templateData.skills,
            projects: templateData.projects,
            experience: templateData.experience,
            testimonials: templateData.testimonials,
            blog_posts: templateData.blog_posts,
            style_config: templateData.style_config,
            is_published: templateData.is_published,
          },
        ])
        .select()
        .single();

      if (error) throw error;
      if (data) {
        setPortfolios([data, ...portfolios]);
        setSelectedPortfolio(data);
        setShowEditor(true);
        setShowTemplateSelector(false);
        showToast('success', 'Portfolio créé avec succès !');
      }
    } catch (error: unknown) {
      const errorMessage = error instanceof Error ? error.message : 'Erreur inconnue';
      console.error('Erreur lors de la création du portfolio:', errorMessage);
      showToast('error', 'Erreur lors de la création du portfolio');
    }
  };

  const createPortfolio = () => {
    setShowTemplateSelector(true);
  };

  const deletePortfolio = async (id: string) => {
    if (!confirm('Êtes-vous sûr de vouloir supprimer ce portfolio ?')) return;

    try {
      if (!id) {
        throw new Error('ID du portfolio manquant');
      }

      const { error } = await supabase.from('portfolios').delete().eq('id', id);

      if (error) throw error;
      setPortfolios(portfolios.filter((p) => p.id !== id));
      showToast('success', 'Portfolio supprimé avec succès');
    } catch (error: unknown) {
      const errorMessage = error instanceof Error ? error.message : 'Erreur inconnue';
      console.error('Erreur lors de la suppression:', errorMessage);
      showToast('error', 'Erreur lors de la suppression');
    }
  };

  const editPortfolio = (portfolio: Portfolio) => {
    setSelectedPortfolio(portfolio);
    setShowEditor(true);
  };

  const handlePortfolioUpdate = (updated: Portfolio) => {
    setPortfolios(portfolios.map((p) => (p.id === updated.id ? updated : p)));
    setSelectedPortfolio(updated);
  };

  // Filtrage et tri des portfolios
  const filteredAndSortedPortfolios = useMemo(() => {
    let filtered = portfolios;

    // Filtrage par statut
    if (filterBy === 'published') {
      filtered = filtered.filter((p) => p.is_published);
    } else if (filterBy === 'draft') {
      filtered = filtered.filter((p) => !p.is_published);
    }

    // Recherche
    if (debouncedSearch) {
      const query = debouncedSearch.toLowerCase();
      filtered = filtered.filter(
        (p) =>
          p.title.toLowerCase().includes(query) ||
          p.profile_data.name.toLowerCase().includes(query) ||
          p.profile_data.role.toLowerCase().includes(query) ||
          p.slug.toLowerCase().includes(query)
      );
    }

    // Tri
    const sorted = [...filtered].sort((a, b) => {
      switch (sortBy) {
        case 'newest':
          return new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime();
        case 'oldest':
          return new Date(a.updated_at).getTime() - new Date(b.updated_at).getTime();
        case 'title-asc':
          return a.title.localeCompare(b.title);
        case 'title-desc':
          return b.title.localeCompare(a.title);
        default:
          return 0;
      }
    });

    return sorted;
  }, [portfolios, debouncedSearch, sortBy, filterBy]);

  if (showEditor && selectedPortfolio) {
    return (
      <Suspense fallback={<Loading fullScreen text="Chargement de l'éditeur..." />}>
        <Editor
          portfolio={selectedPortfolio}
          onBack={() => {
            setShowEditor(false);
            setSelectedPortfolio(null);
            loadPortfolios();
          }}
          onUpdate={handlePortfolioUpdate}
        />
      </Suspense>
    );
  }

  return (
    <>
      {showTemplateSelector && (
        <Suspense fallback={<Loading fullScreen text="Chargement des templates..." />}>
          <TemplateSelector
            onSelect={createPortfolioFromTemplate}
            onClose={() => setShowTemplateSelector(false)}
          />
        </Suspense>
      )}
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      <nav className="bg-white/90 dark:bg-slate-800/90 backdrop-blur-md border-b border-slate-200/60 dark:border-slate-700/60 px-4 sm:px-6 py-3 sm:py-4 sticky top-0 z-40 shadow-sm transition-all duration-200">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <Logo size="md" showText={true} />
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              onClick={toggleDarkMode}
              className="p-2.5 sm:p-2 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-xl transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:focus:ring-offset-slate-800"
              aria-label="Basculer le mode sombre"
            >
              {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
            <p className="hidden sm:block text-sm text-slate-500 dark:text-slate-400">{user?.email}</p>
            <button
              onClick={() => signOut()}
              className="flex items-center gap-2 px-3 sm:px-4 py-2.5 sm:py-2 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-700 rounded-xl transition-all duration-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:focus:ring-offset-slate-800"
              aria-label="Se déconnecter"
            >
              <LogOut className="w-4 h-4 sm:w-4 sm:h-4" />
              <span className="hidden sm:inline">Déconnexion</span>
            </button>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-12">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
          <div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-900 dark:text-white mb-2">Mes Portfolios</h2>
            <p className="text-slate-600 dark:text-slate-400 text-base sm:text-base">Créez et gérez vos portfolios professionnels</p>
          </div>
          <button
            onClick={createPortfolio}
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3.5 sm:py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-xl hover:from-blue-700 hover:to-purple-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 text-base focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:focus:ring-offset-slate-800"
            aria-label="Créer un nouveau portfolio"
          >
            <Plus className="w-5 h-5" />
            <span>Nouveau Portfolio</span>
          </button>
        </div>

        {/* Barre de recherche et filtres */}
        {portfolios.length > 0 && (
          <div className="mb-6 space-y-4">
            <div className="flex flex-col sm:flex-row gap-4">
              {/* Recherche */}
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                  <input
                  type="text"
                  placeholder="Rechercher un portfolio..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 sm:py-2.5 border-2 border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-blue-600 focus:border-blue-600 outline-none bg-white dark:bg-slate-800 text-slate-900 dark:text-white placeholder-slate-400 text-base transition-all duration-200"
                  aria-label="Rechercher un portfolio"
                />
              </div>

              {/* Filtres */}
              <div className="flex gap-2">
                <div className="relative flex-1 sm:flex-none">
                  <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <select
                    value={filterBy}
                    onChange={(e) => setFilterBy(e.target.value as FilterOption)}
                    className="w-full pl-10 pr-8 py-3 sm:py-2.5 border-2 border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-blue-600 focus:border-blue-600 outline-none bg-white dark:bg-slate-800 text-slate-900 dark:text-white appearance-none cursor-pointer text-base transition-all duration-200"
                  >
                    <option value="all">Tous</option>
                    <option value="published">Publiés</option>
                    <option value="draft">Brouillons</option>
                  </select>
                </div>

                <div className="relative flex-1 sm:flex-none">
                  <ArrowUpDown className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as SortOption)}
                    className="w-full pl-10 pr-8 py-3 sm:py-2.5 border-2 border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-blue-600 focus:border-blue-600 outline-none bg-white dark:bg-slate-800 text-slate-900 dark:text-white appearance-none cursor-pointer text-base transition-all duration-200"
                  >
                    <option value="newest">Plus récents</option>
                    <option value="oldest">Plus anciens</option>
                    <option value="title-asc">Titre A-Z</option>
                    <option value="title-desc">Titre Z-A</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Résultats de recherche */}
            {debouncedSearch && (
              <p className="text-base text-slate-600 dark:text-slate-400">
                {filteredAndSortedPortfolios.length} portfolio{filteredAndSortedPortfolios.length > 1 ? 's' : ''} trouvé{filteredAndSortedPortfolios.length > 1 ? 's' : ''}
              </p>
            )}
          </div>
        )}

        {loading ? (
          <Loading text="Chargement de vos portfolios..." />
        ) : portfolios.length === 0 ? (
          <div className="text-center py-12 sm:py-20">
            <div className="w-24 h-24 sm:w-32 sm:h-32 bg-gradient-to-br from-blue-100 to-purple-100 dark:from-blue-900/30 dark:to-purple-900/30 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-lg">
              <Plus className="w-12 h-12 sm:w-16 sm:h-16 text-blue-600 dark:text-blue-400" />
            </div>
            <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mb-2">Aucun portfolio</h3>
            <p className="text-slate-600 dark:text-slate-400 mb-6 text-sm sm:text-base">Créez votre premier portfolio pour commencer</p>
            <button
              onClick={createPortfolio}
              className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-xl hover:from-blue-700 hover:to-purple-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
            >
              <Plus className="w-5 h-5" />
              Créer mon premier portfolio
            </button>
          </div>
        ) : filteredAndSortedPortfolios.length === 0 ? (
          <div className="text-center py-12">
            <div className="w-20 h-20 bg-slate-100 dark:bg-slate-800 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Search className="w-10 h-10 text-slate-400" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">Aucun résultat</h3>
            <p className="text-slate-600 dark:text-slate-400">Aucun portfolio ne correspond à votre recherche</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {filteredAndSortedPortfolios.map((portfolio) => (
              <div
                key={portfolio.id}
                className="bg-white dark:bg-slate-800 rounded-2xl border-2 border-slate-200 dark:border-slate-700 overflow-hidden hover:shadow-xl hover:border-blue-300 dark:hover:border-blue-600 transition-all duration-300 group focus-within:ring-2 focus-within:ring-blue-500 focus-within:ring-offset-2"
              >
                <div className="h-48 bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 relative overflow-hidden">
                  {portfolio.hero_data.bgImage && (
                    <img
                      src={portfolio.hero_data.bgImage}
                      alt={portfolio.title}
                      className="w-full h-full object-cover opacity-60 group-hover:opacity-80 transition-opacity duration-300"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-white text-center px-4">
                      <h3 className="text-xl sm:text-2xl font-bold mb-2 line-clamp-1 drop-shadow-lg">
                        {portfolio.profile_data.name}
                      </h3>
                      <p className="text-sm opacity-90 line-clamp-1 drop-shadow">{portfolio.profile_data.role}</p>
                    </div>
                  </div>
                  {portfolio.is_published && (
                    <div className="absolute top-3 right-3 px-3 py-1 bg-green-500 text-white text-xs font-semibold rounded-full shadow-lg flex items-center gap-1">
                      <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                      Publié
                    </div>
                  )}
                </div>

                <div className="p-5 sm:p-6">
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-1 line-clamp-1">{portfolio.title}</h3>
                  <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mb-4 truncate">{portfolio.slug}</p>

                  <div className="flex flex-wrap gap-2">
                    <button
                      onClick={() => editPortfolio(portfolio)}
                      className="flex-1 min-w-[100px] flex items-center justify-center gap-2 px-3 sm:px-4 py-2 bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 font-semibold rounded-xl hover:bg-blue-100 dark:hover:bg-blue-900/50 transition-all duration-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-1"
                      aria-label="Éditer le portfolio"
                    >
                      <Edit className="w-4 h-4" />
                      <span className="hidden sm:inline">Éditer</span>
                    </button>
                    <button
                      onClick={() => setShowAnalytics(portfolio.id)}
                      className="px-3 sm:px-4 py-2 bg-purple-50 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 rounded-xl hover:bg-purple-100 dark:hover:bg-purple-900/50 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-1"
                      title="Analytics"
                      aria-label="Voir les statistiques"
                    >
                      <BarChart3 className="w-4 h-4" />
                    </button>
                    {portfolio.is_published && (
                      <button 
                        className="px-3 sm:px-4 py-2 bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 rounded-xl hover:bg-slate-200 dark:hover:bg-slate-600 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-slate-500 focus:ring-offset-1"
                        title="Voir le portfolio"
                        aria-label="Voir le portfolio publié"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </button>
                    )}
                    <button
                      onClick={() => exportPortfolioAsJSON(portfolio)}
                      className="px-3 sm:px-4 py-2 bg-green-50 dark:bg-green-900/30 text-green-600 dark:text-green-400 rounded-xl hover:bg-green-100 dark:hover:bg-green-900/50 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-1"
                      title="Exporter en JSON"
                      aria-label="Exporter le portfolio"
                    >
                      <Download className="w-4 h-4" />
                    </button>
                    <button
                      onClick={async () => {
                        try {
                          await sharePortfolio(portfolio, window.location.origin);
                          showToast('success', 'Lien copié dans le presse-papiers !');
                        } catch (error) {
                          showToast('error', 'Erreur lors du partage');
                        }
                      }}
                      className="px-3 sm:px-4 py-2 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 rounded-xl hover:bg-indigo-100 dark:hover:bg-indigo-900/50 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-1"
                      title="Partager"
                      aria-label="Partager le portfolio"
                    >
                      <Share2 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => deletePortfolio(portfolio.id)}
                      className="px-3 sm:px-4 py-2 bg-red-50 dark:bg-red-900/30 text-red-600 dark:text-red-400 rounded-xl hover:bg-red-100 dark:hover:bg-red-900/50 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-1"
                      title="Supprimer"
                      aria-label="Supprimer le portfolio"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {showAnalytics && (
          <div className="mt-8">
            <button
              onClick={() => setShowAnalytics(null)}
              className="mb-4 px-4 py-2 bg-slate-100 text-slate-700 rounded-lg hover:bg-slate-200 transition font-semibold"
            >
              ← Retour aux portfolios
            </button>
            <Suspense fallback={<Loading text="Chargement des statistiques..." />}>
              <Analytics portfolioId={showAnalytics} />
            </Suspense>
          </div>
        )}
      </div>
    </div>
    </>
  );
}
