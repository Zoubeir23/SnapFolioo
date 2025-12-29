import { useState, useEffect, useMemo, useCallback, lazy, Suspense } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { supabase, Portfolio } from '../../lib/supabase';
import { Plus, LogOut, Edit, Trash2, ExternalLink, BarChart3, Search, Filter, ArrowUpDown, Moon, Sun, Download, Share2, ChevronLeft, ChevronRight } from 'lucide-react';
import { PortfolioTemplate } from '../../data/templates';
import { Logo } from '../common/Logo';
import { Loading } from '../common/Loading';
import { useToast } from '../../contexts/ToastContext';
import { useDebounce } from '../../hooks/useDebounce';
import { useDarkMode } from '../../hooks/useDarkMode';
import { exportPortfolioAsJSON, sharePortfolio } from '../../utils/export';
import { useHistoryBlocker } from '../../hooks/useHistoryBlocker';
import { logger } from '../../lib/logger';

// Lazy loading des composants lourds
const Editor = lazy(() => import('../editor/EditorStudio').then(module => ({ default: module.EditorStudio })));
const TemplateSelector = lazy(() => import('../features/TemplateSelector').then(module => ({ default: module.TemplateSelector })));
const Analytics = lazy(() => import('../analytics/Analytics').then(module => ({ default: module.Analytics })));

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
  const [currentPage, setCurrentPage] = useState(1);
  const [totalCount, setTotalCount] = useState(0);
  const itemsPerPage = 12;
  const debouncedSearch = useDebounce(searchQuery, 300);

  // Bloquer le retour en arrière sur le Dashboard (page d'accueil)
  useHistoryBlocker(!showEditor && !showTemplateSelector && !showAnalytics);

  const loadPortfolios = useCallback(async () => {
    try {
      setLoading(true);
      
      // Compter le total (pour la pagination)
      const { count, error: countError } = await supabase
        .from('portfolios')
        .select('*', { count: 'exact', head: true });

      if (countError) {
        throw new Error(`Erreur de comptage: ${countError.message}`);
      }

      setTotalCount(count || 0);

      // Charger les portfolios avec pagination
      const from = (currentPage - 1) * itemsPerPage;
      const to = from + itemsPerPage - 1;

      const { data, error } = await supabase
        .from('portfolios')
        .select('*')
        .order('updated_at', { ascending: false })
        .range(from, to);

      if (error) {
        throw new Error(`Erreur de chargement: ${error.message}`);
      }

      setPortfolios(data || []);
    } catch (error: unknown) {
      logger.error('Erreur lors du chargement des portfolios', error);
      showToast('error', 'Erreur lors du chargement des portfolios');
    } finally {
      setLoading(false);
    }
  }, [currentPage, showToast]);

  useEffect(() => {
    loadPortfolios();
  }, [loadPortfolios]);

  // Réinitialiser à la page 1 lors du changement de filtre/recherche
  useEffect(() => {
    setCurrentPage(1);
  }, [debouncedSearch, filterBy, sortBy]);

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
      logger.error('Erreur lors de la création du portfolio', error);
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
      logger.error('Erreur lors de la suppression', error);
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

  // Calcul du nombre total de pages
  const totalPages = Math.ceil(totalCount / itemsPerPage);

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
      <div className="min-h-screen bg-gradient-to-br from-neutral-50 via-brand-50/30 to-accent-50/20 dark:from-neutral-950 dark:via-neutral-900 dark:to-neutral-950">
      <nav className="bg-white/90 dark:bg-neutral-900/90 backdrop-blur-xl border-b border-neutral-200/60 dark:border-neutral-800/60 px-3 xs:px-4 sm:px-6 py-3 xs:py-4 sticky top-0 z-50 shadow-soft dark:shadow-neutral-900/50 transition-all duration-300">
        <div className="max-w-7xl mx-auto flex justify-between items-center gap-2 xs:gap-3">
          <Logo size="sm" showText={false} className="xs:hidden" />
          <Logo size="md" showText={true} className="hidden xs:flex" />
          <div className="flex items-center gap-2 xs:gap-3 sm:gap-4">
            <button
              onClick={toggleDarkMode}
              className="p-2.5 text-neutral-600 dark:text-neutral-300 hover:bg-gradient-to-br hover:from-neutral-100 hover:to-brand-50 dark:hover:from-neutral-800 dark:hover:to-neutral-700 rounded-xl transition-all duration-300 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:ring-offset-2 dark:focus:ring-offset-neutral-900 shadow-soft hover:shadow-medium"
              aria-label="Basculer le mode sombre"
            >
              {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 bg-neutral-100 dark:bg-neutral-800 rounded-xl">
              <div className="w-2 h-2 bg-accent-500 rounded-full animate-pulse"></div>
              <p className="text-sm font-medium text-neutral-600 dark:text-neutral-300">{user?.email}</p>
            </div>
            <button
              onClick={() => signOut()}
              className="flex items-center gap-2 px-4 py-2.5 text-neutral-600 dark:text-neutral-300 hover:text-white bg-neutral-100 dark:bg-neutral-800 hover:bg-gradient-to-r hover:from-amber-600 hover:to-amber-500 rounded-xl transition-all duration-300 text-sm font-medium shadow-soft hover:shadow-medium hover:scale-105 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 dark:focus:ring-offset-neutral-900"
              aria-label="Se déconnecter"
            >
              <LogOut className="w-4 h-4" />
              <span className="hidden sm:inline">Déconnexion</span>
            </button>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-3 xs:px-4 sm:px-6 py-6 xs:py-8 sm:py-12 lg:py-16">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 xs:gap-6 mb-6 xs:mb-8">
          <div className="space-y-1 xs:space-y-2">
            <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-5xl font-bold bg-gradient-to-r from-neutral-800 via-brand-700 to-neutral-800 dark:from-neutral-100 dark:via-brand-200 dark:to-neutral-100 bg-clip-text text-transparent mb-1 xs:mb-2">
              Mes Portfolios
            </h2>
            <p className="text-neutral-600 dark:text-neutral-400 text-sm xs:text-base sm:text-lg">Créez et gérez vos portfolios professionnels en toute simplicité</p>
          </div>
          <button
            onClick={createPortfolio}
            className="btn-primary w-full sm:w-auto group relative overflow-hidden"
            aria-label="Créer un nouveau portfolio"
          >
            <span className="relative z-10 flex items-center gap-2">
              <Plus className="w-5 h-5 group-hover:rotate-90 transition-transform duration-300" />
              <span>Nouveau Portfolio</span>
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-accent-600 to-brand-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </button>
        </div>

        {/* Barre de recherche et filtres */}
        {portfolios.length > 0 && (
          <div className="mb-8 space-y-4">
            <div className="flex flex-col sm:flex-row gap-4">
              {/* Recherche */}
              <div className="flex-1 relative group">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400 group-focus-within:text-brand-600 transition-colors duration-200" />
                <input
                  type="text"
                  placeholder="Rechercher un portfolio..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="input pl-12 pr-4 bg-white dark:bg-neutral-800/50 border-neutral-200 dark:border-neutral-700 focus:border-brand-500 dark:focus:border-brand-400 focus:ring-2 focus:ring-brand-500/20 dark:focus:ring-brand-400/20 shadow-soft hover:shadow-medium transition-all duration-200"
                  aria-label="Rechercher un portfolio"
                />
              </div>

              {/* Filtres */}
              <div className="flex gap-3">
                <div className="relative flex-1 sm:flex-none group">
                  <Filter className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400 group-focus-within:text-accent-600 transition-colors duration-200 pointer-events-none z-10" />
                  <select
                    value={filterBy}
                    onChange={(e) => setFilterBy(e.target.value as FilterOption)}
                    className="select pl-11 pr-10 bg-white dark:bg-neutral-800/50 border-neutral-200 dark:border-neutral-700 focus:border-accent-500 dark:focus:border-accent-400 focus:ring-2 focus:ring-accent-500/20 dark:focus:ring-accent-400/20 shadow-soft hover:shadow-medium transition-all duration-200 cursor-pointer"
                  >
                    <option value="all">Tous</option>
                    <option value="published">Publiés</option>
                    <option value="draft">Brouillons</option>
                  </select>
                </div>

                <div className="relative flex-1 sm:flex-none group">
                  <ArrowUpDown className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400 group-focus-within:text-brand-600 transition-colors duration-200 pointer-events-none z-10" />
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as SortOption)}
                    className="select pl-11 pr-10 bg-white dark:bg-neutral-800/50 border-neutral-200 dark:border-neutral-700 focus:border-brand-500 dark:focus:border-brand-400 focus:ring-2 focus:ring-brand-500/20 dark:focus:ring-brand-400/20 shadow-soft hover:shadow-medium transition-all duration-200 cursor-pointer"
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
              <p className="text-base text-neutral-600 dark:text-neutral-400">
                {filteredAndSortedPortfolios.length} portfolio{filteredAndSortedPortfolios.length > 1 ? 's' : ''} trouvé{filteredAndSortedPortfolios.length > 1 ? 's' : ''}
              </p>
            )}
          </div>
        )}

        {loading ? (
          <Loading text="Chargement de vos portfolios..." />
        ) : portfolios.length === 0 ? (
          <div className="text-center py-16 sm:py-24">
            <div className="w-28 h-28 sm:w-36 sm:h-36 bg-gradient-to-br from-brand-500 via-accent-500 to-brand-600 rounded-2xl flex items-center justify-center mx-auto mb-8 shadow-large relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
              <Plus className="w-14 h-14 sm:w-18 sm:h-18 text-white relative z-10 group-hover:rotate-90 transition-transform duration-300" />
            </div>
            <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold bg-gradient-to-r from-neutral-800 to-brand-700 dark:from-neutral-100 dark:to-brand-200 bg-clip-text text-transparent mb-3">
              Aucun portfolio
            </h3>
            <p className="text-neutral-600 dark:text-neutral-400 mb-8 text-base sm:text-lg max-w-md mx-auto">
              Créez votre premier portfolio professionnel en quelques minutes et commencez à impressionner vos clients
            </p>
            <button
              onClick={createPortfolio}
              className="btn-primary group relative overflow-hidden px-8 py-4 text-lg"
            >
              <span className="relative z-10 flex items-center gap-2">
                <Plus className="w-5 h-5 group-hover:rotate-90 transition-transform duration-300" />
                Créer mon premier portfolio
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-accent-600 to-brand-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </button>
          </div>
        ) : filteredAndSortedPortfolios.length === 0 ? (
          <div className="text-center py-16">
            <div className="w-24 h-24 bg-gradient-to-br from-neutral-100 to-brand-100 dark:from-neutral-800 dark:to-neutral-700 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-medium">
              <Search className="w-12 h-12 text-neutral-400 dark:text-neutral-500" />
            </div>
            <h3 className="text-xl sm:text-2xl font-bold text-neutral-900 dark:text-white mb-2">Aucun résultat</h3>
            <p className="text-neutral-600 dark:text-neutral-400 text-base">Aucun portfolio ne correspond à votre recherche. Essayez avec d'autres mots-clés.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 xs:gap-6 sm:gap-8">
            {filteredAndSortedPortfolios.map((portfolio) => (
              <div
                key={portfolio.id}
                className="group card card-interactive overflow-hidden hover:scale-[1.02] transition-all duration-300 bg-white dark:bg-neutral-800/50 border-2 border-neutral-200 dark:border-neutral-700 hover:border-brand-400/50 dark:hover:border-brand-500/50 shadow-medium hover:shadow-large"
              >
                <div className="h-56 bg-gradient-to-br from-brand-500 via-accent-500 to-brand-600 relative overflow-hidden">
                  {portfolio.hero_data.bgImage && (
                    <img
                      src={portfolio.hero_data.bgImage}
                      alt={portfolio.title}
                      className="w-full h-full object-cover opacity-70 group-hover:opacity-90 transition-all duration-500 group-hover:scale-110"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
                  <div className="absolute inset-0 flex items-center justify-center p-4">
                    <div className="text-white text-center">
                      <h3 className="text-2xl sm:text-3xl font-bold mb-2 line-clamp-1 drop-shadow-2xl">
                        {portfolio.profile_data.name}
                      </h3>
                      <p className="text-sm sm:text-base opacity-95 line-clamp-1 drop-shadow-lg font-medium">{portfolio.profile_data.role}</p>
                    </div>
                  </div>
                  {portfolio.is_published && (
                    <div className="absolute top-4 right-4 badge badge-success flex items-center gap-2 px-3 py-1.5 shadow-large backdrop-blur-sm bg-accent-500/90 dark:bg-accent-600/90">
                      <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                      <span className="text-xs font-semibold">Publié</span>
                    </div>
                  )}
                </div>

                <div className="p-6 space-y-4">
                  <div>
                    <h3 className="text-xl font-bold text-neutral-900 dark:text-white mb-2 line-clamp-1 group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors duration-200">{portfolio.title}</h3>
                    <p className="text-sm text-neutral-500 dark:text-neutral-400 truncate font-mono">{portfolio.slug}</p>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    <button
                      onClick={() => editPortfolio(portfolio)}
                      className="flex-1 min-w-[100px] xs:min-w-[120px] flex items-center justify-center gap-1.5 xs:gap-2 px-3 xs:px-4 py-2 xs:py-2.5 bg-gradient-to-r from-brand-500 to-brand-600 text-white font-semibold rounded-xl hover:from-brand-600 hover:to-brand-700 shadow-medium hover:shadow-large transform hover:scale-105 transition-all duration-200 text-xs xs:text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 focus:ring-offset-2"
                      aria-label="Éditer le portfolio"
                    >
                      <Edit className="w-3.5 h-3.5 xs:w-4 xs:h-4" />
                      <span className="hidden xs:inline">Éditer</span>
                    </button>
                    <button
                      onClick={() => setShowAnalytics(portfolio.id)}
                      className="px-4 py-2.5 bg-gradient-to-r from-accent-500 to-accent-600 text-white rounded-xl hover:from-accent-600 hover:to-accent-700 shadow-medium hover:shadow-large transform hover:scale-105 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-accent-500 focus:ring-offset-2"
                      title="Analytics"
                      aria-label="Voir les statistiques"
                    >
                      <BarChart3 className="w-4 h-4" />
                    </button>
                    {portfolio.is_published && (
                      <button 
                        className="px-4 py-2.5 bg-neutral-200 dark:bg-neutral-700 text-neutral-700 dark:text-neutral-200 rounded-xl hover:bg-neutral-300 dark:hover:bg-neutral-600 shadow-medium hover:shadow-large transform hover:scale-105 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-neutral-500 focus:ring-offset-2"
                        title="Voir le portfolio"
                        aria-label="Voir le portfolio publié"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </button>
                    )}
                    <button
                      onClick={() => exportPortfolioAsJSON(portfolio)}
                      className="px-4 py-2.5 bg-gradient-to-r from-accent-500 to-accent-600 text-white rounded-xl hover:from-accent-600 hover:to-accent-700 shadow-medium hover:shadow-large transform hover:scale-105 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-accent-500 focus:ring-offset-2"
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
                        } catch {
                          showToast('error', 'Erreur lors du partage');
                        }
                      }}
                      className="px-4 py-2.5 bg-gradient-to-r from-amber-500 to-amber-600 text-white rounded-xl hover:from-amber-600 hover:to-amber-700 shadow-medium hover:shadow-large transform hover:scale-105 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2"
                      title="Partager"
                      aria-label="Partager le portfolio"
                    >
                      <Share2 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => deletePortfolio(portfolio.id)}
                      className="px-4 py-2.5 bg-gradient-to-r from-red-500 to-red-600 text-white rounded-xl hover:from-red-600 hover:to-red-700 shadow-medium hover:shadow-large transform hover:scale-105 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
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

        {/* Pagination */}
        {!loading && portfolios.length > 0 && filteredAndSortedPortfolios.length > 0 && totalPages > 1 && (
            <div className="flex items-center justify-center gap-2 mt-8 pb-8">
              <button
                onClick={() => setCurrentPage((prev) => Math.max(1, prev - 1))}
                disabled={currentPage === 1}
                className="px-4 py-2 rounded-xl border-2 border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 hover:border-brand-500 dark:hover:border-brand-400 hover:bg-brand-50 dark:hover:bg-brand-900/20 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 flex items-center gap-2"
              >
                <ChevronLeft size={18} />
                Précédent
              </button>

              <div className="flex items-center gap-1">
                {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                  let pageNum: number;
                  if (totalPages <= 5) {
                    pageNum = i + 1;
                  } else if (currentPage <= 3) {
                    pageNum = i + 1;
                  } else if (currentPage >= totalPages - 2) {
                    pageNum = totalPages - 4 + i;
                  } else {
                    pageNum = currentPage - 2 + i;
                  }

                  return (
                    <button
                      key={pageNum}
                      onClick={() => setCurrentPage(pageNum)}
                      className={`px-4 py-2 rounded-xl font-semibold transition-all duration-200 ${
                        currentPage === pageNum
                          ? 'bg-gradient-to-r from-brand-500 to-accent-500 text-white shadow-medium'
                          : 'border-2 border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 hover:border-brand-500 dark:hover:border-brand-400 hover:bg-brand-50 dark:hover:bg-brand-900/20'
                      }`}
                    >
                      {pageNum}
                    </button>
                  );
                })}
              </div>

              <button
                onClick={() => setCurrentPage((prev) => Math.min(totalPages, prev + 1))}
                disabled={currentPage === totalPages}
                className="px-4 py-2 rounded-xl border-2 border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 hover:border-brand-500 dark:hover:border-brand-400 hover:bg-brand-50 dark:hover:bg-brand-900/20 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 flex items-center gap-2"
              >
                Suivant
                <ChevronRight size={18} />
              </button>
            </div>
          )}

        {/* Info de pagination */}
        {!loading && portfolios.length > 0 && filteredAndSortedPortfolios.length > 0 && totalPages > 1 && (
          <div className="text-center text-sm text-neutral-500 dark:text-neutral-400 mt-4 pb-4">
            Page {currentPage} sur {totalPages} • {totalCount} portfolio{totalCount > 1 ? 's' : ''} au total
          </div>
        )}

        {showAnalytics && (
          <div className="mt-8">
            <button
              onClick={() => setShowAnalytics(null)}
              className="mb-4 px-4 py-2 bg-neutral-100 dark:bg-neutral-700 text-neutral-700 dark:text-neutral-200 rounded-xl hover:bg-neutral-200 dark:hover:bg-neutral-600 transition font-semibold"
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
