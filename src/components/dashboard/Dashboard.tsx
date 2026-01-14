import React, { useState, useEffect, useMemo, useCallback, useRef, lazy, Suspense } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { supabase, Portfolio, Resume, Banner } from '../../lib/supabase';
import { Plus, Edit, Trash2, ExternalLink, BarChart3, Search, ArrowUpDown, Moon, Sun, Download, Share2, Settings, HelpCircle, Home, LogOut, ChevronLeft, ChevronRight, X, Copy, FileText, Clock, Briefcase, GraduationCap, Image as ImageIcon, LayoutGrid, List } from 'lucide-react';
import { SidebarIcon } from '../ui/SidebarIcon';
import { SidebarToggleIcon } from '../ui/SidebarToggleIcon';
import { PortfolioTemplate } from '../../data/templates';
import { Loading } from '../common/Loading';
import { LanguageSwitcher } from '../common/LanguageSwitcher';
import { useToast } from '../../contexts/ToastContext';
import { useLanguage } from '../../contexts/LanguageContext';
import { useDebounce } from '../../hooks/useDebounce';
import { useDarkMode } from '../../hooks/useDarkMode';
import { exportPortfolioAsJSON, sharePortfolio } from '../../utils/export';
import { getLogoPath } from '../../utils/logo';
import { useHistoryBlocker } from '../../hooks/useHistoryBlocker';
import { logger } from '../../lib/logger';
import { Settings as SettingsPage } from '../settings/Settings';
import { HelpGuide } from '../features/HelpGuide';
import { AutoTooltip } from '../ui/AutoTooltip';
import { ResumeTemplate } from '../../data/resumeTemplates';
import { BannerTemplate } from '../../data/bannerTemplates';
import { SEO } from '../common/SEO';
import { useDashboardStats } from '../../hooks/useDashboardStats';
import { DashboardStatsComponent } from './DashboardStats';
import { RecentActivityComponent } from './RecentActivity';
import { QuickActions } from './QuickActions';
import { ResumeService } from '../../services/resume.service';

// Lazy loading des composants lourds
const Editor = lazy(() => import('../editor/EditorStudio').then(module => ({ default: module.EditorStudio })));
const TemplateSelector = lazy(() => import('../features/TemplateSelector').then(module => ({ default: module.TemplateSelector })));
const Analytics = lazy(() => import('../analytics/Analytics').then(module => ({ default: module.Analytics })));
const ResumeEditor = lazy(() => import('../resume/ResumeEditorEnhanced').then(module => ({ default: module.ResumeEditorEnhanced })));
const ResumeTemplateSelector = lazy(() => import('../resume/ResumeTemplateSelector').then(module => ({ default: module.ResumeTemplateSelector })));
const ResumeDashboard = lazy(() => import('../resume/ResumeDashboard').then(module => ({ default: module.ResumeDashboard })));
const ResumeWizard = lazy(() => import('../resume/wizard/ResumeWizard').then(module => ({ default: module.ResumeWizard })));
const BannerEditor = lazy(() => import('../banner_new/BannerEditor').then(module => ({ default: module.BannerEditor })));
const BannerTemplateSelector = lazy(() => import('../banner_new/BannerTemplateSelector').then(module => ({ default: module.BannerTemplateSelector })));

type SortOption = 'newest' | 'oldest' | 'title-asc' | 'title-desc';

