import { useState, useEffect, useMemo, useCallback, useRef, lazy, Suspense } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { supabase, Portfolio } from '../../lib/supabase';
import { Plus, Edit, Trash2, ExternalLink, BarChart3, Search, ArrowUpDown, Moon, Sun, Download, Share2, Settings, HelpCircle, Home, LogOut, ChevronLeft, ChevronRight, X, Copy } from 'lucide-react';
import { SidebarIcon } from '../ui/SidebarIcon';
import { SidebarToggleIcon } from '../ui/SidebarToggleIcon';
import { PortfolioTemplate } from '../../data/templates';
import { Loading } from '../common/Loading';
import { useToast } from '../../contexts/ToastContext';
import { useDebounce } from '../../hooks/useDebounce';
import { useDarkMode } from '../../hooks/useDarkMode';
import { exportPortfolioAsJSON, sharePortfolio } from '../../utils/export';
import { useHistoryBlocker } from '../../hooks/useHistoryBlocker';
import { logger } from '../../lib/logger';
import { Settings as SettingsPage } from '../settings/Settings';
import { HelpGuide } from '../features/HelpGuide';

// Lazy loading des composants lourds
const Editor = lazy(() => import('../editor/EditorStudio').then(module => ({ default: module.EditorStudio })));
const TemplateSelector = lazy(() => import('../features/TemplateSelector').then(module => ({ default: module.TemplateSelector })));
const Analytics = lazy(() => import('../analytics/Analytics').then(module => ({ default: module.Analytics })));

