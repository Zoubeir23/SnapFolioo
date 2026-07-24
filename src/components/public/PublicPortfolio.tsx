/**
 * ============================================================================
 * PORTFOLIO PUBLIC - SNAPFOLIOO
 * ============================================================================
 *
 * Composant pour afficher un portfolio en mode public (sans authentification).
 * Accessible via URL: /?portfolio=slug ou /?p=id
 * Inclut le compteur de vues et analytics.
 */

import React, { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabase';
import type { Portfolio } from '../../lib/supabase';
import { PortfolioPreview } from '../portfolio/PortfolioPreview';
import { Loading } from '../common/Loading';
import { Eye, Share2, ExternalLink } from 'lucide-react';
import { useToast } from '../../contexts/ToastContext';
import { DarkModeProvider } from '../../hooks/useDarkMode';
import { ContactForm } from '../common/ContactForm';
import { SEO } from '../common/SEO';

interface PublicPortfolioProps {
  portfolioId?: string;
  portfolioSlug?: string;
}

export function PublicPortfolio({ portfolioId, portfolioSlug }: PublicPortfolioProps) {
  const [portfolio, setPortfolio] = useState<Portfolio | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [viewsCount, setViewsCount] = useState(0);
  const { showToast } = useToast();

  // Charger le portfolio
  useEffect(() => {
    let mounted = true;

    const loadPortfolio = async () => {
      try {
        setLoading(true);
        setError(null);

        let query = supabase
          .from('portfolios')
          .select('*')
          .eq('is_published', true)
          .single();

        if (portfolioSlug) {
          query = query.eq('slug', portfolioSlug);
        } else if (portfolioId) {
          query = query.eq('id', portfolioId);
        } else {
          throw new Error('Portfolio ID ou slug requis');
        }

        const { data, error: fetchError } = await query;

        if (fetchError) {
          throw fetchError;
        }

        if (!data) {
          throw new Error('Portfolio non trouvé ou non publié');
        }

        if (mounted) {
          setPortfolio(data);
          setViewsCount(data.views_count || 0);
        }

        // Incrémenter le compteur de vues
        await incrementViews(data.id);
      } catch (err) {
        console.error('Erreur de chargement du portfolio:', err);
        if (mounted) {
          setError(
            err instanceof Error
              ? err.message
              : 'Impossible de charger le portfolio'
          );
        }
      } finally {
        if (mounted) {
          setLoading(false);
        }
      }
    };

    loadPortfolio();

    return () => {
      mounted = false;
    };
  }, [portfolioId, portfolioSlug]);

  // Incrémenter le compteur de vues
  const incrementViews = async (id: string) => {
    try {
      // Vérifier si déjà vu aujourd'hui (localStorage)
      const viewKey = `portfolio_${id}_viewed`;
      const lastViewed = localStorage.getItem(viewKey);
      const today = new Date().toDateString();

      if (lastViewed === today) {
        // Déjà vu aujourd'hui, ne pas compter
        return;
      }

      // Incrémenter les vues dans la base de données
      const { data, error } = await supabase.rpc('increment_portfolio_views', {
        portfolio_id: id
      });

      if (!error && data) {
        setViewsCount((prev) => prev + 1);
        localStorage.setItem(viewKey, today);
      }
    } catch (err) {
      console.error('Erreur lors de l\'incrémentation des vues:', err);
    }
  };

  // Partager le portfolio
  const handleShare = async () => {
    const url = window.location.href;

    if (navigator.share) {
      try {
        await navigator.share({
          title: portfolio?.title || 'Portfolio',
          text: `Découvrez mon portfolio : ${portfolio?.title}`,
          url: url
        });
        showToast('Portfolio partagé avec succès', 'success');
      } catch (err) {
        if ((err as Error).name !== 'AbortError') {
          copyToClipboard(url);
        }
      }
    } else {
      copyToClipboard(url);
    }
  };

  // Copier dans le presse-papiers
  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      showToast('Lien copié dans le presse-papiers', 'success');
    } catch (err) {
      showToast('Erreur lors de la copie du lien', 'error');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-neutral-50 dark:bg-neutral-950">
        <Loading fullScreen text="Chargement du portfolio..." />
      </div>
    );
  }

  if (error || !portfolio) {
    return (
      <div className="min-h-screen bg-neutral-50 dark:bg-neutral-950 flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-2xl p-8 text-center">
          <div className="w-16 h-16 bg-red-100 dark:bg-red-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
            <ExternalLink className="w-8 h-8 text-red-600 dark:text-red-400" />
          </div>
          <h2 className="text-2xl font-bold text-neutral-900 dark:text-white mb-2">
            Portfolio introuvable
          </h2>
          <p className="text-neutral-600 dark:text-neutral-400 mb-6">
            {error || 'Ce portfolio n\'existe pas ou n\'est pas publié.'}
          </p>
          <a
            href="/"
            className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-colors"
          >
            Retour à l'accueil
          </a>
        </div>
      </div>
    );
  }

  // Générer l'URL publique
  const publicUrl = portfolioSlug
    ? `${window.location.origin}/?portfolio=${portfolioSlug}`
    : `${window.location.origin}/?p=${portfolioId}`;

  return (
    <DarkModeProvider>
      <div className="min-h-screen bg-neutral-50 dark:bg-neutral-950">
        {/* SEO */}
        <SEO
          title={portfolio.title}
          description={
            portfolio.profile_data?.bio ||
            `Découvrez le portfolio de ${portfolio.profile_data?.name || 'ce professionnel'}`
          }
          url={publicUrl}
          image={
            portfolio.hero_data?.backgroundImage ||
            portfolio.profile_data?.avatar ||
            undefined
          }
          type="profile"
        />

        {/* Barre supérieure avec stats */}
        <div className="sticky top-0 z-50 bg-white/80 dark:bg-neutral-900/80 backdrop-blur-lg border-b border-neutral-200 dark:border-neutral-800">
          <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <h1 className="text-lg font-bold text-neutral-900 dark:text-white">
                {portfolio.title}
              </h1>
              <div className="flex items-center gap-2 text-sm text-neutral-600 dark:text-neutral-400">
                <Eye className="w-4 h-4" />
                <span>{viewsCount} vues</span>
              </div>
            </div>

            <button
              onClick={handleShare}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors"
            >
              <Share2 className="w-4 h-4" />
              <span className="hidden sm:inline">Partager</span>
            </button>
          </div>
        </div>

        {/* Contenu du portfolio */}
        <div className="max-w-7xl mx-auto">
          <PortfolioPreview portfolio={portfolio} />
        </div>

        {/* Formulaire de contact */}
        <div className="max-w-2xl mx-auto px-4 py-12">
          <ContactForm
            portfolioId={portfolio.id}
            recipientEmail={portfolio.profile_data?.email}
          />
        </div>

        {/* Footer */}
        <footer className="bg-white dark:bg-neutral-900 border-t border-neutral-200 dark:border-neutral-800 py-8">
          <div className="max-w-7xl mx-auto px-4 text-center">
            <p className="text-neutral-600 dark:text-neutral-400 mb-4">
              Créé avec{' '}
              <a
                href="/"
                className="text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 font-semibold transition-colors"
              >
                SnapFolioo
              </a>
            </p>
            <a
              href="/"
              className="inline-flex items-center gap-2 px-6 py-3 bg-neutral-900 dark:bg-white hover:bg-neutral-800 dark:hover:bg-neutral-100 text-white dark:text-neutral-900 font-semibold rounded-lg transition-colors"
            >
              Créer mon portfolio
            </a>
          </div>
        </footer>
      </div>
    </DarkModeProvider>
  );
}