export function Dashboard() {
  const { user, signOut } = useAuth();
  const { isDark, toggle: toggleDarkMode } = useDarkMode();
  const { showToast } = useToast();
  const { t, language } = useLanguage();
  const [portfolios, setPortfolios] = useState<Portfolio[]>([]);
  const [resumes, setResumes] = useState<Resume[]>([]);
  const [banners, setBanners] = useState<Banner[]>([]);
  const [loading, setLoading] = useState(true);
  
  // Utiliser le hook de statistiques du dashboard
  const dashboardStats = useDashboardStats();
  const [selectedPortfolio, setSelectedPortfolio] = useState<Portfolio | null>(null);
  const [selectedResume, setSelectedResume] = useState<Resume | null>(null);
  const [selectedBanner, setSelectedBanner] = useState<Banner | null>(null);
  const [showEditor, setShowEditor] = useState(false);
  const [showResumeEditor, setShowResumeEditor] = useState(false);
  const [showResumeWizard, setShowResumeWizard] = useState(false);
  const [showBannerEditor, setShowBannerEditor] = useState(false);
  const [showTemplateSelector, setShowTemplateSelector] = useState(false);
  const [showResumeTemplateSelector, setShowResumeTemplateSelector] = useState(false);
  const [showBannerTemplateSelector, setShowBannerTemplateSelector] = useState(false);
  const [showAnalytics, setShowAnalytics] = useState<string | null>(null);
  const [showSettings, setShowSettings] = useState(false);
  const [showHelpGuide, setShowHelpGuide] = useState(false);
  const [portfolioToDelete, setPortfolioToDelete] = useState<string | null>(null);
  const [resumeToDelete, setResumeToDelete] = useState<string | null>(null);
  const [bannerToDelete, setBannerToDelete] = useState<string | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
  const [activeTab, setActiveTab] = useState<'portfolios' | 'resumes' | 'banners' | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('newest');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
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
  useHistoryBlocker(!showEditor && !showResumeEditor && !showBannerEditor && !showTemplateSelector && !showResumeTemplateSelector && !showBannerTemplateSelector && !showAnalytics && !showSettings);

  const loadPortfolios = useCallback(async () => {
    // Si l'utilisateur n'est pas encore chargé, on ne fait rien
    if (!user?.id) return;
    
    try {
      setLoading(true);

      const userId = user.id;

      // Charger les portfolios avec pagination et filtres en UNE SEULE REQUÊTE
      // IMPORTANT: Filtrer UNIQUEMENT les portfolios de l'utilisateur connecté
      const from = (currentPage - 1) * itemsPerPage;
      const to = from + itemsPerPage - 1;

      let query = supabase
        .from('portfolios')
        .select('*', { count: 'exact' }) // Récupère le total ET les données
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

      const { data, count, error } = await query.range(from, to);

      if (error) {
        throw new Error(`Erreur de chargement: ${error.message}`);
      }

      setTotalCount(count || 0);
      setPortfolios(data || []);
    } catch (error: unknown) {
      // Vérifier si c'est une erreur réseau
      const isNetworkError = error instanceof TypeError && 
        (error.message.includes('NetworkError') || error.message.includes('fetch'));
      
      // Vérifier si c'est une erreur Supabase
      const isSupabaseError = error && typeof error === 'object' && 'code' in error;
      const supabaseError = isSupabaseError ? error as { code?: string; message?: string } : null;
      
      const errorMessage = error instanceof Error ? error.message : 
                          supabaseError?.message || 
                          (typeof error === 'string' ? error : 'Erreur inconnue');
      const errorCode = supabaseError?.code;

      // Gérer les erreurs de table manquante (improbable pour portfolios mais par sécurité)
      if (errorCode === '42P01' || errorCode === 'PGRST205' || 
          errorMessage.includes('does not exist') || 
          errorMessage.includes('Could not find the table') ||
          (errorMessage.includes('table') && errorMessage.includes('not found'))) {
        logger.info('Table portfolios n\'existe pas encore');
        setPortfolios([]);
        setTotalCount(0);
        return;
      }

      // Les erreurs réseau temporaires ne doivent pas perturber l'utilisateur
      if (isNetworkError) {
        logger.debug('Erreur réseau temporaire lors du chargement des portfolios', {
          message: errorMessage,
          type: error instanceof Error ? error.constructor.name : typeof error
        });
        setPortfolios([]);
        setTotalCount(0);
        return;
      }
      
      // Logger l'erreur avec plus de détails
      logger.error('Erreur lors du chargement des portfolios', {
        message: errorMessage,
        code: errorCode,
        error: error instanceof Error ? {
          name: error.name,
          message: error.message,
          stack: error.stack
        } : error
      });
      
      // Ne pas afficher de toast pour les erreurs de réseau
      if (!isNetworkError && !errorMessage.includes('NetworkError') && !errorMessage.includes('fetch')) {
        showToast('error', 'Erreur lors du chargement des portfolios');
      }
      
      // Initialiser avec un tableau vide pour éviter les erreurs dans l'UI
      setPortfolios([]);
      setTotalCount(0);
    } finally {
      setLoading(false);
    }
  }, [currentPage, showToast, searchQuery, sortBy, user?.id]);

  useEffect(() => {
    // Ne JAMAIS recharger si on est en train de supprimer
    // Cela empêche le portfolio de réapparaître après suppression
    if (isDeleting) {
      logger.debug('[LOAD] Rechargement bloqué - suppression en cours');
      return;
    }
    loadPortfolios();
  }, [loadPortfolios, isDeleting]);

  // Recharger les portfolios quand on revient de l'éditeur
  const loadResumes = useCallback(async () => {
    if (!user?.id) return;
    
    try {
      const userId = user.id;

      const { data, error } = await supabase
        .from('resumes')
        .select('*')
        .eq('user_id', userId)
        .order('updated_at', { ascending: false })
        .limit(50); // Sécurité: limiter à 50 CVs pour l'instant

      if (error) {
        // Si la table n'existe pas (code 42P01), initialiser un tableau vide
        if (error.code === '42P01' || error.message?.includes('does not exist')) {
          logger.info('Table resumes n\'existe pas encore, initialisation avec un tableau vide');
          setResumes([]);
          return;
        }
        throw error;
      }
      
      setResumes(data || []);
    } catch (error: unknown) {
      const errorMessage = error instanceof Error ? error.message : 'Erreur inconnue';
      
      // Ne pas afficher d'erreur si c'est juste une table manquante
      if (errorMessage.includes('does not exist') || errorMessage.includes('42P01')) {
        logger.info('Table resumes n\'existe pas encore');
        setResumes([]);
        return;
      }
      
      logger.error('Erreur lors du chargement des CVs', error);
      
      // Ne pas afficher de toast pour les erreurs de réseau temporaires
      if (!errorMessage.includes('NetworkError') && !errorMessage.includes('fetch')) {
        showToast('error', 'Erreur lors du chargement des CVs');
      }
      
      // Initialiser avec un tableau vide pour éviter les erreurs dans l'UI
      setResumes([]);
    }
  }, [showToast, user?.id]);

  const loadBanners = useCallback(async () => {
    if (!user?.id) {
      logger.warn('Tentative de chargement des bannières sans authentification');
      return;
    }

    try {
      const userId = user.id;

      const { data, error } = await supabase
        .from('banners')
        .select('*')
        .eq('user_id', userId)
        .order('updated_at', { ascending: false });

      if (error) {
        // Gérer les erreurs de table inexistante
        if (error.code === '42P01' || error.code === 'PGRST205' || 
            error.message?.includes('does not exist') || 
            error.message?.includes('Could not find the table')) {
          logger.info('Table banners n\'existe pas encore, initialisation avec un tableau vide');
          setBanners([]);
          return;
        }
        // Gérer les erreurs de permission
        if (error.code === '42501' || error.code === 'PGRST301') {
          logger.error('Erreur de permission lors du chargement des bannières', { error });
          showToast('error', 'Vous n\'avez pas les permissions nécessaires');
          setBanners([]);
          return;
        }
        throw error;
      }
      
      // Valider et nettoyer les données reçues
      const validatedBanners = (data || []).map((banner: Banner) => ({
        ...banner,
        title: banner.title || 'Sans titre',
        data: banner.data || {},
        style_config: banner.style_config || {},
      }));
      
      setBanners(validatedBanners);
      logger.info('Bannières chargées avec succès', { count: validatedBanners.length });
    } catch (error: unknown) {
      // Vérifier si c'est une erreur réseau
      const isNetworkError = error instanceof TypeError && 
        (error.message?.includes('NetworkError') || error.message?.includes('fetch'));
      
      // Vérifier si c'est une erreur Supabase avec un code
      const isSupabaseError = error && typeof error === 'object' && 'code' in error;
      const supabaseError = isSupabaseError ? error as { code?: string; message?: string } : null;
      
      const errorMessage = error instanceof Error ? error.message : 
                          supabaseError?.message || 'Erreur inconnue';
      const errorCode = supabaseError?.code;

      // Gérer les erreurs de table manquante (codes Supabase ou messages spécifiques)
      if (errorCode === '42P01' || errorCode === 'PGRST205' || 
          errorMessage.includes('does not exist') || 
          errorMessage.includes('Could not find the table') ||
          (errorMessage.includes('table') && errorMessage.includes('not found'))) {
        logger.info('Table banners n\'existe pas encore');
        setBanners([]);
        return;
      }

      // Les erreurs réseau lors de la tentative d'accès à une table inexistante sont normales
      // On les traite comme une table manquante plutôt qu'une erreur
      if (isNetworkError) {
        logger.debug('Erreur réseau lors du chargement des bannières (table probablement inexistante)', error);
        setBanners([]);
        return;
      }

      // Pour toutes les autres erreurs, logger et initialiser avec un tableau vide
      logger.error('Erreur lors du chargement des bannières', { 
        error, 
        errorMessage,
        errorCode 
      });
      
      // Ne pas afficher de toast pour les erreurs réseau silencieuses
      if (!isNetworkError) {
        showToast('error', `Erreur lors du chargement des bannières: ${errorMessage}`);
      }
      
      setBanners([]);
    }
  }, [showToast, user?.id]);

  useEffect(() => {
    if (user) {
      loadPortfolios();
      loadResumes();
      loadBanners();
    }
  }, [user, loadPortfolios, loadResumes, loadBanners]);

  const createResumeFromTemplate = async (template?: ResumeTemplate) => {
    try {
      const templateData = template?.data || {
        title: 'Mon CV',
        template_id: 'modern-classic',
        personal_info: {
          first_name: user?.email?.split('@')[0] || 'Prénom',
          last_name: 'Nom',
          email: user?.email || '',
          phone: '',
        },
        professional_summary: '',
        experience: [],
        education: [],
        skills: [],
        languages: [],
        style_config: {
          template: 'modern-classic',
          primary_color: '#2563eb',
          font_head: 'Inter',
          font_body: 'Inter',
          spacing: 'normal',
          photo_style: 'round',
        },
      };

      const { data, error } = await supabase
        .from('resumes')
        .insert([{
          user_id: user?.id,
          title: templateData.title,
          template_id: templateData.template_id,
          personal_info: templateData.personal_info,
          professional_summary: templateData.professional_summary || null,
          experience: templateData.experience || [],
          education: templateData.education || [],
          skills: templateData.skills || [],
          languages: templateData.languages || [],
          certifications: templateData.certifications || [],
          projects: templateData.projects || [],
          interests: templateData.interests || [],
          resume_references: templateData.resume_references || [],
          style_config: templateData.style_config,
        }])
        .select()
        .single();

      if (error) throw error;
      if (data) {
        setResumes([data, ...resumes]);
        setSelectedResume(data);
        // Start Wizard instead of Editor for new resumes
        setShowResumeWizard(true);
        setShowResumeTemplateSelector(false);
        showToast('success', 'CV créé avec succès !');
      }
    } catch (error: unknown) {
      logger.error('Erreur lors de la création du CV', error);
      showToast('error', 'Erreur lors de la création du CV');
    }
  };

  const createResume = () => {
    setShowResumeTemplateSelector(true);
  };

  const handleDuplicateResume = async (resumeId: string) => {
    if (!user) return;
    try {
      setLoading(true);
      const result = await ResumeService.duplicateResume(user.id, resumeId);
      if (result.error) throw result.error;
      if (result.data) {
        // Cast explicite car ResumeWithAnalytics est compatible avec Resume
        setResumes(prev => [result.data as unknown as Resume, ...prev]);
        showToast('success', 'CV dupliqué avec succès');
      }
    } catch (error) {
      logger.error('Error duplicating resume:', error);
      showToast('error', 'Erreur lors de la duplication du CV');
    } finally {
      setLoading(false);
    }
  };

  const deleteResume = async (id: string) => {
    setResumeToDelete(id);
  };

  const confirmDeleteResume = async () => {
    if (!resumeToDelete) return;
    try {
      setIsDeleting(true);
      const { error } = await supabase
        .from('resumes')
        .delete()
        .eq('id', resumeToDelete);

      if (error) throw error;

      setResumes(resumes.filter(r => r.id !== resumeToDelete));
      setResumeToDelete(null);
      showToast('success', 'CV supprimé avec succès');
      loadResumes();
    } catch (error: unknown) {
      logger.error('Erreur lors de la suppression du CV', error);
      showToast('error', 'Erreur lors de la suppression du CV');
    } finally {
      setIsDeleting(false);
    }
  };

  const cancelDeleteResume = () => {
    setResumeToDelete(null);
  };

  const createBannerFromTemplate = async (template?: BannerTemplate) => {
    try {
      const templateData = template?.data || {
        title: 'Ma Bannière',
        template_id: 'linkedin-modern',
        data: {
          name: 'ZOubeir ibrahima Amed',
          role: 'Votre Poste',
          tagline: 'Votre tagline professionnelle',
          contact: {
            email: user?.email || '',
          },
          socials: {},
        },
        style_config: {
          background_color: '#0a66c2',
          primary_color: '#ffffff',
          secondary_color: '#e9ecef',
          font_head: 'Inter',
          font_body: 'Inter',
          overlay_opacity: 0.2,
          gradient_direction: 'diagonal',
        },
      };

      const { data, error } = await supabase
        .from('banners')
        .insert([{
          user_id: user?.id,
          title: templateData.title,
          template_id: templateData.template_id,
          data: templateData.data,
          style_config: templateData.style_config,
        }])
        .select()
        .single();

      if (error) throw error;
      if (data) {
        setBanners([data, ...banners]);
        setSelectedBanner(data);
        setShowBannerEditor(true);
        setShowBannerTemplateSelector(false);
        showToast('success', 'Bannière créée avec succès !');
      }
    } catch (error: unknown) {
      logger.error('Erreur lors de la création de la bannière', error);
      showToast('error', 'Erreur lors de la création de la bannière');
    }
  };

  const createBanner = () => {
    setShowBannerTemplateSelector(true);
  };

  const deleteBanner = async (id: string) => {
    setBannerToDelete(id);
  };

  const confirmDeleteBanner = async () => {
    if (!bannerToDelete) return;
    try {
      setIsDeleting(true);
      const { error } = await supabase
        .from('banners')
        .delete()
        .eq('id', bannerToDelete);

      if (error) throw error;

      setBanners(banners.filter(b => b.id !== bannerToDelete));
      setBannerToDelete(null);
      showToast('success', 'Bannière supprimée avec succès');
      loadBanners();
    } catch (error: unknown) {
      logger.error('Erreur lors de la suppression de la bannière', error);
      showToast('error', 'Erreur lors de la suppression de la bannière');
    } finally {
      setIsDeleting(false);
    }
  };

  const cancelDeleteBanner = () => {
    setBannerToDelete(null);
  };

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
          logger.debug('[LOAD] Rechargement après retour de l\'éditeur');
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

      logger.debug('[DELETE] User ID:', userData.user.id);
      logger.debug('[DELETE] Portfolio user_id:', portfolioBeingDeleted?.user_id);
      logger.debug('[DELETE] Portfolio is_published:', portfolioBeingDeleted?.is_published);

      // VÉRIFICATION CRITIQUE: S'assurer que l'utilisateur est bien le propriétaire
      if (portfolioBeingDeleted?.user_id !== userData.user.id) {
        logger.error('[DELETE] ERREUR: L\'utilisateur n\'est pas le propriétaire du portfolio');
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

      logger.debug('[DELETE] Résultat Supabase:', { error, data, dataLength: data?.length });

      if (error) {
        logger.error('[DELETE] ERREUR Supabase:', {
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
        logger.warn('[DELETE] Aucune donnée retournée - vérification si le portfolio existe encore');

        const { data: checkData, error: checkError } = await supabase
          .from('portfolios')
          .select('id')
          .eq('id', portfolioToDelete)
          .maybeSingle();

        logger.debug('[DELETE] Vérification existence:', { checkData, checkError });

        if (checkData) {
          // Le portfolio existe encore - la suppression a échoué silencieusement
          logger.error('[DELETE] ÉCHEC: Le portfolio existe encore après la tentative de suppression');
          showToast('error', 'La suppression a échoué. Le portfolio existe encore dans la base de données.');
          setIsDeleting(false);
          setPortfolioToDelete(null);
          return;
        }
        // Si checkData est null, le portfolio n'existe plus - la suppression a réussi
        logger.debug('[DELETE] SUCCÈS: Le portfolio n\'existe plus');
      } else {
        logger.debug('[DELETE] SUCCÈS: Portfolio supprimé (data retourné)');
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
      logger.error('[DELETE] Exception:', error);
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
      logger.error('Erreur lors de la duplication:', error);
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

  // Calculer si on a des résultats pour l'onglet actif
  const hasNoSearchResults = useMemo(() => {
    if (activeTab === 'portfolios') {
      return filteredAndSortedPortfolios.length === 0;
    } else if (activeTab === 'resumes') {
      return resumes.filter(r => !debouncedSearch || r.title.toLowerCase().includes(debouncedSearch.toLowerCase())).length === 0;
    } else {
      return banners.filter(b => !debouncedSearch || b.title.toLowerCase().includes(debouncedSearch.toLowerCase())).length === 0;
    }
  }, [activeTab, filteredAndSortedPortfolios, resumes, banners, debouncedSearch]);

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

  if (showResumeWizard && selectedResume) {
    return (
      <Suspense fallback={<Loading fullScreen text="Chargement de l'assistant..." />}>
        <ResumeWizard
          initialData={selectedResume}
          onCancel={() => {
            setShowResumeWizard(false);
            setSelectedResume(null);
            loadResumes();
          }}
          onComplete={async (completedResume) => {
            // Save final state
            try {
               await ResumeService.updateResume(completedResume.id, completedResume.user_id, completedResume);
               setResumes(resumes.map(r => r.id === completedResume.id ? completedResume : r));
               setSelectedResume(completedResume);
               setShowResumeWizard(false);
               setShowResumeEditor(true); // Switch to full editor
            } catch (err) {
               console.error(err);
               showToast('error', 'Erreur de sauvegarde');
            }
          }}
        />
      </Suspense>
    );
  }

  if (showResumeEditor && selectedResume) {
    return (
      <Suspense fallback={<Loading fullScreen text="Chargement de l'éditeur de CV..." />}>
        <ResumeEditor
          resume={selectedResume}
          onBack={() => {
            setShowResumeEditor(false);
            setSelectedResume(null);
            loadResumes();
          }}
          onUpdate={(updatedResume) => {
            setResumes(resumes.map(r => r.id === updatedResume.id ? updatedResume : r));
            setSelectedResume(updatedResume);
          }}
        />
      </Suspense>
    );
  }

  if (showBannerEditor && selectedBanner) {
    return (
      <Suspense fallback={<Loading fullScreen text="Chargement de l'éditeur de bannière..." />}>
        <BannerEditor
          banner={selectedBanner}
          onBack={() => {
            setShowBannerEditor(false);
            setSelectedBanner(null);
            loadBanners();
          }}
          onUpdate={(updatedBanner) => {
            setBanners(banners.map(b => b.id === updatedBanner.id ? updatedBanner : b));
            setSelectedBanner(updatedBanner);
          }}
        />
      </Suspense>
    );
  }

  // Type helper pour éviter le narrowing TypeScript dans les ternaires imbriqués
  type TabType = 'portfolios' | 'resumes' | 'banners' | 'all';
  const tab: TabType = activeTab;

  return (
    <>
      <SEO 
        title="Tableau de Bord" 
        description="Gérez vos portfolios, CVs et bannières depuis votre espace personnel SnapFolioo."
        url="https://snapfolioo.com/dashboard"
      />
      {showTemplateSelector && (
        <Suspense fallback={<Loading fullScreen text="Chargement des templates..." />}>
          <TemplateSelector
            onSelect={createPortfolioFromTemplate}
            onClose={() => setShowTemplateSelector(false)}
          />
        </Suspense>
      )}

      {showResumeTemplateSelector && (
        <Suspense fallback={<Loading fullScreen text="Chargement des modèles de CV..." />}>
          <ResumeTemplateSelector
            onSelect={createResumeFromTemplate}
            onClose={() => setShowResumeTemplateSelector(false)}
          />
        </Suspense>
      )}

      {showBannerTemplateSelector && (
        <Suspense fallback={<Loading fullScreen text="Chargement des templates de bannières..." />}>
          <BannerTemplateSelector
            onSelect={createBannerFromTemplate}
            onClose={() => setShowBannerTemplateSelector(false)}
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
                {isSidebarCollapsed ? (
                <AutoTooltip content="SnapFolioo" preferredPosition="right" className="flex-1 flex justify-center">
                  <div className="cursor-pointer">
                    <img
                      src={getLogoPath(isDark)}
                      alt="SnapFolioo"
                      className="w-14 h-14 object-contain transition-all duration-300 hover:scale-110 hover:rotate-3"
                      style={{
                        imageRendering: 'crisp-edges',
                        filter: 'drop-shadow(0 0 0px rgba(37, 99, 235, 0))',
                        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
                      }}
                      width="56"
                      height="56"
                      loading="eager"
                      onMouseEnter={(e) => {
                        e.currentTarget.style.filter = 'drop-shadow(0 0 12px rgba(37, 99, 235, 0.6))';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.filter = 'drop-shadow(0 0 0px rgba(37, 99, 235, 0))';
                      }}
                    />
                  </div>
                </AutoTooltip>
                ) : (
                  <div className={`flex items-center gap-3 ${isSidebarCollapsed ? '' : 'animate-logo-entrance'} overflow-visible min-w-0 flex-1`}>
                    <img
                      src={getLogoPath(isDark)}
                      alt="SnapFolioo"
                      className="w-10 h-10 sm:w-11 sm:h-11 object-contain transition-all duration-300 hover:scale-110 hover:rotate-6"
                      style={{ imageRendering: 'crisp-edges' }}
                      width="44"
                      height="44"
                      loading="eager"
                    />
                    <span className="text-base sm:text-lg font-bold text-neutral-900 dark:text-white whitespace-nowrap overflow-visible">
                      SnapFolioo
                    </span>
                  </div>
                )}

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

          {/* Section Navigation - Liens principaux */}
          <div className={`${isSidebarCollapsed ? 'px-3' : 'px-3 sm:px-4'} py-3 sm:py-4 flex flex-col gap-2 sm:gap-2.5 flex-shrink-0`}>
            {/* Bouton Accueil */}
            {isSidebarCollapsed ? (
              <AutoTooltip content={t('nav.home')} preferredPosition="right" className="w-full">
                <button
                  onClick={() => {
                    setSidebarOpen(false);
                    setShowSettings(false);
                    setActiveTab('all');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className={`w-12 h-12 justify-center mx-auto flex items-center rounded-xl transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-brand-500 focus:ring-offset-2 border ${
                    activeTab === 'all' && !showSettings
                      ? 'bg-brand-100 dark:bg-brand-900/30 border-brand-500 text-brand-600 dark:text-brand-400'
                      : 'bg-neutral-100 dark:bg-neutral-900 hover:bg-neutral-200 dark:hover:bg-neutral-800 border-neutral-200 dark:border-neutral-800'
                  }`}
                  aria-label={t('nav.home')}
                  aria-current={activeTab === 'all' && !showSettings ? 'page' : undefined}
                >
                  <Home className="w-5 h-5 flex-shrink-0 transition-transform duration-200 hover:scale-110" strokeWidth={2.5} />
                </button>
              </AutoTooltip>
            ) : (
              <button
                onClick={() => {
                  setSidebarOpen(false);
                  setShowSettings(false);
                  setActiveTab('all');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`w-full justify-start px-3 sm:px-4 h-11 sm:h-12 flex items-center rounded-xl transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-brand-500 focus:ring-offset-2 border ${
                  activeTab === 'all' && !showSettings
                    ? 'bg-brand-100 dark:bg-brand-900/30 border-brand-500 text-brand-600 dark:text-brand-400'
                    : 'bg-neutral-100 dark:bg-neutral-900 hover:bg-neutral-200 dark:hover:bg-neutral-800 border-neutral-200 dark:border-neutral-800'
                }`}
                aria-label={t('nav.home')}
                aria-current={activeTab === 'all' && !showSettings ? 'page' : undefined}
              >
                <Home className={`w-5 h-5 flex-shrink-0 transition-transform duration-200 hover:scale-110 ${activeTab === 'all' && !showSettings ? 'text-brand-600 dark:text-brand-400' : 'text-neutral-900 dark:text-white'}`} strokeWidth={2.5} />
                <span className={`ml-2 sm:ml-3 text-xs sm:text-sm font-semibold whitespace-nowrap ${activeTab === 'all' && !showSettings ? 'text-brand-600 dark:text-brand-400' : 'text-neutral-900 dark:text-white'}`}>{t('nav.home')}</span>
              </button>
            )}

            {/* Bouton Mes Portfolios */}
            {isSidebarCollapsed ? (
              <AutoTooltip content={t('nav.portfolios')} preferredPosition="right" className="w-full">
                <button
                  onClick={() => {
                    setSidebarOpen(false);
                    setShowSettings(false);
                    setActiveTab('portfolios');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className={`w-12 h-12 justify-center mx-auto flex items-center rounded-xl transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-brand-500 focus:ring-offset-2 border ${
                    activeTab === 'portfolios'
                      ? 'bg-purple-100 dark:bg-purple-900/30 border-purple-500 text-purple-600 dark:text-purple-400'
                      : 'bg-neutral-100 dark:bg-neutral-900 hover:bg-neutral-200 dark:hover:bg-neutral-800 border-neutral-200 dark:border-neutral-800'
                  }`}
                  aria-label={t('nav.portfolios')}
                >
                  <Briefcase className="w-5 h-5 flex-shrink-0 transition-transform duration-200 hover:scale-110" strokeWidth={2} />
                </button>
              </AutoTooltip>
            ) : (
              <button
                onClick={() => {
                  setSidebarOpen(false);
                  setShowSettings(false);
                  setActiveTab('portfolios');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`w-full justify-start px-3 sm:px-4 h-11 sm:h-12 flex items-center rounded-xl transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-brand-500 focus:ring-offset-2 border ${
                  activeTab === 'portfolios'
                    ? 'bg-purple-100 dark:bg-purple-900/30 border-purple-500 text-purple-600 dark:text-purple-400'
                    : 'bg-neutral-100 dark:bg-neutral-900 hover:bg-neutral-200 dark:hover:bg-neutral-800 border-neutral-200 dark:border-neutral-800'
                }`}
                aria-label={t('nav.portfolios')}
              >
                <Briefcase className={`w-5 h-5 flex-shrink-0 transition-transform duration-200 hover:scale-110 ${activeTab === 'portfolios' ? 'text-purple-600 dark:text-purple-400' : 'text-neutral-900 dark:text-white'}`} strokeWidth={2} />
                <span className={`ml-2 sm:ml-3 text-xs sm:text-sm font-semibold whitespace-nowrap ${activeTab === 'portfolios' ? 'text-purple-600 dark:text-purple-400' : 'text-neutral-900 dark:text-white'}`}>{t('nav.portfolios')}</span>
              </button>
            )}

            {/* Bouton Mes CVs */}
            {isSidebarCollapsed ? (
              <AutoTooltip content={t('nav.resumes')} preferredPosition="right" className="w-full">
                <button
                  onClick={() => {
                    setSidebarOpen(false);
                    setShowSettings(false);
                    setActiveTab('resumes');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className={`w-12 h-12 justify-center mx-auto flex items-center rounded-xl transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-brand-500 focus:ring-offset-2 border ${
                    activeTab === 'resumes'
                      ? 'bg-blue-100 dark:bg-blue-900/30 border-blue-500 text-blue-600 dark:text-blue-400'
                      : 'bg-neutral-100 dark:bg-neutral-900 hover:bg-neutral-200 dark:hover:bg-neutral-800 border-neutral-200 dark:border-neutral-800'
                  }`}
                  aria-label={t('nav.resumes')}
                >
                  <FileText className="w-5 h-5 flex-shrink-0 transition-transform duration-200 hover:scale-110" strokeWidth={2} />
                </button>
              </AutoTooltip>
            ) : (
              <button
                onClick={() => {
                  setSidebarOpen(false);
                  setShowSettings(false);
                  setActiveTab('resumes');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`w-full justify-start px-3 sm:px-4 h-11 sm:h-12 flex items-center rounded-xl transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-brand-500 focus:ring-offset-2 border ${
                  activeTab === 'resumes'
                    ? 'bg-blue-100 dark:bg-blue-900/30 border-blue-500 text-blue-600 dark:text-blue-400'
                    : 'bg-neutral-100 dark:bg-neutral-900 hover:bg-neutral-200 dark:hover:bg-neutral-800 border-neutral-200 dark:border-neutral-800'
                }`}
                aria-label={t('nav.resumes')}
              >
                <FileText className={`w-5 h-5 flex-shrink-0 transition-transform duration-200 hover:scale-110 ${activeTab === 'resumes' ? 'text-blue-600 dark:text-blue-400' : 'text-neutral-900 dark:text-white'}`} strokeWidth={2} />
                <span className={`ml-2 sm:ml-3 text-xs sm:text-sm font-semibold whitespace-nowrap ${activeTab === 'resumes' ? 'text-blue-600 dark:text-blue-400' : 'text-neutral-900 dark:text-white'}`}>{t('nav.resumes')}</span>
              </button>
            )}

            {/* Bouton Mes Bannières */}
            {isSidebarCollapsed ? (
              <AutoTooltip content={t('nav.banners')} preferredPosition="right" className="w-full">
                <button
                  onClick={() => {
                    setSidebarOpen(false);
                    setShowSettings(false);
                    setActiveTab('banners');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className={`w-12 h-12 justify-center mx-auto flex items-center rounded-xl transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-brand-500 focus:ring-offset-2 border ${
                    activeTab === 'banners'
                      ? 'bg-emerald-100 dark:bg-emerald-900/30 border-emerald-500 text-emerald-600 dark:text-emerald-400'
                      : 'bg-neutral-100 dark:bg-neutral-900 hover:bg-neutral-200 dark:hover:bg-neutral-800 border-neutral-200 dark:border-neutral-800'
                  }`}
                  aria-label={t('nav.banners')}
                >
                  <ImageIcon className="w-5 h-5 flex-shrink-0 transition-transform duration-200 hover:scale-110" strokeWidth={2} />
                </button>
              </AutoTooltip>
            ) : (
              <button
                onClick={() => {
                  setSidebarOpen(false);
                  setShowSettings(false);
                  setActiveTab('banners');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`w-full justify-start px-3 sm:px-4 h-11 sm:h-12 flex items-center rounded-xl transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-brand-500 focus:ring-offset-2 border ${
                  activeTab === 'banners'
                    ? 'bg-emerald-100 dark:bg-emerald-900/30 border-emerald-500 text-emerald-600 dark:text-emerald-400'
                    : 'bg-neutral-100 dark:bg-neutral-900 hover:bg-neutral-200 dark:hover:bg-neutral-800 border-neutral-200 dark:border-neutral-800'
                }`}
                aria-label={t('nav.banners')}
              >
                <ImageIcon className={`w-5 h-5 flex-shrink-0 transition-transform duration-200 hover:scale-110 ${activeTab === 'banners' ? 'text-emerald-600 dark:text-emerald-400' : 'text-neutral-900 dark:text-white'}`} strokeWidth={2} />
                <span className={`ml-2 sm:ml-3 text-xs sm:text-sm font-semibold whitespace-nowrap ${activeTab === 'banners' ? 'text-emerald-600 dark:text-emerald-400' : 'text-neutral-900 dark:text-white'}`}>{t('nav.banners')}</span>
              </button>
            )}
          </div>

          {/* Séparateur */}
          <div className={`${isSidebarCollapsed ? 'px-3' : 'px-4'}`}>
            <div className="border-b border-neutral-200/50 dark:border-neutral-800/50"></div>
          </div>

          {/* Section centrale - Action principale contextuelle */}
          <div className={`${isSidebarCollapsed ? 'px-3' : 'px-3 sm:px-4'} py-4 flex-shrink-0`}>
            {isSidebarCollapsed ? (
              <AutoTooltip 
                content={
                  activeTab === 'resumes' ? t('nav.newResume') : 
                  activeTab === 'banners' ? t('nav.newBanner') : 
                  t('nav.newPortfolio')
                } 
                preferredPosition="right" 
                className="w-full flex justify-center"
              >
                <button
                  onClick={() => {
                    setSidebarOpen(false);
                    if (activeTab === 'resumes') {
                      createResume();
                    } else if (activeTab === 'banners') {
                      createBanner();
                    } else {
                      createPortfolio();
                    }
                  }}
                  className={`w-14 h-14 justify-center mx-auto flex items-center rounded-xl transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-offset-2 shadow-sm hover:shadow-lg ${
                    activeTab === 'resumes' 
                      ? 'bg-blue-500 hover:bg-blue-600 active:bg-blue-700 focus:ring-blue-500' 
                      : activeTab === 'banners' 
                        ? 'bg-emerald-500 hover:bg-emerald-600 active:bg-emerald-700 focus:ring-emerald-500' 
                        : 'bg-brand-500 hover:bg-brand-600 active:bg-brand-700 focus:ring-brand-500'
                  }`}
                  aria-label={activeTab === 'resumes' ? t('nav.newResume') : activeTab === 'banners' ? t('nav.newBanner') : t('nav.newPortfolio')}
                >
                  <Plus className="w-7 h-7 text-white transition-all duration-300 hover:rotate-90 hover:scale-110 flex-shrink-0" strokeWidth={3} />
                </button>
              </AutoTooltip>
            ) : (
              <button
                onClick={() => {
                  setSidebarOpen(false);
                  if (activeTab === 'resumes') {
                    createResume();
                  } else if (activeTab === 'banners') {
                    createBanner();
                  } else {
                    createPortfolio();
                  }
                }}
                className={`w-full justify-start px-3 sm:px-4 h-11 sm:h-12 flex items-center rounded-xl transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-offset-2 shadow-sm hover:shadow-lg ${
                  activeTab === 'resumes' 
                    ? 'bg-blue-500 hover:bg-blue-600 active:bg-blue-700 focus:ring-blue-500' 
                    : activeTab === 'banners' 
                      ? 'bg-emerald-500 hover:bg-emerald-600 active:bg-emerald-700 focus:ring-emerald-500' 
                      : 'bg-brand-500 hover:bg-brand-600 active:bg-brand-700 focus:ring-brand-500'
                }`}
                aria-label={activeTab === 'resumes' ? t('nav.newResume') : activeTab === 'banners' ? t('nav.newBanner') : t('nav.newPortfolio')}
              >
                <Plus className="w-5 h-5 text-white transition-all duration-300 hover:rotate-90 hover:scale-110 flex-shrink-0" strokeWidth={2.5} />
                <span className="ml-2 sm:ml-3 text-xs sm:text-sm font-semibold text-white whitespace-nowrap">
                  {activeTab === 'resumes' ? t('nav.newResume') : activeTab === 'banners' ? t('nav.newBanner') : t('nav.newPortfolio')}
                </span>
              </button>
            )}
          </div>

          {/* Spacer flexible pour pousser les boutons vers le bas */}
          <div className="flex-1"></div>

          {/* Section inférieure - Actions (Settings & Logout) */}
          <div className={`${isSidebarCollapsed ? 'px-3' : 'px-3 sm:px-4'} py-3 sm:py-4 flex flex-col gap-2 sm:gap-2.5 flex-shrink-0 pb-4 sm:pb-6`}>
            {/* Bouton Settings - TERTIARY/GHOST STYLE (keep as is) */}
            {isSidebarCollapsed ? (
              <AutoTooltip content={t('nav.settings')} preferredPosition="right" className="w-full">
            <button
              onClick={() => {
                setSidebarOpen(false);
                setShowSettings(true);
              }}
                  className="w-12 h-12 justify-center mx-auto flex items-center rounded-xl bg-neutral-100 dark:bg-black border border-neutral-200 dark:border-white/20 hover:bg-neutral-200 dark:hover:bg-neutral-900 hover:border-neutral-300 dark:hover:border-white/40 active:bg-neutral-300 dark:active:bg-neutral-800 active:border-neutral-400 dark:active:border-white/60 transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-brand-500 focus:ring-offset-2 focus:ring-offset-white dark:focus:ring-offset-black"
              aria-label={t('nav.settings')}
                >
                  <Settings className="w-5 h-5 text-neutral-700 dark:text-white flex-shrink-0 transition-transform duration-300 hover:rotate-90" strokeWidth={2} />
                </button>
              </AutoTooltip>
            ) : (
              <button
                onClick={() => {
                  setSidebarOpen(false);
                  setShowSettings(true);
                }}
                className="w-full justify-start px-3 sm:px-4 h-11 sm:h-12 flex items-center rounded-xl bg-neutral-100 dark:bg-black border border-neutral-200 dark:border-white/20 hover:bg-neutral-200 dark:hover:bg-neutral-900 hover:border-neutral-300 dark:hover:border-white/40 active:bg-neutral-300 dark:active:bg-neutral-800 active:border-neutral-400 dark:active:border-white/60 transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-brand-500 focus:ring-offset-2 focus:ring-offset-white dark:focus:ring-offset-black"
                aria-label={t('nav.settings')}
            >
                <Settings className="w-5 h-5 text-neutral-700 dark:text-white flex-shrink-0 transition-transform duration-300 hover:rotate-90" strokeWidth={2} />
                <span className="ml-2 sm:ml-3 text-xs sm:text-sm font-semibold text-neutral-700 dark:text-white whitespace-nowrap">{t('nav.settings')}</span>
            </button>
            )}

            {/* Bouton Logout - DESTRUCTIVE STYLE (bg-red-500) */}
            {isSidebarCollapsed ? (
              <AutoTooltip content={t('nav.logout')} preferredPosition="right" className="w-full">
            <button
              onClick={() => setShowLogoutConfirm(true)}
                  className="w-12 h-12 justify-center mx-auto flex items-center rounded-xl bg-red-500 dark:bg-red-600 hover:bg-red-600 dark:hover:bg-red-700 active:bg-red-700 dark:active:bg-red-800 transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 focus:ring-offset-white dark:focus:ring-offset-black shadow-sm hover:shadow-md"
              aria-label={t('nav.logout')}
                >
                  <LogOut className="w-5 h-5 text-white flex-shrink-0 transition-transform duration-200 hover:translate-x-0.5" strokeWidth={2} />
                </button>
              </AutoTooltip>
            ) : (
              <button
                onClick={() => setShowLogoutConfirm(true)}
                className="w-full justify-start px-3 sm:px-4 h-11 sm:h-12 flex items-center rounded-xl bg-red-500 dark:bg-red-600 hover:bg-red-600 dark:hover:bg-red-700 active:bg-red-700 dark:active:bg-red-800 transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 focus:ring-offset-white dark:focus:ring-offset-black shadow-sm hover:shadow-md"
                aria-label={t('nav.logout')}
              >
                <LogOut className="w-5 h-5 text-white flex-shrink-0 transition-transform duration-200 hover:translate-x-0.5" strokeWidth={2} />
                <span className="ml-2 sm:ml-3 text-xs sm:text-sm font-semibold text-white whitespace-nowrap">{t('nav.logout')}</span>
            </button>
            )}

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
                <AutoTooltip content={sidebarOpen ? t('nav.closeMenu') : t('nav.openMenu')} preferredPosition="bottom">
                <button
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    setSidebarOpen(prev => !prev);
                  }}
                    className="lg:hidden p-2 text-neutral-700 dark:text-neutral-300 hover:text-neutral-900 dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-neutral-900 rounded-lg transition-all duration-200 active:scale-95 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:ring-offset-2 z-50"
                  aria-label={sidebarOpen ? t('nav.closeMenu') : t('nav.openMenu')}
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
                </button>
                </AutoTooltip>
                <h1 className="text-xl font-bold text-neutral-900 dark:text-white">SnapFolioo</h1>
              </div>
              <div className="flex items-center gap-2">
                {/* LANGUAGE SWITCHER */}
                <LanguageSwitcher variant="icon-only" />

                {/* DARK MODE TOGGLE */}
                <AutoTooltip content="Basculer le mode sombre" preferredPosition="bottom">
                <button
                  onClick={toggleDarkMode}
                    className="p-2 text-neutral-700 dark:text-neutral-300 hover:text-neutral-900 dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-neutral-900 rounded-lg transition-all duration-200 active:scale-95"
                  aria-label="Basculer le mode sombre"
                  type="button"
                >
                  {isDark ?
                      <Sun className="w-5 h-5 transition-transform duration-300 hover:rotate-45 hover:scale-110" /> :
                      <Moon className="w-5 h-5 transition-transform duration-300 hover:-rotate-12 hover:scale-110" />
                  }
                </button>
                </AutoTooltip>
                {/* HELP BUTTON */}
                <AutoTooltip content="Guide d'aide" preferredPosition="bottom" disabled={false}>
                <button
                  onClick={() => setShowHelpGuide(true)}
                    className="flex items-center gap-2 px-3 py-2 text-neutral-700 dark:text-neutral-300 hover:text-neutral-900 dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-neutral-900 rounded-lg transition-all duration-200 active:scale-95"
                  aria-label="Aide"
                >
                    <HelpCircle className="w-5 h-5 transition-transform duration-200 hover:scale-110 flex-shrink-0" />
                  <span className="text-sm font-medium hidden sm:inline">Aide</span>
                </button>
                </AutoTooltip>
                {user?.email && (
                  <AutoTooltip content={user.email} preferredPosition="bottom">
                    <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 bg-neutral-100 dark:bg-neutral-900 rounded-lg cursor-default">
                    <div className="w-2 h-2 bg-accent-500 rounded-full animate-pulse"></div>
                    <p className="text-sm font-medium text-neutral-700 dark:text-neutral-300 truncate max-w-[150px]">{user.email}</p>
                  </div>
                  </AutoTooltip>
                )}
              </div>
            </div>
          </nav>

          <div className="flex-1 overflow-y-auto overscroll-none bg-white dark:bg-black" style={{ overscrollBehavior: 'none' }}>
            {/* Section Stats du Dashboard - Visible uniquement sur Home (tab='all') */}
            {!loading && activeTab === 'all' && (
              <div className="w-full px-4 py-8 space-y-6">
                {/* Stats KPIs */}
                <div className="max-w-7xl mx-auto">
                  <DashboardStatsComponent 
                    stats={dashboardStats.stats}
                    loading={dashboardStats.loading}
                  />
                </div>

                {/* Quick Actions */}
                <div className="max-w-7xl mx-auto">
                  <QuickActions 
                    onCreatePortfolio={createPortfolio}
                    onCreateResume={createResume}
                    onCreateBanner={createBanner}
                  />
                </div>

                {/* Recent Activity */}
                {dashboardStats.stats?.recentActivity && dashboardStats.stats.recentActivity.length > 0 && (
                  <div className="max-w-7xl mx-auto">
                    <RecentActivityComponent activities={dashboardStats.stats.recentActivity} loading={dashboardStats.loading} />
                  </div>
                )}
              </div>
            )}

            {activeTab === 'resumes' ? (
              <Suspense fallback={<Loading fullScreen text="Chargement de vos CVs..." />}>
                <ResumeDashboard
                  resumes={resumes}
                  loading={loading}
                  onCreate={createResume}
                  onDuplicate={handleDuplicateResume}
                  onEdit={(resume) => {
                    setSelectedResume(resume);
                    setShowResumeEditor(true);
                  }}
                  onDelete={deleteResume}
                  onBack={() => setActiveTab('all')}
                  searchQuery={searchQuery}
                />
              </Suspense>
            ) : (
            <div className="min-h-full flex flex-col items-center justify-center px-4 py-12">
              <div className="w-full max-w-3xl mx-auto text-center space-y-8">
                {/* HEADER */}
                <div className="space-y-4 animate-fade-in">
                  {/* Tabs */}
                  <div className="flex justify-center gap-2 mb-6 flex-wrap">
                    <button
                      onClick={() => setActiveTab('portfolios')}
                      className={`px-6 py-3 rounded-xl font-semibold transition-all duration-200 ${
                        activeTab === 'portfolios'
                          ? 'bg-brand-600 text-white shadow-lg'
                          : 'bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 hover:bg-neutral-200 dark:hover:bg-neutral-700'
                      }`}
                    >
                      {t('nav.portfolios')}
                    </button>
                    <button
                      onClick={() => setActiveTab('resumes')}
                      className={`px-6 py-3 rounded-xl font-semibold transition-all duration-200 flex items-center gap-2 ${
                        tab === 'resumes'
                          ? 'bg-brand-600 text-white shadow-lg'
                          : 'bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 hover:bg-neutral-200 dark:hover:bg-neutral-700'
                      }`}
                    >
                      <FileText className="w-4 h-4" />
                      {t('nav.resumes')}
                    </button>
                    <button
                      onClick={() => setActiveTab('banners')}
                      className={`px-6 py-3 rounded-xl font-semibold transition-all duration-200 flex items-center gap-2 ${
                        activeTab === 'banners'
                          ? 'bg-brand-600 text-white shadow-lg'
                          : 'bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 hover:bg-neutral-200 dark:hover:bg-neutral-700'
                      }`}
                    >
                      <ImageIcon className="w-4 h-4" />
                      {t('nav.banners')}
                    </button>
                  </div>

                  <h1 className="text-3xl xs:text-4xl sm:text-5xl md:text-6xl font-bold leading-tight">
                    <span className="text-neutral-900 dark:text-white">{language === 'fr' ? 'Mes' : 'My'}</span>{' '}
                    <span className="text-gradient-brand bg-gradient-to-r from-brand-500 via-brand-600 to-accent-500 bg-clip-text text-transparent animate-gradient">
                      {tab === 'portfolios' ? 'Portfolios' : tab === 'resumes' ? 'CVs' : (language === 'fr' ? 'Bannières' : 'Banners')}
                    </span>
                  </h1>

                  <p className="text-sm xs:text-base sm:text-lg leading-relaxed sm:leading-normal text-neutral-700 dark:text-neutral-300 max-w-xl mx-auto px-2">
                    {tab === 'portfolios'
                      ? t('description.portfolios')
                      : tab === 'resumes'
                      ? t('description.resumes')
                      : t('description.banners')}
                  </p>
                </div>

                {/* SEARCH BAR */}
                <div className="w-full max-w-2xl mx-auto px-4">
                  <label htmlFor="portfolio-search" className="sr-only">
                    {t('search.portfolioPlaceholder')}
                  </label>
                  <div className="relative group">
                    <Search className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-500 pointer-events-none z-10 transition-all duration-200 group-focus-within:text-brand-500 group-focus-within:scale-110" />
                    <input
                      id="portfolio-search"
                      type="text"
                      placeholder={tab === 'portfolios' ? t('search.portfolioPlaceholder') : tab === 'resumes' ? t('search.resumePlaceholder') : t('search.bannerPlaceholder')}
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full pl-10 sm:pl-12 pr-4 py-3.5 sm:py-3.5 text-base bg-neutral-50 dark:bg-neutral-900 border-2 border-neutral-200 dark:border-neutral-800 focus:border-brand-500 focus:outline-none rounded-xl transition-all duration-200 placeholder:text-neutral-400 dark:placeholder:text-neutral-500 text-neutral-900 dark:text-white hover:border-neutral-300 dark:hover:border-neutral-700 focus:ring-2 focus:ring-brand-500/20 min-h-[48px]"
                      aria-label={t('search.portfolioPlaceholder')}
                      style={{ fontSize: '16px' }}
                    />
                  </div>
                </div>

                {/* CREATE BUTTON */}
                <div className="px-4">
                  <button
                    onClick={tab === 'portfolios' ? createPortfolio : tab === 'resumes' ? createResume : createBanner}
                    className="group relative w-full sm:w-auto px-6 sm:px-6 py-3.5 sm:py-3 bg-brand-500 hover:bg-brand-600 active:bg-brand-700 text-white text-base sm:text-sm font-semibold rounded-xl transition-all duration-200 hover:scale-105 active:scale-95 shadow-md hover:shadow-lg overflow-hidden min-h-[52px] sm:min-h-[44px] touch-manipulation"
                    aria-label={t('nav.newPortfolio')}
                    style={{ WebkitTapHighlightColor: 'transparent' }}
                  >
                    <span className="relative z-10 flex items-center gap-2.5 sm:gap-2 justify-center">
                      <Plus className="w-5 h-5 sm:w-4 sm:h-4 transition-transform duration-300 group-hover:rotate-90" strokeWidth={2.5} />
                      <span>{tab === 'portfolios' ? t('nav.newPortfolio') : tab === 'resumes' ? t('nav.newResume') : t('nav.newBanner')}</span>
                    </span>
                    {/* Ripple effect overlay */}
                    <span className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                  </button>
                </div>
              </div>
              {(tab === 'portfolios' ? portfolios.length > 0 : tab === 'resumes' ? resumes.length > 0 : banners.length > 0) && (
                <div className="w-full max-w-4xl mx-auto mt-12 space-y-6 px-4">
                  {/* SORT & VIEW */}
                  <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                    <div className="relative flex-1 sm:flex-none max-w-xs w-full sm:w-auto group">
                      <ArrowUpDown className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-500 dark:text-neutral-500 pointer-events-none z-10 transition-all duration-200 group-focus-within:text-brand-500 group-hover:text-brand-500" />
                      <select
                        value={sortBy}
                        onChange={(e) => {
                          const newSort = e.target.value as SortOption;
                          setSortBy(newSort);
                          const sortLabels: Record<SortOption, string> = {
                            'newest': t('sort.newest'),
                            'oldest': t('sort.oldest'),
                            'title-asc': t('sort.titleAsc'),
                            'title-desc': t('sort.titleDesc')
                          };
                          showToast('success', `${t('sort.applied')} : ${sortLabels[newSort]}`, 2000);
                        }}
                        className="appearance-none w-full pl-10 pr-8 py-2.5 sm:py-2 bg-neutral-50 dark:bg-neutral-900 border-2 border-neutral-200 dark:border-neutral-800 rounded-xl text-sm font-medium text-neutral-700 dark:text-neutral-300 cursor-pointer transition-all duration-200 hover:border-brand-400 dark:hover:border-brand-500 focus:border-brand-500 dark:focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-500/20 min-h-[44px] active:scale-[0.98]"
                        aria-label={tab === 'portfolios' ? t('sort.sortPortfolios') : tab === 'resumes' ? t('sort.sortResumes') : t('sort.sortBanners')}
                      >
                        <option value="newest">{t('sort.newest')}</option>
                        <option value="oldest">{t('sort.oldest')}</option>
                        <option value="title-asc">{t('sort.titleAsc')}</option>
                        <option value="title-desc">{t('sort.titleDesc')}</option>
                      </select>
                      <ChevronRight className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400 dark:text-neutral-500 pointer-events-none z-10 transition-transform duration-200 group-hover:rotate-90" />
                    </div>

                    <div className="flex items-center p-1 bg-neutral-100 dark:bg-neutral-900 rounded-xl border-2 border-neutral-200 dark:border-neutral-800">
                      <button
                        onClick={() => setViewMode('grid')}
                        className={`p-2 rounded-lg transition-all ${
                          viewMode === 'grid'
                            ? 'bg-white dark:bg-neutral-800 text-brand-600 dark:text-brand-400 shadow-sm'
                            : 'text-neutral-500 hover:text-neutral-700 dark:hover:text-neutral-300'
                        }`}
                        aria-label="Vue grille"
                      >
                        <LayoutGrid size={20} />
                      </button>
                      <button
                        onClick={() => setViewMode('list')}
                        className={`p-2 rounded-lg transition-all ${
                          viewMode === 'list'
                            ? 'bg-white dark:bg-neutral-800 text-brand-600 dark:text-brand-400 shadow-sm'
                            : 'text-neutral-500 hover:text-neutral-700 dark:hover:text-neutral-300'
                        }`}
                        aria-label="Vue liste"
                      >
                        <List size={20} />
                      </button>
                    </div>
                  </div>

                  {debouncedSearch && (
                    <p className="text-center text-sm text-neutral-700 dark:text-neutral-300 animate-fade-in">
                      {tab === 'portfolios'
                        ? `${filteredAndSortedPortfolios.length} ${t('found.portfolios')}`
                        : tab === 'resumes'
                        ? `${resumes.filter(r => r.title.toLowerCase().includes(debouncedSearch.toLowerCase())).length} ${t('found.resumes')}`
                        : `${banners.filter(b => b.title.toLowerCase().includes(debouncedSearch.toLowerCase())).length} ${t('found.banners')}`
                      }
                    </p>
                  )}
                </div>
              )}

              {loading ? (
                <div className="w-full max-w-4xl mx-auto mt-16 px-4">
                  <Loading text={tab === 'portfolios' ? t('loading.portfolios') : tab === 'resumes' ? t('loading.resumes') : t('loading.banners')} />
                </div>
              ) : (tab === 'portfolios' ? portfolios.length === 0 : tab === 'resumes' ? resumes.length === 0 : banners.length === 0) ? (
                <div className="w-full max-w-3xl mx-auto text-center mt-12 space-y-8 px-4 animate-fade-in">
                  {/* Emoji/Icon avec animation */}
                  <div className="inline-flex w-24 h-24 bg-gradient-to-br from-brand-500 via-brand-600 to-accent-500 rounded-3xl items-center justify-center shadow-brand-glow animate-float">
                    <span className="text-5xl">{tab === 'portfolios' ? '🎨' : tab === 'resumes' ? '📄' : '🎯'}</span>
                  </div>

                  {/* Heading avec personnalité */}
                  <div className="space-y-3">
                    <h3 className="text-2xl sm:text-3xl font-bold text-neutral-900 dark:text-white">
                      {tab === 'portfolios' 
                        ? t('emptyState.portfolios.title') 
                        : tab === 'resumes' 
                        ? t('emptyState.resumes.title') 
                        : t('emptyState.banners.title')}
                    </h3>
                    <p className="text-base sm:text-lg text-neutral-700 dark:text-neutral-300 max-w-xl mx-auto leading-relaxed">
                      {tab === 'portfolios'
                        ? t('emptyState.portfolios.subtitle')
                        : tab === 'resumes'
                        ? t('emptyState.resumes.subtitle')
                        : t('emptyState.banners.subtitle')}
                    </p>
                  </div>

                  {/* CTA amélioré */}
                  <button
                    onClick={tab === 'portfolios' ? createPortfolio : tab === 'resumes' ? createResume : createBanner}
                    className="group relative inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-brand-500 to-brand-600 hover:from-brand-600 hover:to-brand-700 text-white font-bold text-lg rounded-2xl shadow-brand-glow hover:shadow-xl transform hover:scale-105 active:scale-95 transition-all duration-300 overflow-hidden"
                    aria-label={tab === 'portfolios' ? t('emptyState.portfolios.cta') : tab === 'resumes' ? t('emptyState.resumes.cta') : t('emptyState.banners.cta')}
                  >
                    {/* Shimmer effect */}
                    <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/25 to-white/0 translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-1000"></div>
                    <Plus className="w-6 h-6 relative z-10" strokeWidth={3} />
                    <span className="relative z-10">
                      {tab === 'portfolios' ? t('emptyState.portfolios.cta') : tab === 'resumes' ? t('emptyState.resumes.cta') : t('emptyState.banners.cta')}
                    </span>
                  </button>

                  {/* Feature cards */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-12">
                    <div className="group p-5 rounded-2xl bg-gradient-to-br from-neutral-50 to-neutral-100 dark:from-neutral-900/50 dark:to-neutral-800/50 border border-neutral-200 dark:border-neutral-700 hover:border-brand-500 dark:hover:border-brand-400 transition-all hover:shadow-md">
                      <div className="w-14 h-14 bg-gradient-to-br from-brand-100 to-brand-200 dark:from-brand-900/40 dark:to-brand-800/40 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                        <span className="text-3xl">⚡</span>
                      </div>
                      <h4 className="font-bold text-neutral-900 dark:text-white mb-2">{t('emptyState.features.fast')}</h4>
                      <p className="text-sm text-neutral-600 dark:text-neutral-400">{t('emptyState.features.fastDesc')}</p>
                    </div>

                    <div className="group p-5 rounded-2xl bg-gradient-to-br from-neutral-50 to-neutral-100 dark:from-neutral-900/50 dark:to-neutral-800/50 border border-neutral-200 dark:border-neutral-700 hover:border-accent-500 dark:hover:border-accent-400 transition-all hover:shadow-md">
                      <div className="w-14 h-14 bg-gradient-to-br from-accent-100 to-accent-200 dark:from-accent-900/40 dark:to-accent-800/40 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                        <span className="text-3xl">🎯</span>
                      </div>
                      <h4 className="font-bold text-neutral-900 dark:text-white mb-2">{t('emptyState.features.professional')}</h4>
                      <p className="text-sm text-neutral-600 dark:text-neutral-400">{t('emptyState.features.professionalDesc')}</p>
                    </div>

                    <div className="group p-5 rounded-2xl bg-gradient-to-br from-neutral-50 to-neutral-100 dark:from-neutral-900/50 dark:to-neutral-800/50 border border-neutral-200 dark:border-neutral-700 hover:border-emerald-500 dark:hover:border-emerald-400 transition-all hover:shadow-md">
                      <div className="w-14 h-14 bg-gradient-to-br from-emerald-100 to-emerald-200 dark:from-emerald-900/40 dark:to-emerald-800/40 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                        <span className="text-3xl">📱</span>
                      </div>
                      <h4 className="font-bold text-neutral-900 dark:text-white mb-2">{t('emptyState.features.responsive')}</h4>
                      <p className="text-sm text-neutral-600 dark:text-neutral-400">{t('emptyState.features.responsiveDesc')}</p>
                    </div>
                  </div>
                </div>
              ) : hasNoSearchResults ? (
                <div className="text-center py-12 px-4 animate-fade-in">
                  <div className="w-16 h-16 bg-neutral-100 dark:bg-neutral-900 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <Search className="w-8 h-8 text-neutral-500" />
                  </div>
                  <h3 className="text-lg font-bold text-neutral-900 dark:text-white mb-2">Aucun résultat</h3>
                  <p className="text-neutral-700 dark:text-neutral-300 text-sm">
                    {tab === 'portfolios'
                      ? 'Aucun portfolio ne correspond à votre recherche. Essayez avec d\'autres mots-clés.'
                      : tab === 'resumes'
                      ? 'Aucun CV ne correspond à votre recherche. Essayez avec d\'autres mots-clés.'
                      : 'Aucune bannière ne correspond à votre recherche. Essayez avec d\'autres mots-clés.'}
                  </p>
                </div>
              ) : (
                <div>
                  {activeTab === 'portfolios' ? (
                <div className="w-full max-w-7xl mx-auto mt-12 px-4">
                  {/* PORTFOLIO CARDS */}
                  <div className={viewMode === 'grid'
                    ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4 md:gap-5 lg:gap-6 overflow-visible justify-items-center sm:justify-items-stretch"
                    : "flex flex-col gap-3"
                  }>
                    {filteredAndSortedPortfolios.map((portfolio, index) => (
                      viewMode === 'grid' ? (
                      <div
                        key={portfolio.id}
                        className="group card card-interactive overflow-hidden will-change-transform hover:-translate-y-2 hover:scale-[1.02] active:scale-[0.98] transition-all duration-500 bg-white dark:bg-neutral-900 border-2 border-neutral-200/80 dark:border-neutral-800/80 hover:border-brand-500/80 dark:hover:border-brand-400/80 rounded-2xl sm:rounded-3xl hover:shadow-2xl shadow-lg animate-card-entrance w-full max-w-sm sm:max-w-none mx-auto relative"
                        style={{
                          animationDelay: `${index * 50}ms`,
                          animationFillMode: 'backwards'
                        }}
                      >
                        {/* Effet de brillance au hover */}
                        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none z-0">
                          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
                        </div>
                        {/* HEADER avec image/gradient professionnel - Plus compact */}
                        <div className="relative h-20 sm:h-24 md:h-28 lg:h-32 bg-gradient-to-br from-brand-500 via-brand-600 to-accent-500 overflow-hidden rounded-t-2xl sm:rounded-t-3xl">
                          {/* Shimmer effect au hover */}
                          <div className="absolute inset-0 opacity-0 group-hover:opacity-30 transition-opacity duration-700">
                            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-1500"></div>
                          </div>
                          
                          {/* Pattern overlay sophistiqué */}
                          <div className="absolute inset-0 opacity-[0.12] group-hover:opacity-[0.18] transition-opacity duration-500">
                            <div className="absolute inset-0" style={{
                              backgroundImage: 'radial-gradient(circle at 4px 4px, rgba(255,255,255,0.5) 2px, transparent 0)',
                              backgroundSize: '36px 36px'
                            }}></div>
                            <div className="absolute inset-0" style={{
                              backgroundImage: 'linear-gradient(45deg, transparent 30%, rgba(255,255,255,0.08) 50%, transparent 70%)',
                              backgroundSize: '70px 70px'
                            }}></div>
                            <div className="absolute inset-0" style={{
                              backgroundImage: 'linear-gradient(-45deg, transparent 30%, rgba(255,255,255,0.05) 50%, transparent 70%)',
                              backgroundSize: '50px 50px'
                            }}></div>
                          </div>
                          
                          {/* Image de fond si disponible */}
                          {portfolio.hero_data.bgImage && (
                            <img
                              src={portfolio.hero_data.bgImage}
                              alt={portfolio.title}
                              className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-75 transition-all duration-700 group-hover:scale-110"
                              loading="lazy"
                              width="800"
                              height="600"
                              decoding="async"
                            />
                          )}
                          
                          {/* Gradient overlay pour lisibilité avec effet au hover */}
                          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/45 to-black/15 group-hover:from-black/92 group-hover:via-black/55 group-hover:to-black/20 transition-all duration-700"></div>
                          
                          {/* Contenu du header */}
                          <div className="relative h-full flex flex-col items-center justify-center p-2 sm:p-3 text-white z-10">
                            {/* Photo de profil si disponible - Plus petit */}
                            {portfolio.profile_data.photo && (
                              <div className="mb-0.5 sm:mb-1 group-hover:scale-110 group-hover:rotate-2 transition-all duration-500">
                                <div className="relative w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 rounded-full border-2 border-white/50 shadow-xl overflow-hidden bg-white/25 backdrop-blur-md ring-1 sm:ring-2 ring-white/20 group-hover:ring-white/30 transition-all duration-500">
                                  <img 
                                    src={portfolio.profile_data.photo} 
                                    alt={portfolio.profile_data.name || 'Photo de profil'}
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                  />
                                  {/* Glow effect */}
                                  <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                                </div>
                              </div>
                            )}
                            
                            {/* Nom avec effet de glow - Plus compact */}
                            <h3 className="text-[10px] sm:text-xs md:text-sm lg:text-base font-bold mb-0 line-clamp-1 drop-shadow-2xl text-center px-1 sm:px-2 group-hover:drop-shadow-[0_0_15px_rgba(255,255,255,0.5)] transition-all duration-500">
                              {portfolio.profile_data.name || 'Votre Nom'}
                            </h3>
                            
                            {/* Rôle - Plus compact */}
                            <p className="text-[8px] sm:text-[9px] md:text-[10px] opacity-95 line-clamp-1 drop-shadow-lg font-semibold text-center px-1 sm:px-2 group-hover:opacity-100 transition-opacity duration-500">
                              {portfolio.profile_data.role || 'Développeur'}
                            </p>
                          </div>
                          
                          {/* Badge Publié amélioré avec animation */}
                          {portfolio.is_published && (
                            <div className="absolute top-2 right-2 sm:top-3 sm:right-3 flex items-center gap-1 sm:gap-1.5 px-2 py-1 sm:px-3 sm:py-1.5 rounded-full shadow-2xl bg-gradient-to-r from-emerald-500 via-emerald-600 to-emerald-500 dark:from-emerald-600 dark:via-emerald-700 dark:to-emerald-600 border border-white/40 sm:border-2 backdrop-blur-md group-hover:scale-110 transition-transform duration-300 z-20">
                              <div className="relative">
                                <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-white rounded-full animate-pulse shadow-lg"></div>
                                <div className="absolute inset-0 w-1.5 h-1.5 sm:w-2 sm:h-2 bg-white rounded-full animate-ping opacity-75"></div>
                              </div>
                              <span className="text-[8px] sm:text-[10px] md:text-xs font-bold text-white uppercase tracking-wide drop-shadow-md">Publié</span>
                            </div>
                          )}
                        </div>

                        {/* CORPS DE LA CARTE - Plus compact */}
                        <div className="p-2 sm:p-2.5 md:p-3 lg:p-3.5 space-y-2 sm:space-y-2.5 overflow-visible relative z-10 bg-white dark:bg-neutral-900">
                          {/* Titre et métadonnées */}
                          <div className="space-y-2">
                            <h3 className="text-xs sm:text-sm md:text-base lg:text-lg font-bold text-neutral-900 dark:text-white line-clamp-2 group-hover:text-brand-500 dark:group-hover:text-brand-400 transition-colors duration-300 leading-tight group-hover:translate-x-0.5 transition-transform duration-300">
                              {portfolio.title}
                            </h3>
                            
                            {/* Badge slug amélioré avec glassmorphism */}
                            <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap">
                              <span className="text-[8px] sm:text-[9px] md:text-[10px] text-neutral-600 dark:text-neutral-300 font-mono bg-gradient-to-br from-neutral-50 via-neutral-100 to-neutral-50 dark:from-neutral-800 dark:via-neutral-900 dark:to-neutral-800 border border-neutral-200/80 dark:border-neutral-700/80 px-1.5 py-1 sm:px-2 sm:py-1.5 rounded-lg sm:rounded-xl inline-flex items-center gap-1 sm:gap-1.5 shadow-md group-hover:shadow-lg group-hover:border-brand-400/50 dark:group-hover:border-brand-500/50 transition-all duration-300 backdrop-blur-sm">
                                <span className="w-1 h-1 sm:w-1.5 sm:h-1.5 bg-gradient-to-br from-brand-400 to-brand-600 rounded-full animate-pulse shadow-sm"></span>
                                <span className="group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors duration-300 truncate max-w-[120px] sm:max-w-none">{portfolio.slug}</span>
                              </span>
                              
                              {/* Métadonnées supplémentaires avec style amélioré */}
                              {portfolio.updated_at && (
                                <span className="text-[8px] sm:text-[9px] md:text-[10px] text-neutral-500 dark:text-neutral-400 flex items-center gap-1 sm:gap-1.5 px-1.5 py-0.5 sm:px-2 sm:py-1 bg-neutral-50/50 dark:bg-neutral-800/50 rounded-md sm:rounded-lg border border-neutral-200/50 dark:border-neutral-700/50 group-hover:bg-neutral-100/80 dark:group-hover:bg-neutral-800/80 transition-colors duration-300">
                                  <Clock className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-neutral-400 dark:text-neutral-500 flex-shrink-0" />
                                  <span className="whitespace-nowrap">{new Date(portfolio.updated_at).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' })}</span>
                                </span>
                              )}
                            </div>
                          </div>

                          {/* BOUTONS - Layout professionnel avec effets premium */}
                          <div className="flex flex-col gap-2.5 overflow-visible relative z-10 pt-1">
                            {/* Bouton Éditer principal avec gradient et effets */}
                            <button
                              onClick={() => editPortfolio(portfolio)}
                              className="group/btn relative w-full flex items-center justify-center gap-2 px-4 py-2.5 sm:py-3 bg-gradient-to-r from-brand-500 via-brand-600 to-brand-500 hover:from-brand-600 hover:via-brand-700 hover:to-brand-600 dark:from-brand-600 dark:via-brand-700 dark:to-brand-600 dark:hover:from-brand-700 dark:hover:via-brand-800 dark:hover:to-brand-700 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transform hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 focus:ring-offset-2 overflow-hidden"
                              aria-label={t('action.edit')}
                            >
                              {/* Shimmer effect */}
                              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover/btn:translate-x-[100%] transition-transform duration-1000"></div>
                              <Edit className="w-4 h-4 flex-shrink-0 transition-transform duration-300 group-hover/btn:rotate-12 relative z-10" strokeWidth={2.5} />
                              <span className="relative z-10">{t('action.edit')}</span>
                            </button>

                            {/* Boutons secondaires en grille avec gradients premium */}
                            <div className="grid grid-cols-2 sm:grid-cols-5 gap-1.5 sm:gap-2 overflow-visible relative z-20">
                              {/* Analytics */}
                              <AutoTooltip content="Statistiques" preferredPosition="top">
                              <button
                                onClick={() => setShowAnalytics(portfolio.id)}
                                    className="group/action relative w-full aspect-square flex items-center justify-center bg-gradient-to-br from-indigo-500 via-indigo-600 to-indigo-500 hover:from-indigo-600 hover:via-indigo-700 hover:to-indigo-600 dark:from-indigo-600 dark:via-indigo-700 dark:to-indigo-600 dark:hover:from-indigo-700 dark:hover:via-indigo-800 dark:hover:to-indigo-700 text-white rounded-lg sm:rounded-xl shadow-lg hover:shadow-xl transform hover:scale-110 hover:-translate-y-0.5 active:scale-95 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 min-h-[40px] sm:min-h-[44px] overflow-hidden"
                                aria-label="Voir les statistiques"
                              >
                                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover/action:translate-x-[100%] transition-transform duration-700"></div>
                                    <BarChart3 className="w-3.5 h-3.5 sm:w-4 sm:h-4 md:w-5 transition-transform duration-300 group-hover/action:scale-110 relative z-10" strokeWidth={2.5} />
                              </button>
                              </AutoTooltip>

                              {/* Voir (si publié) ou Download */}
                              {portfolio.is_published ? (
                                <AutoTooltip content="Voir le portfolio" preferredPosition="top">
                                <button
                                  onClick={() => {
                                    const url = `/portfolio/${portfolio.slug}`;
                                    window.open(url, '_blank');
                                    showToast('success', 'Portfolio ouvert dans un nouvel onglet');
                                  }}
                                    className="group/action relative w-full aspect-square flex items-center justify-center bg-gradient-to-br from-slate-500 via-slate-600 to-slate-500 hover:from-slate-600 hover:via-slate-700 hover:to-slate-600 dark:from-slate-600 dark:via-slate-700 dark:to-slate-600 dark:hover:from-slate-700 dark:hover:via-slate-800 dark:hover:to-slate-700 text-white rounded-xl shadow-lg hover:shadow-xl transform hover:scale-110 hover:-translate-y-0.5 active:scale-95 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-slate-500 focus:ring-offset-2 min-h-[44px] overflow-hidden"
                                  aria-label="Voir le portfolio publié"
                                >
                                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover/action:translate-x-[100%] transition-transform duration-700"></div>
                                    <ExternalLink className="w-4 h-4 sm:w-5 sm:h-4 transition-transform duration-300 group-hover/action:translate-x-0.5 group-hover/action:-translate-y-0.5 relative z-10" strokeWidth={2.5} />
                                </button>
                                </AutoTooltip>
                              ) : (
                                <AutoTooltip content={t('action.exportJson')} preferredPosition="top">
                                <button
                                  onClick={() => {
                                    try {
                                      exportPortfolioAsJSON(portfolio);
                                      showToast('success', t('toast.success.exported'));
                                    } catch {
                                      showToast('error', t('toast.error.generic'));
                                    }
                                  }}
                                    className="group/action relative w-full aspect-square flex items-center justify-center bg-gradient-to-br from-teal-500 via-teal-600 to-teal-500 hover:from-teal-600 hover:via-teal-700 hover:to-teal-600 dark:from-teal-600 dark:via-teal-700 dark:to-teal-600 dark:hover:from-teal-700 dark:hover:via-teal-800 dark:hover:to-teal-700 text-white rounded-xl shadow-lg hover:shadow-xl transform hover:scale-110 hover:-translate-y-0.5 active:scale-95 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-offset-2 min-h-[44px] overflow-hidden"
                                  aria-label={t('action.exportJson')}
                                >
                                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover/action:translate-x-[100%] transition-transform duration-700"></div>
                                    <Download className="w-4 h-4 sm:w-5 sm:h-4 transition-transform duration-300 group-hover/action:translate-y-0.5 relative z-10" strokeWidth={2.5} />
                                </button>
                                </AutoTooltip>
                              )}

                              {/* Export JSON (toujours visible en 3e position si publié) */}
                              {portfolio.is_published && (
                                <AutoTooltip content={t('action.exportJson')} preferredPosition="top">
                                <button
                                  onClick={() => {
                                    try {
                                      exportPortfolioAsJSON(portfolio);
                                      showToast('success', t('toast.success.exported'));
                                    } catch {
                                      showToast('error', t('toast.error.generic'));
                                    }
                                  }}
                                    className="group/action relative w-full aspect-square flex items-center justify-center bg-gradient-to-br from-teal-500 via-teal-600 to-teal-500 hover:from-teal-600 hover:via-teal-700 hover:to-teal-600 dark:from-teal-600 dark:via-teal-700 dark:to-teal-600 dark:hover:from-teal-700 dark:hover:via-teal-800 dark:hover:to-teal-700 text-white rounded-xl shadow-lg hover:shadow-xl transform hover:scale-110 hover:-translate-y-0.5 active:scale-95 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-offset-2 min-h-[44px] overflow-hidden"
                                  aria-label={t('action.exportJson')}
                                >
                                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover/action:translate-x-[100%] transition-transform duration-700"></div>
                                    <Download className="w-4 h-4 sm:w-5 sm:h-4 transition-transform duration-300 group-hover/action:translate-y-0.5 relative z-10" strokeWidth={2.5} />
                                </button>
                                </AutoTooltip>
                              )}

                              {/* Partager */}
                              <AutoTooltip content={t('action.share')} preferredPosition="top">
                              <button
                                onClick={async () => {
                                  try {
                                    await sharePortfolio(portfolio, window.location.origin);
                                    // Le toast est déjà géré dans sharePortfolio, mais on ajoute un feedback supplémentaire
                                    if (typeof navigator.share === 'function') {
                                      showToast('success', t('toast.success.shared'));
                                    } else {
                                      showToast('success', t('toast.success.linkCopied'));
                                    }
                                  } catch (err: unknown) {
                                    // Si l'utilisateur annule, on ne montre pas d'erreur
                                    if (err instanceof Error && err.name !== 'AbortError') {
                                      showToast('error', t('toast.error.share'));
                                    }
                                  }
                                }}
                                  className="group/action relative w-full aspect-square flex items-center justify-center bg-gradient-to-br from-amber-500 via-amber-600 to-amber-500 hover:from-amber-600 hover:via-amber-700 hover:to-amber-600 dark:from-amber-600 dark:via-amber-700 dark:to-amber-600 dark:hover:from-amber-700 dark:hover:via-amber-800 dark:hover:to-amber-700 text-white rounded-xl shadow-lg hover:shadow-xl transform hover:scale-110 hover:-translate-y-0.5 active:scale-95 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 min-h-[44px] overflow-hidden"
                                aria-label={t('action.share')}
                              >
                                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover/action:translate-x-[100%] transition-transform duration-700"></div>
                                  <Share2 className="w-4 h-4 sm:w-5 sm:h-4 transition-transform duration-300 group-hover/action:scale-110 relative z-10" strokeWidth={2.5} />
                              </button>
                              </AutoTooltip>

                              {/* Dupliquer */}
                              <AutoTooltip content={t('action.duplicate')} preferredPosition="top">
                              <button
                                onClick={() => duplicatePortfolio(portfolio.id)}
                                  className="group/action relative w-full aspect-square flex items-center justify-center bg-gradient-to-br from-emerald-500 via-emerald-600 to-emerald-500 hover:from-emerald-600 hover:via-emerald-700 hover:to-emerald-600 dark:from-emerald-600 dark:via-emerald-700 dark:to-emerald-600 dark:hover:from-emerald-700 dark:hover:via-emerald-800 dark:hover:to-emerald-700 text-white rounded-xl shadow-lg hover:shadow-xl transform hover:scale-110 hover:-translate-y-0.5 active:scale-95 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 min-h-[44px] overflow-hidden"
                                aria-label={t('action.duplicate')}
                              >
                                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover/action:translate-x-[100%] transition-transform duration-700"></div>
                                  <Copy className="w-4 h-4 sm:w-5 sm:h-4 transition-transform duration-300 group-hover/action:scale-110 relative z-10" strokeWidth={2.5} />
                              </button>
                              </AutoTooltip>

                              {/* Supprimer (seulement si propriétaire) */}
                              {user && portfolio.user_id === user.id && (
                                <AutoTooltip content={t('action.delete')} preferredPosition="top">
                                <button
                                  onClick={() => deletePortfolio(portfolio.id)}
                                    className="group/action relative w-full aspect-square flex items-center justify-center bg-gradient-to-br from-red-500 via-red-600 to-red-500 hover:from-red-600 hover:via-red-700 hover:to-red-600 dark:from-red-600 dark:via-red-700 dark:to-red-600 dark:hover:from-red-700 dark:hover:via-red-800 dark:hover:to-red-700 text-white rounded-xl shadow-lg hover:shadow-xl transform hover:scale-110 hover:-translate-y-0.5 active:scale-95 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 min-h-[44px] overflow-hidden"
                                  aria-label={t('action.delete')}
                                >
                                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover/action:translate-x-[100%] transition-transform duration-700"></div>
                                    <Trash2 className="w-4 h-4 sm:w-5 sm:h-4 transition-transform duration-300 group-hover/action:scale-110 relative z-10" strokeWidth={2.5} />
                                </button>
                                </AutoTooltip>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                      ) : (
                        // LIST VIEW ITEM
                        <div
                          key={portfolio.id}
                          className="group flex items-center gap-4 p-4 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-2xl hover:border-brand-500/50 dark:hover:border-brand-500/50 transition-all shadow-sm hover:shadow-md animate-fade-in"
                        >
                          {/* Thumbnail */}
                          <div className="w-16 h-16 sm:w-24 sm:h-24 flex-shrink-0 rounded-xl overflow-hidden relative bg-neutral-100 dark:bg-neutral-800 shadow-inner">
                            {portfolio.hero_data.bgImage ? (
                              <img src={portfolio.hero_data.bgImage} alt="" className="w-full h-full object-cover" />
                            ) : (
                              <div className="w-full h-full bg-gradient-to-br from-brand-500 to-accent-500 flex items-center justify-center text-white font-bold text-xl">
                                {portfolio.title.charAt(0)}
                              </div>
                            )}
                          </div>

                          {/* Info */}
                          <div className="flex-1 min-w-0 py-1">
                            <div className="flex items-center gap-3 mb-1.5">
                              <h3 className="text-lg font-bold text-neutral-900 dark:text-white truncate">{portfolio.title}</h3>
                              {portfolio.is_published && (
                                <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-900/30 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-400 text-[10px] font-bold uppercase tracking-wide">
                                  Publié
                                </span>
                              )}
                            </div>
                            <p className="text-sm text-neutral-500 dark:text-neutral-400 truncate mb-2 font-medium">
                              {portfolio.profile_data.role || 'Aucun rôle défini'}
                            </p>
                            <div className="flex items-center gap-4 text-xs text-neutral-400 dark:text-neutral-500">
                              <span className="flex items-center gap-1.5 bg-neutral-50 dark:bg-neutral-800 px-2 py-1 rounded-md border border-neutral-100 dark:border-neutral-800">
                                <Clock size={12} />
                                {new Date(portfolio.updated_at).toLocaleDateString()}
                              </span>
                              <span className="font-mono opacity-75 hidden sm:inline-block">{portfolio.slug}</span>
                            </div>
                          </div>

                          {/* Actions */}
                          <div className="flex items-center gap-2 sm:gap-3 px-2">
                            <button
                              onClick={() => editPortfolio(portfolio)}
                              className="p-2.5 text-neutral-600 dark:text-neutral-300 hover:bg-brand-50 dark:hover:bg-brand-900/20 hover:text-brand-600 dark:hover:text-brand-400 rounded-xl transition-all hover:scale-110 active:scale-95"
                              title={t('action.edit')}
                            >
                              <Edit size={20} />
                            </button>
                            <button
                              onClick={() => setShowAnalytics(portfolio.id)}
                              className="p-2.5 text-neutral-600 dark:text-neutral-300 hover:bg-indigo-50 dark:hover:bg-indigo-900/20 hover:text-indigo-600 dark:hover:text-indigo-400 rounded-xl transition-all hover:scale-110 active:scale-95"
                              title="Statistiques"
                            >
                              <BarChart3 size={20} />
                            </button>
                            <button
                              onClick={() => deletePortfolio(portfolio.id)}
                              className="p-2.5 text-neutral-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-xl transition-all hover:scale-110 active:scale-95"
                              title={t('action.delete')}
                            >
                              <Trash2 size={20} />
                            </button>
                          </div>
                        </div>
                      )
                    ))}
                  </div>
                </div>
                  ) : tab === 'resumes' ? (
                    <div className="w-full max-w-7xl mx-auto mt-12 px-4">
                      <div className={viewMode === 'grid'
                        ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4 md:gap-5 lg:gap-6 overflow-visible justify-items-center sm:justify-items-stretch"
                        : "flex flex-col gap-3"
                      }>
                        {resumes
                          .filter(r => !debouncedSearch || r.title.toLowerCase().includes(debouncedSearch.toLowerCase()))
                          .map((resume, index) => (
                            viewMode === 'grid' ? (
                            <div
                              key={resume.id}
                              className="group card card-interactive overflow-hidden will-change-transform hover:-translate-y-2 hover:scale-[1.02] active:scale-[0.98] transition-all duration-500 bg-white dark:bg-neutral-900 border-2 border-neutral-200/80 dark:border-neutral-800/80 hover:border-brand-500/80 dark:hover:border-brand-400/80 rounded-2xl sm:rounded-3xl hover:shadow-2xl shadow-lg animate-card-entrance w-full max-w-sm sm:max-w-none mx-auto relative"
                              style={{
                                animationDelay: `${index * 50}ms`,
                                animationFillMode: 'backwards'
                              }}
                            >
                              {/* Effet de brillance au hover */}
                              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none z-0">
                                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
                              </div>
                              
                              {/* HEADER avec gradient professionnel - Plus compact */}
                              <div className="relative h-24 sm:h-28 md:h-32 lg:h-36 bg-gradient-to-br from-brand-500 via-brand-600 to-accent-500 overflow-hidden rounded-t-3xl">
                                {/* Shimmer effect au hover */}
                                <div className="absolute inset-0 opacity-0 group-hover:opacity-30 transition-opacity duration-700">
                                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-1500"></div>
                                </div>
                                
                                {/* Pattern overlay sophistiqué */}
                                <div className="absolute inset-0 opacity-[0.12] group-hover:opacity-[0.18] transition-opacity duration-500">
                                  <div className="absolute inset-0" style={{
                                    backgroundImage: 'radial-gradient(circle at 4px 4px, rgba(255,255,255,0.5) 2px, transparent 0)',
                                    backgroundSize: '36px 36px'
                                  }}></div>
                                  <div className="absolute inset-0" style={{
                                    backgroundImage: 'linear-gradient(45deg, transparent 30%, rgba(255,255,255,0.08) 50%, transparent 70%)',
                                    backgroundSize: '70px 70px'
                                  }}></div>
                                  <div className="absolute inset-0" style={{
                                    backgroundImage: 'linear-gradient(-45deg, transparent 30%, rgba(255,255,255,0.05) 50%, transparent 70%)',
                                    backgroundSize: '50px 50px'
                                  }}></div>
                                </div>
                                
                                {/* Overlay gradient pour le texte avec effet au hover */}
                                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/45 to-black/15 group-hover:from-black/92 group-hover:via-black/55 group-hover:to-black/20 transition-all duration-700"></div>
                                
                                {/* Contenu du header - Compact */}
                                <div className="relative h-full flex flex-col items-center justify-center p-2 sm:p-3 text-white z-10">
                                  {/* Photo ou icône - Plus petit */}
                                  {resume.personal_info?.photo ? (
                                    <div className="mb-1 sm:mb-1.5 group-hover:scale-110 group-hover:rotate-2 transition-all duration-500">
                                      <div className="relative w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 rounded-full border-2 border-white/50 shadow-xl overflow-hidden bg-white/25 backdrop-blur-md ring-2 ring-white/20 group-hover:ring-white/30 transition-all duration-500">
                                        <img 
                                          src={resume.personal_info.photo} 
                                          alt={`${resume.personal_info.first_name} ${resume.personal_info.last_name}`}
                                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                        />
                                        {/* Glow effect */}
                                        <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                                      </div>
                                    </div>
                                  ) : (
                                    <div className="mb-1 sm:mb-1.5 w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 rounded-full border-2 border-white/40 shadow-xl bg-white/25 backdrop-blur-md ring-2 ring-white/20 group-hover:ring-white/30 group-hover:bg-white/35 group-hover:scale-110 transition-all duration-500 flex items-center justify-center">
                                      <FileText className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 text-white group-hover:scale-110 transition-transform duration-500" strokeWidth={2} />
                                    </div>
                                  )}
                                  
                                  {/* Nom avec effet de glow - Plus compact */}
                                  <h3 className="text-xs sm:text-sm md:text-base lg:text-lg font-bold line-clamp-1 drop-shadow-2xl mb-0.5 text-center px-2 group-hover:drop-shadow-[0_0_15px_rgba(255,255,255,0.5)] transition-all duration-500">
                                    {resume.personal_info?.first_name || 'Prénom'} {resume.personal_info?.last_name || 'Nom'}
                                  </h3>
                                  
                                  {/* Email - Plus compact */}
                                  {resume.personal_info?.email && (
                                    <p className="text-[8px] sm:text-[9px] md:text-[10px] opacity-95 line-clamp-1 drop-shadow-lg text-center max-w-full truncate px-2 group-hover:opacity-100 transition-opacity duration-500">
                                      {resume.personal_info.email}
                                    </p>
                                  )}
                                  
                                  {/* Badge template amélioré - Plus compact */}
                                  <div className="mt-1 px-2 py-0.5 sm:px-2.5 sm:py-1 bg-white/25 backdrop-blur-md rounded-full border-2 border-white/40 group-hover:border-white/50 group-hover:scale-105 transition-all duration-300 shadow-lg">
                                    <p className="text-[8px] sm:text-[9px] font-bold uppercase tracking-wide drop-shadow-md">
                                      {resume.template_id?.replace(/-/g, ' ') || 'Template'}
                                    </p>
                                  </div>
                                </div>
                              </div>

                              {/* CORPS DE LA CARTE - Plus compact */}
                              <div className="p-2 sm:p-2.5 md:p-3 lg:p-3.5 space-y-2 sm:space-y-2.5 overflow-visible relative z-10 bg-white dark:bg-neutral-900">
                                {/* Titre du CV */}
                                <div className="space-y-2">
                                  <h3 className="text-xs sm:text-sm md:text-base lg:text-lg font-bold text-neutral-900 dark:text-white line-clamp-2 group-hover:text-brand-500 dark:group-hover:text-brand-400 transition-colors duration-300 leading-tight group-hover:translate-x-0.5 transition-transform duration-300">
                                    {resume.title}
                                  </h3>
                                  
                                  {/* Métadonnées avec style amélioré */}
                                  <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                                    {resume.updated_at && (
                                      <span className="flex items-center gap-1 sm:gap-1.5 px-1.5 py-0.5 sm:px-2 sm:py-1 bg-neutral-50/50 dark:bg-neutral-800/50 rounded-md sm:rounded-lg border border-neutral-200/50 dark:border-neutral-700/50 text-[8px] sm:text-[9px] md:text-[10px] text-neutral-500 dark:text-neutral-400 group-hover:bg-neutral-100/80 dark:group-hover:bg-neutral-800/80 transition-colors duration-300">
                                        <Clock className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-neutral-400 dark:text-neutral-500 flex-shrink-0" />
                                        <span className="whitespace-nowrap">{new Date(resume.updated_at).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' })}</span>
                                      </span>
                                    )}
                                    {resume.experience && resume.experience.length > 0 && (
                                      <span className="flex items-center gap-1 sm:gap-1.5 px-1.5 py-0.5 sm:px-2 sm:py-1 bg-neutral-50/50 dark:bg-neutral-800/50 rounded-md sm:rounded-lg border border-neutral-200/50 dark:border-neutral-700/50 text-[8px] sm:text-[9px] md:text-[10px] text-neutral-500 dark:text-neutral-400 group-hover:bg-neutral-100/80 dark:group-hover:bg-neutral-800/80 transition-colors duration-300">
                                        <Briefcase className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-neutral-400 dark:text-neutral-500 flex-shrink-0" />
                                        <span>{resume.experience.length} exp.</span>
                                      </span>
                                    )}
                                    {resume.education && resume.education.length > 0 && (
                                      <span className="flex items-center gap-1 sm:gap-1.5 px-1.5 py-0.5 sm:px-2 sm:py-1 bg-neutral-50/50 dark:bg-neutral-800/50 rounded-md sm:rounded-lg border border-neutral-200/50 dark:border-neutral-700/50 text-[8px] sm:text-[9px] md:text-[10px] text-neutral-500 dark:text-neutral-400 group-hover:bg-neutral-100/80 dark:group-hover:bg-neutral-800/80 transition-colors duration-300">
                                        <GraduationCap className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-neutral-400 dark:text-neutral-500 flex-shrink-0" />
                                        <span>{resume.education.length} form.</span>
                                      </span>
                                    )}
                                  </div>
                                </div>

                                {/* BUTTONS - Style professionnel avec effets premium */}
                                <div className="flex flex-col gap-1.5 sm:gap-2 overflow-visible relative z-10 pt-1">
                                  {/* Bouton Éditer principal avec effets */}
                                  <button
                                    onClick={() => {
                                      setSelectedResume(resume);
                                      setShowResumeEditor(true);
                                    }}
                                    className="group/btn relative w-full flex items-center justify-center gap-1.5 sm:gap-2 px-3 py-2 sm:px-4 sm:py-2.5 md:py-3 bg-gradient-to-r from-brand-500 via-brand-600 to-brand-500 hover:from-brand-600 hover:via-brand-700 hover:to-brand-600 dark:from-brand-600 dark:via-brand-700 dark:to-brand-600 dark:hover:from-brand-700 dark:hover:via-brand-800 dark:hover:to-brand-700 text-white font-semibold rounded-lg sm:rounded-xl shadow-lg hover:shadow-xl transform hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 text-[10px] sm:text-xs md:text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 focus:ring-offset-2 overflow-hidden min-h-[40px] sm:min-h-[44px]"
                                    aria-label={t('action.edit')}
                                  >
                                    {/* Shimmer effect */}
                                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover/btn:translate-x-[100%] transition-transform duration-1000"></div>
                                    <Edit className="w-3.5 h-3.5 sm:w-4 sm:h-4 flex-shrink-0 transition-transform duration-300 group-hover/btn:rotate-12 relative z-10" strokeWidth={2.5} />
                                    <span className="relative z-10">{t('action.edit')}</span>
                                  </button>

                                  {/* Boutons secondaires en grille avec gradients premium */}
                                  <div className="grid grid-cols-2 gap-1.5 sm:gap-2 overflow-visible relative z-20">
                                    <AutoTooltip content={t('action.downloadPdf')} preferredPosition="top">
                                      <button
                                        onClick={() => {
                                          showToast('info', t('toast.info.pdfComingSoon'));
                                        }}
                                        className="group/action relative w-full aspect-square flex items-center justify-center bg-gradient-to-br from-slate-500 via-slate-600 to-slate-500 hover:from-slate-600 hover:via-slate-700 hover:to-slate-600 dark:from-slate-600 dark:via-slate-700 dark:to-slate-600 dark:hover:from-slate-700 dark:hover:via-slate-800 dark:hover:to-slate-700 text-white rounded-lg sm:rounded-xl shadow-lg hover:shadow-xl transform hover:scale-110 hover:-translate-y-0.5 active:scale-95 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-slate-500 focus:ring-offset-2 min-h-[40px] sm:min-h-[44px] overflow-hidden"
                                        aria-label={t('action.downloadPdf')}
                                      >
                                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover/action:translate-x-[100%] transition-transform duration-700"></div>
                                        <Download className="w-3.5 h-3.5 sm:w-4 sm:h-4 md:w-5 transition-transform duration-300 group-hover/action:translate-y-0.5 relative z-10" strokeWidth={2.5} />
                                      </button>
                                    </AutoTooltip>

                                    <AutoTooltip content={t('action.delete')} preferredPosition="top">
                                      <button
                                        onClick={() => deleteResume(resume.id)}
                                        className="group/action relative w-full aspect-square flex items-center justify-center bg-gradient-to-br from-red-500 via-red-600 to-red-500 hover:from-red-600 hover:via-red-700 hover:to-red-600 dark:from-red-600 dark:via-red-700 dark:to-red-600 dark:hover:from-red-700 dark:hover:via-red-800 dark:hover:to-red-700 text-white rounded-xl shadow-lg hover:shadow-xl transform hover:scale-110 hover:-translate-y-0.5 active:scale-95 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 min-h-[44px] overflow-hidden"
                                        aria-label={t('action.delete')}
                                      >
                                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover/action:translate-x-[100%] transition-transform duration-700"></div>
                                        <Trash2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 md:w-5 transition-transform duration-300 group-hover/action:scale-110 relative z-10" strokeWidth={2.5} />
                                      </button>
                                    </AutoTooltip>
                                  </div>
                                </div>
                              </div>
                            </div>
                            ) : (
                              // LIST VIEW ITEM (Resume)
                              <div
                                key={resume.id}
                                className="group flex items-center gap-4 p-4 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-2xl hover:border-brand-500/50 dark:hover:border-brand-500/50 transition-all shadow-sm hover:shadow-md animate-fade-in"
                              >
                                {/* Thumbnail */}
                                <div className="w-16 h-16 sm:w-24 sm:h-24 flex-shrink-0 rounded-xl overflow-hidden relative bg-neutral-100 dark:bg-neutral-800 shadow-inner flex items-center justify-center">
                                  {resume.personal_info.photo ? (
                                    <img src={resume.personal_info.photo} alt="" className="w-full h-full object-cover" />
                                  ) : (
                                    <FileText className="w-8 h-8 text-neutral-400" />
                                  )}
                                </div>

                                {/* Info */}
                                <div className="flex-1 min-w-0 py-1">
                                  <h3 className="text-lg font-bold text-neutral-900 dark:text-white truncate mb-1.5">{resume.title}</h3>
                                  <p className="text-sm text-neutral-500 dark:text-neutral-400 truncate mb-2 font-medium capitalize">
                                    {resume.template_id?.replace(/-/g, ' ')}
                                  </p>
                                  <div className="flex items-center gap-4 text-xs text-neutral-400 dark:text-neutral-500">
                                    <span className="flex items-center gap-1.5 bg-neutral-50 dark:bg-neutral-800 px-2 py-1 rounded-md border border-neutral-100 dark:border-neutral-800">
                                      <Clock size={12} />
                                      {new Date(resume.updated_at).toLocaleDateString()}
                                    </span>
                                  </div>
                                </div>

                                {/* Actions */}
                                <div className="flex items-center gap-2 sm:gap-3 px-2">
                                  <button
                                    onClick={() => { setSelectedResume(resume); setShowResumeEditor(true); }}
                                    className="p-2.5 text-neutral-600 dark:text-neutral-300 hover:bg-brand-50 dark:hover:bg-brand-900/20 hover:text-brand-600 dark:hover:text-brand-400 rounded-xl transition-all hover:scale-110 active:scale-95"
                                    title={t('action.edit')}
                                  >
                                    <Edit size={20} />
                                  </button>
                                  <button
                                    onClick={() => showToast('info', t('toast.info.pdfComingSoon'))}
                                    className="p-2.5 text-neutral-600 dark:text-neutral-300 hover:bg-indigo-50 dark:hover:bg-indigo-900/20 hover:text-indigo-600 dark:hover:text-indigo-400 rounded-xl transition-all hover:scale-110 active:scale-95"
                                    title={t('action.downloadPdf')}
                                  >
                                    <Download size={20} />
                                  </button>
                                  <button
                                    onClick={() => deleteResume(resume.id)}
                                    className="p-2.5 text-neutral-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-xl transition-all hover:scale-110 active:scale-95"
                                    title={t('action.delete')}
                                  >
                                    <Trash2 size={20} />
                                  </button>
                                </div>
                              </div>
                            )
                          ))}
                      </div>
                    </div>
                  ) : (
                    // SECTION BANNIÈRES
                    <div className="w-full max-w-7xl mx-auto mt-12 px-4">
                      <div className={viewMode === 'grid'
                        ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4 md:gap-5 lg:gap-6 overflow-visible justify-items-center sm:justify-items-stretch"
                        : "flex flex-col gap-3"
                      }>
                        {banners
                          .filter(b => !debouncedSearch || b.title.toLowerCase().includes(debouncedSearch.toLowerCase()))
                          .map((banner, index) => (
                            viewMode === 'grid' ? (
                            <div
                              key={banner.id}
                              className="group card card-interactive overflow-hidden will-change-transform hover:-translate-y-2 hover:scale-[1.02] active:scale-[0.98] transition-all duration-500 bg-white dark:bg-neutral-900 border-2 border-neutral-200/80 dark:border-neutral-800/80 hover:border-brand-500/80 dark:hover:border-brand-400/80 rounded-2xl sm:rounded-3xl hover:shadow-2xl shadow-lg animate-card-entrance w-full max-w-sm sm:max-w-none mx-auto relative"
                              style={{
                                animationDelay: `${index * 50}ms`,
                                animationFillMode: 'backwards'
                              }}
                            >
                              {/* Effet de brillance au hover */}
                              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none z-0">
                                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
                              </div>
                              
                              {/* HEADER avec preview de la bannière - Ratio 4:1 pour LinkedIn */}
                              <div 
                                className="relative h-16 sm:h-20 md:h-24 lg:h-28 overflow-hidden rounded-t-2xl sm:rounded-t-3xl"
                                style={{
                                  aspectRatio: '4 / 1',
                                  background: banner.style_config?.background_image
                                    ? `url(${banner.style_config.background_image})`
                                    : `linear-gradient(to bottom right, ${banner.style_config?.background_color || '#0a66c2'}, ${banner.style_config?.background_color || '#0a66c2'}dd)`,
                                  backgroundSize: 'cover',
                                  backgroundPosition: 'center',
                                }}
                              >
                                {/* Shimmer effect au hover */}
                                <div className="absolute inset-0 opacity-0 group-hover:opacity-30 transition-opacity duration-700">
                                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-1500"></div>
                                </div>
                                
                                {/* Overlay */}
                                <div 
                                  className="absolute inset-0"
                                  style={{
                                    background: `linear-gradient(to bottom right, rgba(0,0,0,${(banner.style_config?.overlay_opacity || 0.2) * 0.5}), rgba(0,0,0,${(banner.style_config?.overlay_opacity || 0.2) * 0.3}))`
                                  }}
                                ></div>
                                
                                {/* Contenu */}
                                <div className="relative h-full flex flex-col items-center justify-center p-2 sm:p-3 text-white z-10">
                                  {banner.data?.name && (
                                    <h3 
                                      className="text-[10px] sm:text-xs md:text-sm font-bold line-clamp-1 drop-shadow-2xl text-center px-1 sm:px-2 mb-0.5"
                                      style={{
                                        color: banner.style_config?.primary_color || '#ffffff',
                                        fontFamily: banner.style_config?.font_head || 'Inter',
                                      }}
                                    >
                                      {banner.data.name}
                                    </h3>
                                  )}
                                  {banner.data?.role && (
                                    <p 
                                      className="text-[8px] sm:text-[9px] md:text-[10px] opacity-95 line-clamp-1 drop-shadow-lg text-center px-1 sm:px-2"
                                      style={{
                                        color: banner.style_config?.secondary_color || '#e9ecef',
                                        fontFamily: banner.style_config?.font_body || 'Inter',
                                      }}
                                    >
                                      {banner.data.role}
                                    </p>
                                  )}
                                </div>
                              </div>

                              {/* CORPS DE LA CARTE */}
                              <div className="p-2 sm:p-2.5 md:p-3 lg:p-3.5 space-y-2 sm:space-y-2.5 overflow-visible relative z-10 bg-white dark:bg-neutral-900">
                                <div className="space-y-2">
                                  <h3 className="text-xs sm:text-sm md:text-base lg:text-lg font-bold text-neutral-900 dark:text-white line-clamp-2 group-hover:text-brand-500 dark:group-hover:text-brand-400 transition-colors duration-300 leading-tight group-hover:translate-x-0.5 transition-transform duration-300">
                                    {banner.title}
                                  </h3>
                                  
                                  {/* Métadonnées */}
                                  <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                                    {banner.updated_at && (
                                      <span className="flex items-center gap-1 sm:gap-1.5 px-1.5 py-0.5 sm:px-2 sm:py-1 bg-neutral-50/50 dark:bg-neutral-800/50 rounded-md sm:rounded-lg border border-neutral-200/50 dark:border-neutral-700/50 text-[8px] sm:text-[9px] md:text-[10px] text-neutral-500 dark:text-neutral-400 group-hover:bg-neutral-100/80 dark:group-hover:bg-neutral-800/80 transition-colors duration-300">
                                        <Clock className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-neutral-400 dark:text-neutral-500 flex-shrink-0" />
                                        <span className="whitespace-nowrap">{new Date(banner.updated_at).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' })}</span>
                                      </span>
                                    )}
                                    <span className="text-[8px] sm:text-[9px] md:text-[10px] text-neutral-500 dark:text-neutral-400 font-mono bg-neutral-50/50 dark:bg-neutral-800/50 px-1.5 py-0.5 sm:px-2 sm:py-1 rounded-md sm:rounded-lg border border-neutral-200/50 dark:border-neutral-700/50">
                                      LinkedIn
                                    </span>
                                  </div>
                                </div>

                                {/* BOUTONS */}
                                <div className="flex flex-col gap-1.5 sm:gap-2 overflow-visible relative z-10 pt-1">
                                  <button
                                    onClick={() => {
                                      setSelectedBanner(banner);
                                      setShowBannerEditor(true);
                                    }}
                                    className="group/btn relative w-full flex items-center justify-center gap-1.5 sm:gap-2 px-3 py-2 sm:px-4 sm:py-2.5 md:py-3 bg-gradient-to-r from-brand-500 via-brand-600 to-brand-500 hover:from-brand-600 hover:via-brand-700 hover:to-brand-600 dark:from-brand-600 dark:via-brand-700 dark:to-brand-600 dark:hover:from-brand-700 dark:hover:via-brand-800 dark:hover:to-brand-700 text-white font-semibold rounded-lg sm:rounded-xl shadow-lg hover:shadow-xl transform hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 text-[10px] sm:text-xs md:text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 focus:ring-offset-2 overflow-hidden min-h-[40px] sm:min-h-[44px]"
                                    aria-label={t('action.edit')}
                                  >
                                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover/btn:translate-x-[100%] transition-transform duration-1000"></div>
                                    <Edit className="w-3.5 h-3.5 sm:w-4 sm:h-4 flex-shrink-0 transition-transform duration-300 group-hover/btn:rotate-12 relative z-10" strokeWidth={2.5} />
                                    <span className="relative z-10">{t('action.edit')}</span>
                                  </button>

                                  <div className="grid grid-cols-2 gap-1.5 sm:gap-2 overflow-visible relative z-20">
                                    <AutoTooltip content={t('action.download')} preferredPosition="top">
                                      <button
                                        onClick={() => {
                                          // TODO: Implémenter le téléchargement de la bannière
                                          showToast('info', t('toast.info.downloadComingSoon'));
                                        }}
                                        className="group/action relative w-full aspect-square flex items-center justify-center bg-gradient-to-br from-teal-500 via-teal-600 to-teal-500 hover:from-teal-600 hover:via-teal-700 hover:to-teal-600 dark:from-teal-600 dark:via-teal-700 dark:to-teal-600 dark:hover:from-teal-700 dark:hover:via-teal-800 dark:hover:to-teal-700 text-white rounded-lg sm:rounded-xl shadow-lg hover:shadow-xl transform hover:scale-110 hover:-translate-y-0.5 active:scale-95 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-offset-2 min-h-[40px] sm:min-h-[44px] overflow-hidden"
                                        aria-label={t('action.download')}
                                      >
                                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover/action:translate-x-[100%] transition-transform duration-700"></div>
                                        <Download className="w-3.5 h-3.5 sm:w-4 sm:h-4 md:w-5 transition-transform duration-300 group-hover/action:translate-y-0.5 relative z-10" strokeWidth={2.5} />
                                      </button>
                                    </AutoTooltip>
                                    <AutoTooltip content={t('action.delete')} preferredPosition="top">
                                      <button
                                        onClick={() => deleteBanner(banner.id)}
                                        className="group/action relative w-full aspect-square flex items-center justify-center bg-gradient-to-br from-red-500 via-red-600 to-red-500 hover:from-red-600 hover:via-red-700 hover:to-red-600 dark:from-red-600 dark:via-red-700 dark:to-red-600 dark:hover:from-red-700 dark:hover:via-red-800 dark:hover:to-red-700 text-white rounded-lg sm:rounded-xl shadow-lg hover:shadow-xl transform hover:scale-110 hover:-translate-y-0.5 active:scale-95 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 min-h-[40px] sm:min-h-[44px] overflow-hidden"
                                        aria-label={t('action.delete')}
                                      >
                                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover/action:translate-x-[100%] transition-transform duration-700"></div>
                                        <Trash2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 md:w-5 transition-transform duration-300 group-hover/action:scale-110 relative z-10" strokeWidth={2.5} />
                                      </button>
                                    </AutoTooltip>
                                  </div>
                                </div>
                              </div>
                            </div>
                            ) : (
                              // LIST VIEW ITEM (Banner)
                              <div
                                key={banner.id}
                                className="group flex items-center gap-4 p-4 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-2xl hover:border-brand-500/50 dark:hover:border-brand-500/50 transition-all shadow-sm hover:shadow-md animate-fade-in"
                              >
                                {/* Thumbnail */}
                                <div
                                  className="w-32 h-16 flex-shrink-0 rounded-lg overflow-hidden relative shadow-inner bg-neutral-100 dark:bg-neutral-800"
                                  style={{
                                      background: banner.style_config?.background_image
                                      ? `url(${banner.style_config.background_image})`
                                      : `linear-gradient(to bottom right, ${banner.style_config?.background_color || '#0a66c2'}, ${banner.style_config?.background_color || '#0a66c2'}dd)`,
                                      backgroundSize: 'cover',
                                      backgroundPosition: 'center',
                                  }}
                                >
                                  {/* Overlay */}
                                  <div
                                      className="absolute inset-0"
                                      style={{
                                      background: `linear-gradient(to bottom right, rgba(0,0,0,${(banner.style_config?.overlay_opacity || 0.2) * 0.5}), rgba(0,0,0,${(banner.style_config?.overlay_opacity || 0.2) * 0.3}))`
                                      }}
                                  ></div>
                                </div>

                                {/* Info */}
                                <div className="flex-1 min-w-0 py-1">
                                  <h3 className="text-lg font-bold text-neutral-900 dark:text-white truncate mb-1.5">{banner.title}</h3>
                                  <div className="flex items-center gap-4 text-xs text-neutral-400 dark:text-neutral-500">
                                    <span className="flex items-center gap-1.5 bg-neutral-50 dark:bg-neutral-800 px-2 py-1 rounded-md border border-neutral-100 dark:border-neutral-800">
                                      <Clock size={12} />
                                      {new Date(banner.updated_at).toLocaleDateString()}
                                    </span>
                                    <span className="font-mono opacity-75">LinkedIn</span>
                                  </div>
                                </div>

                                {/* Actions */}
                                <div className="flex items-center gap-2 sm:gap-3 px-2">
                                  <button
                                    onClick={() => { setSelectedBanner(banner); setShowBannerEditor(true); }}
                                    className="p-2.5 text-neutral-600 dark:text-neutral-300 hover:bg-brand-50 dark:hover:bg-brand-900/20 hover:text-brand-600 dark:hover:text-brand-400 rounded-xl transition-all hover:scale-110 active:scale-95"
                                    title={t('action.edit')}
                                  >
                                    <Edit size={20} />
                                  </button>
                                  <button
                                    onClick={() => showToast('info', t('toast.info.downloadComingSoon'))}
                                    className="p-2.5 text-neutral-600 dark:text-neutral-300 hover:bg-indigo-50 dark:hover:bg-indigo-900/20 hover:text-indigo-600 dark:hover:text-indigo-400 rounded-xl transition-all hover:scale-110 active:scale-95"
                                    title={t('action.download')}
                                  >
                                    <Download size={20} />
                                  </button>
                                  <button
                                    onClick={() => deleteBanner(banner.id)}
                                    className="p-2.5 text-neutral-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-xl transition-all hover:scale-110 active:scale-95"
                                    title={t('action.delete')}
                                  >
                                    <Trash2 size={20} />
                                  </button>
                                </div>
                              </div>
                            )
                          ))}
                      </div>
                    </div>
                  )}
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
            )}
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

      {/* Modal de confirmation de suppression de CV */}
      {resumeToDelete && (
        <div
          className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/60 animate-fade-in"
          style={{
            backdropFilter: 'none',
            WebkitBackdropFilter: 'none',
            filter: 'none',
            WebkitFilter: 'none',
            MozFilter: 'none'
          } as React.CSSProperties}
          onClick={cancelDeleteResume}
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
              Supprimer le CV
            </h3>

            {/* Message */}
            <p className="text-center text-neutral-700 dark:text-neutral-300 mb-6">
              Êtes-vous sûr de vouloir supprimer ce CV ? Cette action est irréversible.
            </p>

            {/* BUTTONS */}
            <div className="flex gap-3">
              <button
                onClick={cancelDeleteResume}
                className="flex-1 px-4 py-3 rounded-xl border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 font-semibold hover:bg-neutral-50 dark:hover:bg-neutral-700 transition-all duration-200 hover:scale-105 active:scale-95 focus:outline-none focus:ring-2 focus:ring-neutral-500 focus:ring-offset-2"
              >
                Annuler
              </button>
              <button
                onClick={confirmDeleteResume}
                className="flex-1 px-4 py-3 rounded-xl bg-neutral-900 dark:bg-neutral-100 text-white dark:text-neutral-900 font-semibold hover:bg-neutral-800 dark:hover:bg-neutral-200 shadow-lg hover:shadow-xl transform hover:scale-105 active:scale-95 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-neutral-500 focus:ring-offset-2"
              >
                Supprimer
              </button>
            </div>
          </div>
        </div>
      )}

      {bannerToDelete && (
        <div
          className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/60 animate-fade-in"
          style={{
            backdropFilter: 'none',
            WebkitBackdropFilter: 'none',
            filter: 'none',
            WebkitFilter: 'none',
            MozFilter: 'none'
          } as React.CSSProperties}
          onClick={cancelDeleteBanner}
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
              Supprimer la bannière
            </h3>

            {/* Message */}
            <p className="text-center text-neutral-700 dark:text-neutral-300 mb-6">
              Êtes-vous sûr de vouloir supprimer cette bannière ? Cette action est irréversible.
            </p>

            {/* BUTTONS */}
            <div className="flex gap-3">
              <button
                onClick={cancelDeleteBanner}
                className="flex-1 px-4 py-3 rounded-xl border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 font-semibold hover:bg-neutral-50 dark:hover:bg-neutral-700 transition-all duration-200 hover:scale-105 active:scale-95 focus:outline-none focus:ring-2 focus:ring-neutral-500 focus:ring-offset-2"
              >
                Annuler
              </button>
              <button
                onClick={confirmDeleteBanner}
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