type SortOption = 'newest' | 'oldest' | 'title-asc' | 'title-desc';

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
  const [showSettings, setShowSettings] = useState(false);
  const [showHelpGuide, setShowHelpGuide] = useState(false);
  const [portfolioToDelete, setPortfolioToDelete] = useState<string | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('newest');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalCount, setTotalCount] = useState(0);
  // État du sidebar (ouvert/fermé sur mobile)
  const [sidebarOpen, setSidebarOpen] = useState(() => {
    // Sur desktop, la sidebar est toujours ouverte
    if (typeof window !== 'undefined' && window.innerWidth >= 1024) {
      return true;
    }
    // Sur mobile, fermé par défaut
    return false;
  });

  // State pour suivre si on est en mode desktop
  const [isDesktop, setIsDesktop] = useState(() => {
    if (typeof window !== 'undefined') {
      return window.innerWidth >= 1024;
    }
    return false;
  });

  // Gérer le responsive - mettre à jour isDesktop et sidebarOpen quand la taille de l'écran change
  useEffect(() => {
    const handleResize = () => {
      if (typeof window !== 'undefined') {
        const desktop = window.innerWidth >= 1024;

        setIsDesktop(prevDesktop => {
          // Sidebar automatiquement ouverte sur desktop
          if (desktop) {
            setSidebarOpen(true);
          } else if (prevDesktop && !desktop) {
            // Transition desktop → mobile : fermer le sidebar
            setSidebarOpen(false);
          }
          return desktop;
        });
      }
    };

    // Vérifier la taille initiale
    if (typeof window !== 'undefined') {
      const desktop = window.innerWidth >= 1024;
      setIsDesktop(desktop);
      if (desktop) {
        setSidebarOpen(true);
      } else {
        setSidebarOpen(false);
      }
    }

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []); // Suppression de la dépendance isDesktop pour éviter les stale closures

  // État du sidebar collapsed/expanded (inspiré d'AfyaSearch)
  // true = collapsed (80px), false = expanded (260px)
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(() => {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('sidebarCollapsed');
      if (stored !== null) {
        return stored === 'true';
      }
      return false; // Par défaut, expanded sur desktop
    }
    return false;
  });

  // Sauvegarder l'état collapsed dans localStorage
  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('sidebarCollapsed', String(isSidebarCollapsed));
    }
  }, [isSidebarCollapsed]);

  const itemsPerPage = 12;
  const debouncedSearch = useDebounce(searchQuery, 300);

  // Bloquer le retour en arrière sur le Dashboard (page d'accueil)
  useHistoryBlocker(!showEditor && !showTemplateSelector && !showAnalytics && !showSettings);

  const loadPortfolios = useCallback(async () => {
    try {
      setLoading(true);

      // Vérifier que l'utilisateur est connecté AVANT toute requête
      const { data: userData, error: authError } = await supabase.auth.getUser();
      if (authError || !userData?.user?.id) {
        throw new Error('Utilisateur non authentifié');
      }

      const userId = userData.user.id;

      // Compter UNIQUEMENT les portfolios de l'utilisateur connecté avec filtres
      let countQuery = supabase
        .from('portfolios')
        .select('*', { count: 'exact', head: true })
        .eq('user_id', userId); // FILTRE CRITIQUE: Seulement les portfolios de l'utilisateur

      if (searchQuery) {
        countQuery = countQuery.ilike('title', `%${searchQuery}%`);
      }

      const { count, error: countError } = await countQuery;

      if (countError) {
        throw new Error(`Erreur de comptage: ${countError.message}`);
      }

      setTotalCount(count || 0);

      // Charger les portfolios avec pagination et filtres
      // IMPORTANT: Filtrer UNIQUEMENT les portfolios de l'utilisateur connecté
      const from = (currentPage - 1) * itemsPerPage;
      const to = from + itemsPerPage - 1;

      let query = supabase
        .from('portfolios')
        .select('*')
        .eq('user_id', userId); // FILTRE CRITIQUE: Seulement les portfolios de l'utilisateur

      if (searchQuery) {
        query = query.ilike('title', `%${searchQuery}%`);
      }

      // Appliquer le tri
      if (sortBy === 'newest') {
        query = query.order('created_at', { ascending: false });
      } else if (sortBy === 'oldest') {
        query = query.order('created_at', { ascending: true });
      } else if (sortBy === 'title-asc') {
        query = query.order('title', { ascending: true });
      } else if (sortBy === 'title-desc') {
        query = query.order('title', { ascending: false });
      } else {
        // Par défaut, trier par updated_at (plus récent en premier)
        query = query.order('updated_at', { ascending: false });
      }

      const { data, error } = await query.range(from, to);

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
  }, [currentPage, showToast, searchQuery, sortBy]);

  useEffect(() => {
    // Ne JAMAIS recharger si on est en train de supprimer
    // Cela empêche le portfolio de réapparaître après suppression
    if (isDeleting) {
      console.log('[LOAD] Rechargement bloqué - suppression en cours');
      return;
    }
    loadPortfolios();
  }, [loadPortfolios, isDeleting]);

  // Recharger les portfolios quand on revient de l'éditeur
  // Utiliser une ref pour suivre l'état précédent de showEditor
  const prevShowEditorRef = useRef(showEditor);
  useEffect(() => {
    // Détecter quand on revient de l'éditeur (showEditor passe de true à false)
    const wasInEditor = prevShowEditorRef.current === true;
    const justReturnedFromEditor = wasInEditor && showEditor === false && selectedPortfolio === null;

    prevShowEditorRef.current = showEditor;

    if (justReturnedFromEditor) {
      // Attendre un peu pour s'assurer que l'éditeur est complètement fermé et l'état mis à jour
      const timer = setTimeout(() => {
        if (!isDeleting) {
          console.log('[LOAD] Rechargement après retour de l\'éditeur');
          // Forcer le rechargement pour afficher les portfolios mis à jour
          loadPortfolios();
        }
      }, 400);
      return () => clearTimeout(timer);
    }
  }, [showEditor, selectedPortfolio, loadPortfolios, isDeleting]);

  // Supprimé : l'effet de reflow forcé causait des animations saccadées

  // Réinitialiser à la page 1 lors du changement de recherche/tri
  useEffect(() => {
    setCurrentPage(1);
  }, [debouncedSearch, sortBy]);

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
          socials: { linkedin: '#', twitter: '#', instagram: '#', facebook: '#', gmail: '#' },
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
    // Ouvrir la modal de confirmation
    setPortfolioToDelete(id);
  };

  const confirmDeletePortfolio = async () => {
    if (!portfolioToDelete) return;

    setIsDeleting(true);

    // Sauvegarder le portfolio avant suppression pour restauration si échec
    const portfolioBeingDeleted = portfolios.find(p => p.id === portfolioToDelete);

    try {
      // DIAGNOSTIC: Vérifier l'utilisateur actuel
      const { data: userData, error: userError } = await supabase.auth.getUser();
      if (userError || !userData?.user) {
        logger.error('Erreur: utilisateur non authentifié', userError);
        showToast('error', 'Vous devez être connecté pour supprimer un portfolio');
        setIsDeleting(false);
        setPortfolioToDelete(null);
        return;
      }

      console.log('[DELETE] User ID:', userData.user.id);
      console.log('[DELETE] Portfolio user_id:', portfolioBeingDeleted?.user_id);
      console.log('[DELETE] Portfolio is_published:', portfolioBeingDeleted?.is_published);

      // VÉRIFICATION CRITIQUE: S'assurer que l'utilisateur est bien le propriétaire
      if (portfolioBeingDeleted?.user_id !== userData.user.id) {
        console.error('[DELETE] ERREUR: L\'utilisateur n\'est pas le propriétaire du portfolio');
        logger.error('Tentative de suppression d\'un portfolio qui n\'appartient pas à l\'utilisateur', {
          userId: userData.user.id,
          portfolioUserId: portfolioBeingDeleted?.user_id,
          portfolioId: portfolioToDelete
        });
        showToast('error', 'Vous ne pouvez supprimer que vos propres portfolios.');
        setIsDeleting(false);
        setPortfolioToDelete(null);
        return;
      }

      // Supprimer le portfolio de la base de données
      const { error, data } = await supabase
        .from('portfolios')
        .delete()
        .eq('id', portfolioToDelete)
        .select(); // Utiliser select() pour vérifier ce qui a été supprimé

      console.log('[DELETE] Résultat Supabase:', { error, data, dataLength: data?.length });

      if (error) {
        console.error('[DELETE] ERREUR Supabase:', {
          code: error.code,
          message: error.message,
          details: error.details,
          hint: error.hint
        });
        logger.error('Erreur lors de la suppression', error);

        // Message d'erreur spécifique selon le code
        let errorMessage = `Erreur lors de la suppression: ${error.message}`;
        if (error.code === '42501') {
          errorMessage = 'Permission refusée. Vous ne pouvez supprimer que vos propres portfolios.';
        } else if (error.code === 'PGRST116') {
          errorMessage = 'Aucune ligne trouvée. Le portfolio a peut-être déjà été supprimé.';
        }

        showToast('error', errorMessage);
        setIsDeleting(false);
        setPortfolioToDelete(null);
        return;
      }

      // Vérifier que la suppression a réellement fonctionné
      // Si data est vide, vérifier si le portfolio existe encore
      if (!data || data.length === 0) {
        console.warn('[DELETE] Aucune donnée retournée - vérification si le portfolio existe encore');

        const { data: checkData, error: checkError } = await supabase
          .from('portfolios')
          .select('id')
          .eq('id', portfolioToDelete)
          .maybeSingle();

        console.log('[DELETE] Vérification existence:', { checkData, checkError });

        if (checkData) {
          // Le portfolio existe encore - la suppression a échoué silencieusement
          console.error('[DELETE] ÉCHEC: Le portfolio existe encore après la tentative de suppression');
          showToast('error', 'La suppression a échoué. Le portfolio existe encore dans la base de données.');
          setIsDeleting(false);
          setPortfolioToDelete(null);
          return;
        }
        // Si checkData est null, le portfolio n'existe plus - la suppression a réussi
        console.log('[DELETE] SUCCÈS: Le portfolio n\'existe plus');
      } else {
        console.log('[DELETE] SUCCÈS: Portfolio supprimé (data retourné)');
      }

      // Mettre à jour l'état local SEULEMENT si la suppression a réussi
      const updatedPortfolios = portfolios.filter((p) => p.id !== portfolioToDelete);
      setPortfolios(updatedPortfolios);

      // Mettre à jour le compteur total
      const newTotalCount = Math.max(0, totalCount - 1);
      setTotalCount(newTotalCount);

      // Réinitialiser la page si nécessaire
      const totalPagesAfterDelete = Math.ceil(newTotalCount / itemsPerPage);
      if (currentPage > totalPagesAfterDelete && totalPagesAfterDelete > 0) {
        setCurrentPage(totalPagesAfterDelete);
      }

      showToast('success', 'Portfolio supprimé avec succès');
      setPortfolioToDelete(null);

      // Attendre AVANT de réactiver le rechargement pour éviter les conflits
      // On attend assez longtemps pour que Supabase synchronise
      setTimeout(() => {
        setIsDeleting(false);
      }, 1000); // 1 seconde pour être sûr

    } catch (error: unknown) {
      console.error('[DELETE] Exception:', error);
      logger.error('Erreur lors de la suppression', error);
      showToast('error', 'Erreur lors de la suppression');
      setIsDeleting(false);
      setPortfolioToDelete(null);
    }
  };

  const cancelDeletePortfolio = () => {
    setPortfolioToDelete(null);
  };

  const duplicatePortfolio = async (portfolioId: string) => {
    try {
      // Récupérer le portfolio source
      const sourcePortfolio = portfolios.find(p => p.id === portfolioId);
      if (!sourcePortfolio) {
        showToast('error', 'Portfolio introuvable');
        return;
      }

      // Créer un nouveau slug unique avec timestamp
      const timestamp = Date.now();
      const baseSlug = sourcePortfolio.slug.replace(/-\d+$/, ''); // Retirer timestamp existant
      const newSlug = `${baseSlug}-${timestamp}`;

      // Créer un nouveau titre
      const newTitle = `${sourcePortfolio.title} (Copie)`;

      // Préparer les données du nouveau portfolio
      const newPortfolioData = {
        user_id: user?.id,
        slug: newSlug,
        title: newTitle,
        hero_data: sourcePortfolio.hero_data,
        profile_data: sourcePortfolio.profile_data,
        services: sourcePortfolio.services,
        skills: sourcePortfolio.skills,
        projects: sourcePortfolio.projects,
        experience: sourcePortfolio.experience,
        testimonials: sourcePortfolio.testimonials,
        blog_posts: sourcePortfolio.blog_posts,
        style_config: sourcePortfolio.style_config,
        is_published: false, // Les copies ne sont jamais publiées par défaut
      };

      // Insérer le nouveau portfolio
      const { data, error } = await supabase
        .from('portfolios')
        .insert([newPortfolioData])
        .select()
        .single();

      if (error) throw error;

      if (data) {
        // Ajouter le nouveau portfolio à la liste
        setPortfolios(prev => [data, ...prev]);
        setTotalCount(prev => prev + 1);

        showToast('success', `Portfolio dupliqué avec succès! 🎉`);
      }
    } catch (error: unknown) {
      console.error('Erreur lors de la duplication:', error);
      logger.error('Erreur duplication portfolio', error);
      showToast('error', 'Erreur lors de la duplication du portfolio');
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
  // NOTE: Le filtrage par statut et le tri sont faits côté serveur dans loadPortfolios
  // Mais la recherche dans les champs JSON (profile_data.name, profile_data.role) doit être faite côté client
  const filteredAndSortedPortfolios = useMemo(() => {
    let filtered = portfolios;

    // Recherche dans les champs JSON (non supportée facilement par Supabase)
    if (debouncedSearch) {
      const query = debouncedSearch.toLowerCase();
      filtered = filtered.filter(
        (p) =>
          p.title.toLowerCase().includes(query) ||
          (p.profile_data?.name?.toLowerCase().includes(query)) ||
          (p.profile_data?.role?.toLowerCase().includes(query)) ||
          p.slug.toLowerCase().includes(query)
      );
    }

    // Le filtrage par statut et le tri sont déjà faits côté serveur
    // On retourne directement les portfolios filtrés par la recherche
    return filtered;
  }, [portfolios, debouncedSearch]);

  // Calcul du nombre total de pages
  const totalPages = Math.ceil(totalCount / itemsPerPage);

  // Si on affiche les settings
  if (showSettings) {
    return <SettingsPage onBack={() => setShowSettings(false)} />;
  }

  if (showEditor && selectedPortfolio) {
    return (
      <Suspense fallback={<Loading fullScreen text="Chargement de l'éditeur..." />}>
        <Editor
          portfolio={selectedPortfolio}
          onBack={() => {
            setShowEditor(false);
            setSelectedPortfolio(null);
            // Forcer le rechargement immédiatement et aussi avec un délai pour s'assurer
            if (!isDeleting) {
              loadPortfolios();
            }
            // Rechargement supplémentaire après un court délai pour garantir la mise à jour
            setTimeout(() => {
              if (!isDeleting) {
                loadPortfolios();
              }
            }, 500);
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

      <div
        className="h-screen max-h-screen overflow-x-visible overflow-y-auto overscroll-none bg-white dark:bg-black relative flex"
        style={{
          overscrollBehavior: 'none',
          backdropFilter: 'none',
          WebkitBackdropFilter: 'none',
          filter: 'none',
          WebkitFilter: 'none'
        }}
      >
        {/* Overlay pour mobile - Cliquable pour fermer */}
        {/* Overlay - Toujours visible sur mobile quand sidebar ouvert */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 bg-black/60 z-[9998] lg:hidden transition-opacity duration-300 ease-out"
            style={{
              backdropFilter: 'none',
              WebkitBackdropFilter: 'none',
              filter: 'none',
              WebkitFilter: 'none',
              pointerEvents: 'auto',
              touchAction: 'manipulation',
            } as React.CSSProperties}
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              setSidebarOpen(false);
            }}
            aria-hidden="true"
          />
        )}

        {/* Sidebar - OVERLAY SUR MOBILE, STATIQUE SUR DESKTOP */}
        <aside
          className={`
            fixed lg:relative left-0 top-0 h-full
            ${isSidebarCollapsed ? 'w-20 lg:w-20' : 'w-72 lg:w-72'}
            border-r border-neutral-200 dark:border-neutral-800
            z-[9999]
            flex flex-col
            transition-transform duration-300 ease-out
            shadow-2xl lg:shadow-none
            overflow-y-auto overflow-x-hidden
            ${isDesktop ? 'translate-x-0' : (sidebarOpen ? 'translate-x-0' : '-translate-x-full')}
            ${!isDesktop && !sidebarOpen ? 'pointer-events-none' : 'pointer-events-auto'}
            no-blur-sidebar
          `}
          style={{
            backdropFilter: 'none',
            WebkitBackdropFilter: 'none',
            filter: 'none',
            WebkitFilter: 'none',
            backgroundColor: isDark ? '#000000' : '#FFFFFF',
            opacity: '1',
            willChange: 'transform',
            imageRendering: 'crisp-edges',
            WebkitFontSmoothing: 'antialiased',
            MozOsxFontSmoothing: 'grayscale',
            isolation: 'isolate',
            WebkitOverflowScrolling: 'touch',
            overscrollBehavior: 'contain',
          } as React.CSSProperties}
          aria-label="Navigation principale"
        >
          {/* Header avec Logo et Toggle - Section fixe non scrollable */}
          <div className="relative flex-shrink-0 z-[10001]">
            {/* Logo - Centré en haut avec tooltip */}
            <div className={`pt-5 pb-3 ${isSidebarCollapsed ? 'px-3' : 'px-4 sm:px-6'} flex items-center ${isSidebarCollapsed ? 'justify-center' : 'justify-between'} relative`}>
              <div className="relative group cursor-pointer flex-1">
                {isSidebarCollapsed ? (
                  // Mode collapsed : Logo icône seule avec GLOW EFFECT au hover
                  <div className="relative">
                    <img
                      src="/favicon.svg"
                      alt="SnapFolioo"
                      className="w-14 h-14 object-contain transition-all duration-300 hover:scale-110 hover:rotate-3"
                      style={{
                        imageRendering: 'crisp-edges',
                        filter: 'drop-shadow(0 0 0px rgba(37, 99, 235, 0))',
                        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
                      }}
                      width="56"
                      height="56"
                      onMouseEnter={(e) => {
                        e.currentTarget.style.filter = 'drop-shadow(0 0 12px rgba(37, 99, 235, 0.6))';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.filter = 'drop-shadow(0 0 0px rgba(37, 99, 235, 0))';
                      }}
                    />
                  </div>
                ) : (
                  // Mode expanded : Logo complet avec SUBTLE BOUNCE au toggle
                  <div className={`flex items-center gap-3 ${isSidebarCollapsed ? '' : 'animate-logo-entrance'} overflow-visible min-w-0 flex-1`}>
                    <img
                      src="/favicon.svg"
                      alt="SnapFolioo"
                      className="w-10 h-10 sm:w-11 sm:h-11 object-contain transition-all duration-300 hover:scale-110 hover:rotate-6"
                      style={{ imageRendering: 'crisp-edges' }}
                      width="44"
                      height="44"
                    />
                    <span className="text-base sm:text-lg font-bold text-neutral-900 dark:text-white whitespace-nowrap overflow-visible">
                      SnapFolioo
                    </span>
                  </div>
                )}
                {/* Tooltip au hover - Visible seulement en mode collapsed sur desktop */}
                {isSidebarCollapsed && (
                  <span className="hidden lg:block absolute left-full ml-2 top-1/2 -translate-y-1/2 px-2.5 py-1.5 bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 text-xs font-medium rounded-lg opacity-0 group-hover:opacity-100 transition-all duration-200 whitespace-nowrap pointer-events-none z-[10001] shadow-xl border border-neutral-700 dark:border-neutral-300">
                    SnapFolioo
                  </span>
                )}
              </div>

              {/* Bouton X - TOUJOURS VISIBLE SUR MOBILE */}
              <button
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setSidebarOpen(false);
                }}
                className="lg:hidden flex-shrink-0 w-11 h-11 flex items-center justify-center rounded-xl bg-white dark:bg-neutral-800 hover:bg-red-50 dark:hover:bg-red-900/20 active:bg-red-100 dark:active:bg-red-900/30 text-neutral-900 dark:text-white border-2 border-neutral-300 dark:border-neutral-600 hover:border-red-500 dark:hover:border-red-400 transition-all duration-150 active:scale-90 focus:outline-none focus:ring-2 focus:ring-red-500 shadow-xl"
                aria-label="Fermer le menu"
                type="button"
                style={{
                  pointerEvents: 'auto',
                  cursor: 'pointer',
                  touchAction: 'manipulation',
                  WebkitTapHighlightColor: 'rgba(239, 68, 68, 0.2)',
                  userSelect: 'none',
                  WebkitUserSelect: 'none',
                  position: 'relative',
                  zIndex: 10001,
                } as React.CSSProperties}
              >
                <X className="w-6 h-6" strokeWidth={3} />
              </button>
            </div>

            {/* Toggle Collapse/Expand - SOUS le logo */}
            <div className={`pb-3 ${isSidebarCollapsed ? 'px-3' : 'px-4 sm:px-6'} hidden lg:flex ${isSidebarCollapsed ? 'justify-center' : 'justify-start'}`}>
              <button
                onClick={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
                className={`${isSidebarCollapsed ? 'w-10 h-10' : 'w-full h-10 justify-start px-3'} flex items-center ${isSidebarCollapsed ? 'justify-center' : 'gap-2'} rounded-lg bg-neutral-100/80 dark:bg-neutral-900/80 hover:bg-neutral-200 dark:hover:bg-neutral-800 text-neutral-700 dark:text-neutral-300 hover:text-neutral-900 dark:hover:text-white transition-all duration-200 active:scale-95 focus:outline-none focus:ring-2 focus:ring-brand-500`}
                aria-label={isSidebarCollapsed ? "Étendre le menu" : "Réduire le menu"}
                title={isSidebarCollapsed ? "Étendre le menu" : "Réduire le menu"}
                type="button"
              >
                <SidebarToggleIcon
                  size={20}
                  isCollapsed={isSidebarCollapsed}
                  className="transition-transform duration-300"
                />
                {!isSidebarCollapsed && (
                  <span className="text-xs font-medium">Réduire</span>
                )}
              </button>
            </div>

            {/* Border separator */}
            <div className="border-b border-neutral-200/50 dark:border-neutral-800/50"></div>
          </div>

          {/* Section supérieure - Navigation (Home uniquement) */}
          <div className={`${isSidebarCollapsed ? 'px-3' : 'px-3 sm:px-4'} py-3 sm:py-4 flex flex-col gap-2 sm:gap-2.5 flex-shrink-0`}>
            {/* Bouton Home - SECONDARY STYLE (bg-neutral-100) */}
            <button
              onClick={() => {
                setSidebarOpen(false);
                setShowSettings(false);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className={`group relative ${isSidebarCollapsed ? 'w-12 h-12 justify-center mx-auto' : 'w-full justify-start px-3 sm:px-4 h-11 sm:h-12'} flex items-center rounded-xl bg-neutral-100 dark:bg-neutral-900 hover:bg-neutral-200 dark:hover:bg-neutral-800 active:bg-neutral-300 dark:active:bg-neutral-700 transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-brand-500 focus:ring-offset-2 focus:ring-offset-white dark:focus:ring-offset-black border border-neutral-200 dark:border-neutral-800`}
              aria-label="Accueil"
              title={isSidebarCollapsed ? "Accueil" : undefined}
              aria-current="page"
            >
              <Home className="w-5 h-5 text-neutral-900 dark:text-white flex-shrink-0 transition-transform duration-200 group-hover:scale-110" strokeWidth={2.5} />
              {!isSidebarCollapsed && (
                <span className="ml-2 sm:ml-3 text-xs sm:text-sm font-semibold text-neutral-900 dark:text-white whitespace-nowrap">Accueil</span>
              )}
              {/* Tooltip en mode collapsed - Desktop uniquement */}
              {isSidebarCollapsed && (
                <span className="hidden lg:block absolute left-full ml-2 top-1/2 -translate-y-1/2 px-2.5 py-1.5 bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 text-xs font-semibold rounded-lg opacity-0 group-hover:opacity-100 transition-all duration-200 whitespace-nowrap pointer-events-none z-[10001] shadow-xl border border-neutral-700 dark:border-neutral-300">
                  Accueil
                </span>
              )}
            </button>
          </div>

          {/* Section centrale - Action principale (Bouton +) */}
          <div className={`flex-1 flex items-center ${isSidebarCollapsed ? 'justify-center px-3' : 'justify-start px-3 sm:px-4'} py-3 sm:py-4 min-h-0 flex-shrink-0`}>
            <button
              onClick={() => {
                setSidebarOpen(false);
                createPortfolio();
              }}
              className={`group relative ${isSidebarCollapsed ? 'w-14 h-14 justify-center mx-auto' : 'w-full justify-start px-3 sm:px-4 h-11 sm:h-12'} flex items-center rounded-xl bg-brand-500 dark:bg-brand-500 hover:bg-brand-600 dark:hover:bg-brand-600 active:bg-brand-700 dark:active:bg-brand-700 transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-brand-500 focus:ring-offset-2 focus:ring-offset-white dark:focus:ring-offset-black shadow-sm hover:shadow-lg ${portfolios.length === 0 ? 'animate-pulse-subtle' : ''}`}
              aria-label="Nouveau Portfolio"
              title={isSidebarCollapsed ? "Créer un portfolio" : undefined}
            >
              <Plus className={`${isSidebarCollapsed ? 'w-7 h-7' : 'w-5 h-5'} text-white transition-all duration-300 group-hover:rotate-90 group-hover:scale-110 flex-shrink-0`} strokeWidth={isSidebarCollapsed ? 3 : 2.5} />
              {!isSidebarCollapsed && (
                <span className="ml-2 sm:ml-3 text-xs sm:text-sm font-semibold text-white whitespace-nowrap">Nouveau Portfolio</span>
              )}
              {/* Tooltip en mode collapsed - Desktop uniquement */}
              {isSidebarCollapsed && (
                <span className="hidden lg:block absolute left-full ml-2 top-1/2 -translate-y-1/2 px-2.5 py-1.5 bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 text-xs font-semibold rounded-lg opacity-0 group-hover:opacity-100 transition-all duration-200 whitespace-nowrap pointer-events-none z-[10001] shadow-xl border border-neutral-700 dark:border-neutral-300">
                  Nouveau Portfolio
                </span>
              )}
            </button>
          </div>

          {/* Section inférieure - Actions (Settings & Logout) */}
          <div className={`${isSidebarCollapsed ? 'px-3' : 'px-3 sm:px-4'} py-3 sm:py-4 flex flex-col gap-2 sm:gap-2.5 flex-shrink-0 mt-auto pb-4 sm:pb-6`}>
            {/* Bouton Settings - TERTIARY/GHOST STYLE (keep as is) */}
            <button
              onClick={() => {
                setSidebarOpen(false);
                setShowSettings(true);
              }}
              className={`group relative ${isSidebarCollapsed ? 'w-12 h-12 justify-center mx-auto' : 'w-full justify-start px-3 sm:px-4 h-11 sm:h-12'} flex items-center rounded-xl bg-neutral-100 dark:bg-black border border-neutral-200 dark:border-white/20 hover:bg-neutral-200 dark:hover:bg-neutral-900 hover:border-neutral-300 dark:hover:border-white/40 active:bg-neutral-300 dark:active:bg-neutral-800 active:border-neutral-400 dark:active:border-white/60 transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-brand-500 focus:ring-offset-2 focus:ring-offset-white dark:focus:ring-offset-black`}
              aria-label="Paramètres"
              title={isSidebarCollapsed ? "Paramètres" : undefined}
            >
              <Settings className="w-5 h-5 text-neutral-700 dark:text-white flex-shrink-0 transition-transform duration-300 group-hover:rotate-90" strokeWidth={2} />
              {!isSidebarCollapsed && (
                <span className="ml-2 sm:ml-3 text-xs sm:text-sm font-semibold text-neutral-700 dark:text-white whitespace-nowrap">Paramètres</span>
              )}
              {/* Tooltip en mode collapsed - Desktop uniquement */}
              {isSidebarCollapsed && (
                <span className="hidden lg:block absolute left-full ml-2 top-1/2 -translate-y-1/2 px-2.5 py-1.5 bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 text-xs font-semibold rounded-lg opacity-0 group-hover:opacity-100 transition-all duration-200 whitespace-nowrap pointer-events-none z-[10001] shadow-xl border border-neutral-700 dark:border-neutral-300">
                  Paramètres
                </span>
              )}
            </button>

            {/* Bouton Logout - DESTRUCTIVE STYLE (bg-red-500) */}
            <button
              onClick={() => setShowLogoutConfirm(true)}
              className={`group relative ${isSidebarCollapsed ? 'w-12 h-12 justify-center mx-auto' : 'w-full justify-start px-3 sm:px-4 h-11 sm:h-12'} flex items-center rounded-xl bg-red-500 dark:bg-red-600 hover:bg-red-600 dark:hover:bg-red-700 active:bg-red-700 dark:active:bg-red-800 transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 focus:ring-offset-white dark:focus:ring-offset-black shadow-sm hover:shadow-md`}
              aria-label="Déconnexion"
              title={isSidebarCollapsed ? "Déconnexion" : undefined}
            >
              <LogOut className={`${isSidebarCollapsed ? 'w-5 h-5' : 'w-5 h-5'} text-white flex-shrink-0 transition-transform duration-200 group-hover:translate-x-0.5`} strokeWidth={2} />
              {!isSidebarCollapsed && (
                <span className="ml-2 sm:ml-3 text-xs sm:text-sm font-semibold text-white whitespace-nowrap">Déconnexion</span>
              )}
              {/* Tooltip en mode collapsed */}
              {isSidebarCollapsed && (
                <span className="hidden lg:block absolute left-full ml-2 top-1/2 -translate-y-1/2 px-2.5 py-1.5 bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 text-xs font-semibold rounded-lg opacity-0 group-hover:opacity-100 transition-all duration-200 whitespace-nowrap pointer-events-none z-[10001] shadow-xl border border-neutral-700 dark:border-neutral-300">
                  Déconnexion
                </span>
              )}
            </button>

          </div>
        </aside>

        <div
          className={`flex-1 flex flex-col overflow-visible bg-white dark:bg-black transition-all duration-300 ease-out ${isSidebarCollapsed ? 'lg:ml-0' : 'lg:ml-0'} relative z-0`}
          style={{
            backdropFilter: 'none',
            WebkitBackdropFilter: 'none',
            filter: 'none',
            WebkitFilter: 'none',
            MozFilter: 'none'
          } as React.CSSProperties}
        >
          {/* NAVBAR */}
          <nav className="bg-white dark:bg-black border-b border-neutral-200 dark:border-neutral-900 px-3 xs:px-4 sm:px-6 py-3 z-30">
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-3">
                {/* Toggle Sidebar - MOBILE UNIQUEMENT */}
                <button
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    setSidebarOpen(prev => !prev);
                  }}
                  className="group relative lg:hidden p-2 text-neutral-700 dark:text-neutral-300 hover:text-neutral-900 dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-neutral-900 rounded-lg transition-all duration-200 active:scale-95 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:ring-offset-2 z-50"
                  aria-label={sidebarOpen ? "Fermer le menu" : "Ouvrir le menu"}
                  type="button"
                  style={{
                    pointerEvents: 'auto',
                    zIndex: 50,
                    touchAction: 'manipulation',
                    WebkitTapHighlightColor: 'transparent'
                  } as React.CSSProperties}
                >
                  <SidebarIcon
                    size={22}
                    strokeWidth={2.5}
                    isOpen={sidebarOpen}
                    className="text-neutral-900 dark:text-white transition-all duration-300"
                  />
                  {/* Tooltip */}
                  <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2.5 py-1.5 bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 text-xs font-medium rounded-lg opacity-0 group-hover:opacity-100 transition-all duration-200 whitespace-nowrap pointer-events-none z-[10001] shadow-xl border border-neutral-700 dark:border-neutral-300">
                    {sidebarOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
                  </span>
                </button>
                <h1 className="text-xl font-bold text-neutral-900 dark:text-white">SnapFolioo</h1>
              </div>
              <div className="flex items-center gap-2">
                {/* DARK MODE TOGGLE */}
                <button
                  onClick={toggleDarkMode}
                  className="group relative p-2 text-neutral-700 dark:text-neutral-300 hover:text-neutral-900 dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-neutral-900 rounded-lg transition-all duration-200 active:scale-95"
                  aria-label="Basculer le mode sombre"
                  type="button"
                >
                  {isDark ?
                    <Sun className="w-5 h-5 transition-transform duration-300 group-hover:rotate-45 group-hover:scale-110" /> :
                    <Moon className="w-5 h-5 transition-transform duration-300 group-hover:-rotate-12 group-hover:scale-110" />
                  }
                  {/* Tooltip */}
                  <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2.5 py-1.5 bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 text-xs font-medium rounded-lg opacity-0 group-hover:opacity-100 transition-all duration-200 whitespace-nowrap pointer-events-none z-[10001] shadow-xl border border-neutral-700 dark:border-neutral-300">
                    Basculer le mode sombre
                  </span>
                </button>
                {/* HELP BUTTON */}
                <button
                  onClick={() => setShowHelpGuide(true)}
                  className="group relative flex items-center gap-2 px-3 py-2 text-neutral-700 dark:text-neutral-300 hover:text-neutral-900 dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-neutral-900 rounded-lg transition-all duration-200 active:scale-95"
                  aria-label="Aide"
                >
                  <HelpCircle className="w-5 h-5 transition-transform duration-200 group-hover:scale-110 flex-shrink-0" />
                  <span className="text-sm font-medium hidden sm:inline">Aide</span>
                  {/* Tooltip */}
                  <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2.5 py-1.5 bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 text-xs font-medium rounded-lg opacity-0 group-hover:opacity-100 transition-all duration-200 whitespace-nowrap pointer-events-none z-[10001] shadow-xl border border-neutral-700 dark:border-neutral-300">
                    Guide d'aide
                  </span>
                </button>
                {user?.email && (
                  <div className="group relative hidden sm:flex items-center gap-2 px-3 py-1.5 bg-neutral-100 dark:bg-neutral-900 rounded-lg cursor-default">
                    <div className="w-2 h-2 bg-accent-500 rounded-full animate-pulse"></div>
                    <p className="text-sm font-medium text-neutral-700 dark:text-neutral-300 truncate max-w-[150px]">{user.email}</p>
                    {/* Tooltip avec email complet */}
                    <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2.5 py-1.5 bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 text-xs font-medium rounded-lg opacity-0 group-hover:opacity-100 transition-all duration-200 whitespace-nowrap pointer-events-none z-[10001] shadow-xl border border-neutral-700 dark:border-neutral-300">
                      {user.email}
                    </span>
                  </div>
                )}
              </div>
            </div>
          </nav>

          <div className="flex-1 overflow-y-auto overscroll-none bg-white dark:bg-black" style={{ overscrollBehavior: 'none' }}>
            <div className="min-h-full flex flex-col items-center justify-center px-4 py-12">
              <div className="w-full max-w-3xl mx-auto text-center space-y-8">
                {/* HEADER */}
                <div className="space-y-4 animate-fade-in">
                  <h1 className="text-3xl xs:text-4xl sm:text-5xl md:text-6xl font-bold leading-tight">
                    <span className="text-neutral-900 dark:text-white">Mes</span>{' '}
                    <span className="text-gradient-brand bg-gradient-to-r from-brand-500 via-brand-600 to-accent-500 bg-clip-text text-transparent animate-gradient">Portfolios</span>
                  </h1>

                  <p className="text-sm xs:text-base sm:text-lg leading-relaxed sm:leading-normal text-neutral-700 dark:text-neutral-300 max-w-xl mx-auto px-2">
                    Créez et gérez vos portfolios professionnels en toute simplicité
                  </p>
                </div>

                {/* SEARCH BAR */}
                <div className="w-full max-w-2xl mx-auto px-4">
                  <label htmlFor="portfolio-search" className="sr-only">
                    Rechercher un portfolio
                  </label>
                  <div className="relative group">
                    <Search className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-500 pointer-events-none z-10 transition-all duration-200 group-focus-within:text-brand-500 group-focus-within:scale-110" />
                    <input
                      id="portfolio-search"
                      type="text"
                      placeholder="Rechercher un portfolio..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full pl-10 sm:pl-12 pr-4 py-3.5 sm:py-3.5 text-base bg-neutral-50 dark:bg-neutral-900 border-2 border-neutral-200 dark:border-neutral-800 focus:border-brand-500 focus:outline-none rounded-xl transition-all duration-200 placeholder:text-neutral-400 dark:placeholder:text-neutral-500 text-neutral-900 dark:text-white hover:border-neutral-300 dark:hover:border-neutral-700 focus:ring-2 focus:ring-brand-500/20 min-h-[48px]"
                      aria-label="Rechercher un portfolio"
                      style={{ fontSize: '16px' }}
                    />
                  </div>
                </div>

                {/* CREATE BUTTON */}
                <div className="px-4">
                  <button
                    onClick={createPortfolio}
                    className="group relative w-full sm:w-auto px-6 sm:px-6 py-3.5 sm:py-3 bg-brand-500 hover:bg-brand-600 active:bg-brand-700 text-white text-base sm:text-sm font-semibold rounded-xl transition-all duration-200 hover:scale-105 active:scale-95 shadow-md hover:shadow-lg overflow-hidden min-h-[52px] sm:min-h-[44px] touch-manipulation"
                    aria-label="Créer un nouveau portfolio"
                    style={{ WebkitTapHighlightColor: 'transparent' }}
                  >
                    <span className="relative z-10 flex items-center gap-2.5 sm:gap-2 justify-center">
                      <Plus className="w-5 h-5 sm:w-4 sm:h-4 transition-transform duration-300 group-hover:rotate-90" strokeWidth={2.5} />
                      <span>Nouveau Portfolio</span>
                    </span>
                    {/* Ripple effect overlay */}
                    <span className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                  </button>
                </div>
              </div>
              {portfolios.length > 0 && (
                <div className="w-full max-w-4xl mx-auto mt-12 space-y-6 px-4">
                  {/* SORT */}
                  <div className="flex flex-col sm:flex-row gap-3 justify-center">
                    <div className="relative flex-1 sm:flex-none max-w-xs mx-auto sm:mx-0 group">
                      <ArrowUpDown className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-500 dark:text-neutral-500 pointer-events-none z-10 transition-all duration-200 group-focus-within:text-brand-500 group-hover:text-brand-500" />
                      <select
                        value={sortBy}
                        onChange={(e) => {
                          const newSort = e.target.value as SortOption;
                          setSortBy(newSort);
                          // Feedback visuel avec toast plus long
                          const sortLabels: Record<SortOption, string> = {
                            'newest': 'Plus récents',
                            'oldest': 'Plus anciens',
                            'title-asc': 'Titre (A-Z)',
                            'title-desc': 'Titre (Z-A)'
                          };
                          showToast('success', `Tri appliqué : ${sortLabels[newSort]}`, 2000);
                        }}
                        className="appearance-none w-full pl-10 pr-8 py-2.5 sm:py-2 bg-neutral-50 dark:bg-neutral-900 border-2 border-neutral-200 dark:border-neutral-800 rounded-xl text-sm font-medium text-neutral-700 dark:text-neutral-300 cursor-pointer transition-all duration-200 hover:border-brand-400 dark:hover:border-brand-500 focus:border-brand-500 dark:focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-500/20 min-h-[44px] active:scale-[0.98]"
                        aria-label="Trier les portfolios"
                      >
                        <option value="newest">Plus récents</option>
                        <option value="oldest">Plus anciens</option>
                        <option value="title-asc">Titre (A-Z)</option>
                        <option value="title-desc">Titre (Z-A)</option>
                      </select>
                      {/* Chevron custom pour meilleure UX */}
                      <ChevronRight className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400 dark:text-neutral-500 pointer-events-none z-10 transition-transform duration-200 group-hover:rotate-90" />
                    </div>
                  </div>

                  {debouncedSearch && (
                    <p className="text-center text-sm text-neutral-700 dark:text-neutral-300 animate-fade-in">
                      {filteredAndSortedPortfolios.length} portfolio{filteredAndSortedPortfolios.length > 1 ? 's' : ''} trouvé{filteredAndSortedPortfolios.length > 1 ? 's' : ''}
                    </p>
                  )}
                </div>
              )}

              {loading ? (
                <div className="w-full max-w-4xl mx-auto mt-16 px-4">
                  <Loading text="Chargement de vos portfolios..." />
                </div>
              ) : portfolios.length === 0 ? (
                <div className="w-full max-w-3xl mx-auto text-center mt-12 space-y-8 px-4 animate-fade-in">
                  {/* Emoji/Icon avec animation */}
                  <div className="inline-flex w-24 h-24 bg-gradient-to-br from-brand-500 via-brand-600 to-accent-500 rounded-3xl items-center justify-center shadow-brand-glow animate-float">
                    <span className="text-5xl">🎨</span>
                  </div>

                  {/* Heading avec personnalité */}
                  <div className="space-y-3">
                    <h3 className="text-2xl sm:text-3xl font-bold text-neutral-900 dark:text-white">
                      Prêt à créer quelque chose d'incroyable ?
                    </h3>
                    <p className="text-base sm:text-lg text-neutral-700 dark:text-neutral-300 max-w-xl mx-auto leading-relaxed">
                      Votre premier portfolio est à un clic. Choisissez un template qui vous ressemble et commencez à impressionner le monde.
                    </p>
                  </div>

                  {/* CTA amélioré */}
                  <button
                    onClick={createPortfolio}
                    className="group relative inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-brand-500 to-brand-600 hover:from-brand-600 hover:to-brand-700 text-white font-bold text-lg rounded-2xl shadow-brand-glow hover:shadow-xl transform hover:scale-105 active:scale-95 transition-all duration-300 overflow-hidden"
                    aria-label="Créer mon premier portfolio"
                  >
                    {/* Shimmer effect */}
                    <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/25 to-white/0 translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-1000"></div>
                    <Plus className="w-6 h-6 relative z-10" strokeWidth={3} />
                    <span className="relative z-10">Créer mon premier portfolio</span>
                  </button>

                  {/* Feature cards */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-12">
                    <div className="group p-5 rounded-2xl bg-gradient-to-br from-neutral-50 to-neutral-100 dark:from-neutral-900/50 dark:to-neutral-800/50 border border-neutral-200 dark:border-neutral-700 hover:border-brand-500 dark:hover:border-brand-400 transition-all hover:shadow-md">
                      <div className="w-14 h-14 bg-gradient-to-br from-brand-100 to-brand-200 dark:from-brand-900/40 dark:to-brand-800/40 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                        <span className="text-3xl">⚡</span>
                      </div>
                      <h4 className="font-bold text-neutral-900 dark:text-white mb-2">Rapide</h4>
                      <p className="text-sm text-neutral-600 dark:text-neutral-400">Créez votre portfolio en 15 minutes chrono</p>
                    </div>

                    <div className="group p-5 rounded-2xl bg-gradient-to-br from-neutral-50 to-neutral-100 dark:from-neutral-900/50 dark:to-neutral-800/50 border border-neutral-200 dark:border-neutral-700 hover:border-accent-500 dark:hover:border-accent-400 transition-all hover:shadow-md">
                      <div className="w-14 h-14 bg-gradient-to-br from-accent-100 to-accent-200 dark:from-accent-900/40 dark:to-accent-800/40 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                        <span className="text-3xl">🎯</span>
                      </div>
                      <h4 className="font-bold text-neutral-900 dark:text-white mb-2">Professionnel</h4>
                      <p className="text-sm text-neutral-600 dark:text-neutral-400">Templates conçus par des experts</p>
                    </div>

                    <div className="group p-5 rounded-2xl bg-gradient-to-br from-neutral-50 to-neutral-100 dark:from-neutral-900/50 dark:to-neutral-800/50 border border-neutral-200 dark:border-neutral-700 hover:border-success-500 dark:hover:border-success-400 transition-all hover:shadow-md">
                      <div className="w-14 h-14 bg-gradient-to-br from-success-100 to-success-200 dark:from-success-900/40 dark:to-success-800/40 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                        <span className="text-3xl">📱</span>
                      </div>
                      <h4 className="font-bold text-neutral-900 dark:text-white mb-2">Responsive</h4>
                      <p className="text-sm text-neutral-600 dark:text-neutral-400">Parfait sur mobile et desktop</p>
                    </div>
                  </div>
                </div>
              ) : filteredAndSortedPortfolios.length === 0 ? (
                <div className="text-center py-12 px-4 animate-fade-in">
                  <div className="w-16 h-16 bg-neutral-100 dark:bg-neutral-900 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <Search className="w-8 h-8 text-neutral-500" />
                  </div>
                  <h3 className="text-lg font-bold text-neutral-900 dark:text-white mb-2">Aucun résultat</h3>
                  <p className="text-neutral-700 dark:text-neutral-300 text-sm">Aucun portfolio ne correspond à votre recherche. Essayez avec d'autres mots-clés.</p>
                </div>
              ) : (
                <div className="w-full max-w-7xl mx-auto mt-12 px-4">
                  {/* PORTFOLIO CARDS */}
                  <div className="grid grid-cols-1 xs:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5 lg:gap-6 overflow-visible">
                    {filteredAndSortedPortfolios.map((portfolio, index) => (
                      <div
                        key={portfolio.id}
                        className="group card card-interactive overflow-visible will-change-transform hover:-translate-y-1.5 transition-all duration-300 bg-white dark:bg-neutral-900 border-2 border-neutral-200 dark:border-neutral-800 hover:border-brand-500 dark:hover:border-brand-400 rounded-2xl hover:shadow-xl shadow-md animate-card-entrance"
                        style={{
                          animationDelay: `${index * 50}ms`,
                          animationFillMode: 'backwards'
                        }}
                      >
                        {/* IMAGE */}
                        <div className="h-56 bg-gradient-to-br from-brand-500 via-accent-500 to-brand-600 relative overflow-hidden rounded-t-2xl">
                          {portfolio.hero_data.bgImage && (
                            <img
                              src={portfolio.hero_data.bgImage}
                              alt={portfolio.title}
                              className="w-full h-full object-cover opacity-75 group-hover:opacity-95 transition-all duration-500 group-hover:scale-110"
                              loading="lazy"
                              width="800"
                              height="600"
                              decoding="async"
                            />
                          )}
                          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-black/20"></div>
                          <div className="absolute inset-0 flex items-center justify-center p-4">
                            <div className="text-white text-center">
                              <h3 className="text-2xl sm:text-3xl font-bold mb-2 line-clamp-1 drop-shadow-2xl">
                                {portfolio.profile_data.name || 'Votre Nom'}
                              </h3>
                              <p className="text-sm sm:text-base opacity-95 line-clamp-1 drop-shadow-lg font-semibold">{portfolio.profile_data.role || 'Développeur'}</p>
                            </div>
                          </div>
                          {portfolio.is_published && (
                            <div className="absolute top-3 right-3 flex items-center gap-1.5 px-3 py-1.5 rounded-lg shadow-lg bg-emerald-500 dark:bg-emerald-600 border border-white/20">
                              <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                              <span className="text-xs font-semibold text-white">Publié</span>
                            </div>
                          )}
                        </div>

                        <div className="p-4 sm:p-5 md:p-6 space-y-4 sm:space-y-5 md:space-y-6 overflow-visible relative">
                          <div className="overflow-hidden">
                            <h3 className="text-base sm:text-lg lg:text-xl font-bold text-neutral-900 dark:text-white mb-1.5 line-clamp-1 group-hover:text-brand-500 dark:group-hover:text-brand-400 transition-colors duration-200">{portfolio.title}</h3>
                            <p className="text-xs text-neutral-500 dark:text-neutral-400 truncate font-mono bg-neutral-50 dark:bg-neutral-800 px-2 py-1 rounded-md inline-block">{portfolio.slug}</p>
                          </div>

                          {/* BUTTONS LAYOUT */}
                          <div className="flex flex-col gap-2.5 overflow-visible relative z-10">
                            {/* Première ligne: Éditer (pleine largeur) */}
                            <button
                              onClick={() => editPortfolio(portfolio)}
                              className="group/btn w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-brand-600 hover:bg-brand-700 dark:bg-brand-500 dark:hover:bg-brand-600 text-white font-semibold rounded-xl shadow-sm hover:shadow-md transform hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 focus:ring-offset-2"
                              aria-label="Éditer le portfolio"
                            >
                              <Edit className="w-4 h-4 flex-shrink-0 transition-transform duration-200 group-hover/btn:rotate-12" strokeWidth={2.5} />
                              <span>Éditer</span>
                            </button>

                            {/* Deuxième ligne: Actions en grille - 2x2 sur très petit mobile, 5 colonnes sur desktop */}
                            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 overflow-visible relative z-20">
                              {/* Analytics */}
                              <button
                                onClick={() => setShowAnalytics(portfolio.id)}
                                className="group/btn relative w-full aspect-square flex items-center justify-center bg-indigo-500 hover:bg-indigo-600 dark:bg-indigo-600 dark:hover:bg-indigo-700 text-white rounded-lg shadow-sm hover:shadow-md transform hover:scale-105 active:scale-95 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-1"
                                aria-label="Voir les statistiques"
                              >
                                <BarChart3 className="w-4 h-4 transition-transform duration-200 group-hover/btn:scale-110" strokeWidth={2.5} />
                                {/* Tooltip */}
                                <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2.5 py-1.5 bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 text-xs font-medium rounded-lg opacity-0 group-hover/btn:opacity-100 transition-all duration-200 whitespace-nowrap pointer-events-none z-[10001] shadow-xl border border-neutral-700 dark:border-neutral-300">
                                  Statistiques
                                </span>
                              </button>

                              {/* Voir (si publié) ou Download */}
                              {portfolio.is_published ? (
                                <button
                                  onClick={() => {
                                    const url = `/portfolio/${portfolio.slug}`;
                                    window.open(url, '_blank');
                                    showToast('success', 'Portfolio ouvert dans un nouvel onglet');
                                  }}
                                  className="group/btn relative w-full aspect-square flex items-center justify-center bg-slate-500 hover:bg-slate-600 dark:bg-slate-600 dark:hover:bg-slate-700 text-white rounded-lg shadow-sm hover:shadow-md transform hover:scale-105 active:scale-95 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-slate-500 focus:ring-offset-1"
                                  aria-label="Voir le portfolio publié"
                                >
                                  <ExternalLink className="w-4 h-4 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" strokeWidth={2.5} />
                                  {/* Tooltip */}
                                  <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2.5 py-1.5 bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 text-xs font-medium rounded-lg opacity-0 group-hover/btn:opacity-100 transition-all duration-200 whitespace-nowrap pointer-events-none z-[10001] shadow-xl border border-neutral-700 dark:border-neutral-300">
                                    Voir le portfolio
                                  </span>
                                </button>
                              ) : (
                                <button
                                  onClick={() => {
                                    try {
                                      exportPortfolioAsJSON(portfolio);
                                      showToast('success', 'Portfolio exporté en JSON avec succès !');
                                    } catch (error) {
                                      showToast('error', 'Erreur lors de l\'export JSON');
                                    }
                                  }}
                                  className="group/btn relative w-full aspect-square flex items-center justify-center bg-teal-500 hover:bg-teal-600 dark:bg-teal-600 dark:hover:bg-teal-700 text-white rounded-lg shadow-sm hover:shadow-md transform hover:scale-105 active:scale-95 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-offset-1"
                                  aria-label="Exporter le portfolio"
                                >
                                  <Download className="w-4 h-4 transition-transform duration-200 group-hover/btn:translate-y-0.5" strokeWidth={2.5} />
                                  {/* Tooltip */}
                                  <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2.5 py-1.5 bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 text-xs font-medium rounded-lg opacity-0 group-hover/btn:opacity-100 transition-all duration-200 whitespace-nowrap pointer-events-none z-[10001] shadow-xl border border-neutral-700 dark:border-neutral-300">
                                    Exporter en JSON
                                  </span>
                                </button>
                              )}

                              {/* Export JSON (toujours visible en 3e position) */}
                              {portfolio.is_published && (
                                <button
                                  onClick={() => {
                                    try {
                                      exportPortfolioAsJSON(portfolio);
                                      showToast('success', 'Portfolio exporté en JSON avec succès !');
                                    } catch (error) {
                                      showToast('error', 'Erreur lors de l\'export JSON');
                                    }
                                  }}
                                  className="group/btn relative w-full aspect-square flex items-center justify-center bg-teal-500 hover:bg-teal-600 dark:bg-teal-600 dark:hover:bg-teal-700 text-white rounded-lg shadow-sm hover:shadow-md transform hover:scale-105 active:scale-95 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-offset-1"
                                  aria-label="Exporter le portfolio"
                                >
                                  <Download className="w-4 h-4 transition-transform duration-200 group-hover/btn:translate-y-0.5" strokeWidth={2.5} />
                                  {/* Tooltip */}
                                  <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2.5 py-1.5 bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 text-xs font-medium rounded-lg opacity-0 group-hover/btn:opacity-100 transition-all duration-200 whitespace-nowrap pointer-events-none z-[10001] shadow-xl border border-neutral-700 dark:border-neutral-300">
                                    Exporter en JSON
                                  </span>
                                </button>
                              )}

                              {/* Partager */}
                              <button
                                onClick={async () => {
                                  try {
                                    await sharePortfolio(portfolio, window.location.origin);
                                    // Le toast est déjà géré dans sharePortfolio, mais on ajoute un feedback supplémentaire
                                    if (navigator.share) {
                                      showToast('success', 'Partage lancé !');
                                    } else {
                                      showToast('success', 'Lien copié dans le presse-papiers !');
                                    }
                                  } catch (error: any) {
                                    // Si l'utilisateur annule, on ne montre pas d'erreur
                                    if (error?.name !== 'AbortError') {
                                      showToast('error', 'Erreur lors du partage');
                                    }
                                  }
                                }}
                                className="group/btn relative w-full aspect-square flex items-center justify-center bg-amber-500 hover:bg-amber-600 dark:bg-amber-600 dark:hover:bg-amber-700 text-white rounded-lg shadow-sm hover:shadow-md transform hover:scale-105 active:scale-95 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-1"
                                aria-label="Partager le portfolio"
                              >
                                <Share2 className="w-4 h-4 transition-transform duration-200 group-hover/btn:scale-110" strokeWidth={2.5} />
                                {/* Tooltip */}
                                <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2.5 py-1.5 bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 text-xs font-medium rounded-lg opacity-0 group-hover/btn:opacity-100 transition-all duration-200 whitespace-nowrap pointer-events-none z-[10001] shadow-xl border border-neutral-700 dark:border-neutral-300">
                                  Partager
                                </span>
                              </button>

                              {/* Dupliquer */}
                              <button
                                onClick={() => duplicatePortfolio(portfolio.id)}
                                className="group/btn relative w-full aspect-square flex items-center justify-center bg-emerald-500 hover:bg-emerald-600 dark:bg-emerald-600 dark:hover:bg-emerald-700 text-white rounded-lg shadow-sm hover:shadow-md transform hover:scale-105 active:scale-95 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-1"
                                aria-label="Dupliquer le portfolio"
                              >
                                <Copy className="w-4 h-4 transition-transform duration-200 group-hover/btn:scale-110" strokeWidth={2.5} />
                                {/* Tooltip */}
                                <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2.5 py-1.5 bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 text-xs font-medium rounded-lg opacity-0 group-hover/btn:opacity-100 transition-all duration-200 whitespace-nowrap pointer-events-none z-[10001] shadow-xl border border-neutral-700 dark:border-neutral-300">
                                  Dupliquer
                                </span>
                              </button>

                              {/* Supprimer (seulement si propriétaire) */}
                              {user && portfolio.user_id === user.id && (
                                <button
                                  onClick={() => deletePortfolio(portfolio.id)}
                                  className="group/btn relative w-full aspect-square flex items-center justify-center bg-red-500 hover:bg-red-600 dark:bg-red-600 dark:hover:bg-red-700 text-white rounded-lg shadow-sm hover:shadow-md transform hover:scale-105 active:scale-95 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-1"
                                  aria-label="Supprimer le portfolio"
                                >
                                  <Trash2 className="w-4 h-4 transition-transform duration-200 group-hover/btn:scale-110" strokeWidth={2.5} />
                                  {/* Tooltip */}
                                  <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2.5 py-1.5 bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 text-xs font-medium rounded-lg opacity-0 group-hover/btn:opacity-100 transition-all duration-200 whitespace-nowrap pointer-events-none z-[10001] shadow-xl border border-neutral-700 dark:border-neutral-300">
                                    Supprimer
                                  </span>
                                </button>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* PAGINATION */}
              {!loading && portfolios.length > 0 && filteredAndSortedPortfolios.length > 0 && totalPages > 1 && (
                <div className="flex items-center justify-center gap-2 mt-8 pb-8 px-4">
                  <button
                    onClick={() => setCurrentPage((prev) => Math.max(1, prev - 1))}
                    disabled={currentPage === 1}
                    className="group px-3 py-2 rounded-lg border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 text-neutral-700 dark:text-neutral-300 hover:border-brand-500 hover:text-neutral-900 dark:hover:text-white disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 flex items-center gap-2 text-sm hover:scale-105 active:scale-95 disabled:hover:scale-100"
                  >
                    <ChevronLeft size={16} className="transition-transform duration-200 group-hover:-translate-x-0.5" />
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
                          className={`px-3 py-2 rounded-lg font-medium transition-all duration-200 text-sm hover:scale-105 active:scale-95 ${currentPage === pageNum
                            ? 'bg-brand-500 text-white shadow-md'
                            : 'border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 text-neutral-700 dark:text-neutral-300 hover:border-brand-500 hover:text-neutral-900 dark:hover:text-white'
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
                    className="group px-4 sm:px-3 py-3 sm:py-2 rounded-xl sm:rounded-lg border-2 sm:border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 text-neutral-700 dark:text-neutral-300 hover:border-brand-500 hover:text-neutral-900 dark:hover:text-white disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 flex items-center gap-2 text-base sm:text-sm hover:scale-105 active:scale-95 disabled:hover:scale-100 min-h-[48px] sm:min-h-[40px] touch-manipulation"
                    style={{ WebkitTapHighlightColor: 'transparent' }}
                  >
                    <span className="font-semibold">Suivant</span>
                    <ChevronRight size={18} className="hidden sm:block transition-transform duration-200 group-hover:translate-x-0.5" strokeWidth={2.5} />
                    <ChevronRight size={20} className="block sm:hidden transition-transform duration-200 group-hover:translate-x-0.5" strokeWidth={2.5} />
                  </button>
                </div>
              )}

              {/* Info de pagination */}
              {!loading && portfolios.length > 0 && filteredAndSortedPortfolios.length > 0 && totalPages > 1 && (
                <div className="text-center text-xs text-neutral-700 dark:text-neutral-300 mt-4 pb-4 px-4">
                  Page {currentPage} sur {totalPages} • {totalCount} portfolio{totalCount > 1 ? 's' : ''} au total
                </div>
              )}

              {showAnalytics && (
                <div className="mt-8 px-4">
                  <button
                    onClick={() => setShowAnalytics(null)}
                    className="mb-4 px-4 py-2 bg-neutral-100 dark:bg-neutral-800 text-neutral-900 dark:text-neutral-200 rounded-xl hover:bg-neutral-200 dark:hover:bg-neutral-700 transition-all duration-200 font-semibold hover:scale-105 active:scale-95"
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
        </div>
      </div>

      {/* MODAL */}
      {portfolioToDelete && (
        <div
          className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/60 animate-fade-in"
          style={{
            backdropFilter: 'none',
            WebkitBackdropFilter: 'none',
            filter: 'none',
            WebkitFilter: 'none',
            MozFilter: 'none'
          } as React.CSSProperties}
          onClick={cancelDeletePortfolio}
        >
          <div
            className="bg-white dark:bg-neutral-900 rounded-2xl shadow-2xl max-w-md w-full p-6 border border-neutral-200 dark:border-neutral-800 animate-modal-entrance"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Icône d'avertissement */}
            <div className="flex items-center justify-center w-16 h-16 mx-auto mb-4 rounded-full bg-neutral-100 dark:bg-neutral-800 border-2 border-neutral-200 dark:border-neutral-700 animate-pulse-subtle">
              <Trash2 className="w-8 h-8 text-neutral-700 dark:text-neutral-300" strokeWidth={2} />
            </div>

            {/* Titre */}
            <h3 className="text-xl font-bold text-center text-neutral-900 dark:text-white mb-2">
              Supprimer le portfolio
            </h3>

            {/* Message */}
            <p className="text-center text-neutral-700 dark:text-neutral-300 mb-6">
              Êtes-vous sûr de vouloir supprimer ce portfolio ? Cette action est irréversible.
            </p>

            {/* BUTTONS */}
            <div className="flex gap-3">
              <button
                onClick={cancelDeletePortfolio}
                className="flex-1 px-4 py-3 rounded-xl border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 font-semibold hover:bg-neutral-50 dark:hover:bg-neutral-700 transition-all duration-200 hover:scale-105 active:scale-95 focus:outline-none focus:ring-2 focus:ring-neutral-500 focus:ring-offset-2"
              >
                Annuler
              </button>
              <button
                onClick={confirmDeletePortfolio}
                className="flex-1 px-4 py-3 rounded-xl bg-neutral-900 dark:bg-neutral-100 text-white dark:text-neutral-900 font-semibold hover:bg-neutral-800 dark:hover:bg-neutral-200 shadow-lg hover:shadow-xl transform hover:scale-105 active:scale-95 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-neutral-500 focus:ring-offset-2"
              >
                Supprimer
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Help Guide Modal */}
      {showHelpGuide && (
        <HelpGuide
          portfolio={selectedPortfolio || undefined}
          onClose={() => setShowHelpGuide(false)}
        />
      )}

      {/* LOGOUT CONFIRMATION MODAL */}
      {showLogoutConfirm && (
        <div
          className="fixed inset-0 z-[10000] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fade-in"
          onClick={() => setShowLogoutConfirm(false)}
        >
          <div
            className="bg-white dark:bg-neutral-900 rounded-3xl shadow-2xl max-w-md w-full p-8 border-2 border-neutral-200 dark:border-neutral-800 animate-modal-entrance"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Icône de déconnexion avec animation */}
            <div className="flex items-center justify-center w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-br from-red-50 to-orange-50 dark:from-red-950/40 dark:to-orange-950/40 border-2 border-red-200 dark:border-red-800 animate-pulse-subtle">
              <LogOut className="w-10 h-10 text-red-600 dark:text-red-400" strokeWidth={2.5} />
            </div>

            {/* Titre */}
            <h3 className="text-2xl font-black text-center text-neutral-900 dark:text-white mb-3">
              Se déconnecter ?
            </h3>

            {/* Message */}
            <p className="text-center text-neutral-600 dark:text-neutral-300 mb-8 leading-relaxed text-base">
              Êtes-vous sûr de vouloir vous déconnecter de votre compte ?
            </p>

            {/* BUTTONS */}
            <div className="flex gap-3">
              <button
                onClick={() => setShowLogoutConfirm(false)}
                className="flex-1 px-5 py-3.5 rounded-xl border-2 border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 font-bold hover:bg-neutral-50 dark:hover:bg-neutral-700 transition-all duration-200 hover:scale-105 active:scale-95 focus:outline-none focus:ring-2 focus:ring-neutral-500 focus:ring-offset-2 shadow-sm hover:shadow-md"
              >
                Annuler
              </button>
              <button
                onClick={() => {
                  setShowLogoutConfirm(false);
                  signOut();
                }}
                className="flex-1 px-5 py-3.5 rounded-xl bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white font-bold shadow-lg shadow-red-600/40 hover:shadow-xl hover:shadow-red-600/50 transform hover:scale-105 active:scale-95 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
              >
                Me déconnecter
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
