import { useState, useEffect } from 'react';
import { Monitor, X, AlertTriangle } from 'lucide-react';
import { isMobileDevice } from '../../utils/deviceDetector';
import { useEscapeKey } from '../../hooks/useEscapeKey';

export function MobileWarning() {
  const [isMobile, setIsMobile] = useState(false);
  const [isDismissed, setIsDismissed] = useState(() => {
    // Vérifier si l'utilisateur a déjà ignoré l'avertissement dans cette session
    if (typeof window !== 'undefined') {
      return sessionStorage.getItem('mobile-warning-dismissed') === 'true';
    }
    return false;
  });

  useEffect(() => {
    // Détecter si on est sur mobile
    const checkMobile = () => {
      setIsMobile(isMobileDevice());
    };

    checkMobile();
    // Réécouter les changements de taille d'écran (rotation, redimensionnement)
    window.addEventListener('resize', checkMobile);
    
    return () => {
      window.removeEventListener('resize', checkMobile);
    };
  }, []);

  const handleDismiss = () => {
    setIsDismissed(true);
    if (typeof window !== 'undefined') {
      sessionStorage.setItem('mobile-warning-dismissed', 'true');
    }
  };

  useEscapeKey(handleDismiss, isMobile && !isDismissed);

  // Ne pas afficher si ce n'est pas un mobile ou si l'utilisateur a déjà ignoré l'avertissement
  if (!isMobile || isDismissed) {
    return null;
  }

  return (
    <div role="dialog" aria-modal="true" aria-label="Avertissement mobile" className="fixed inset-0 z-[99999] bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white dark:bg-neutral-900 rounded-2xl shadow-2xl border border-neutral-200 dark:border-neutral-800 max-w-md w-full p-6 sm:p-8 relative animate-fade-in">
        {/* Bouton de fermeture */}
        <button
          onClick={handleDismiss}
          className="absolute top-4 right-4 p-2 text-neutral-400 hover:text-neutral-600 dark:hover:text-neutral-300 transition-colors"
          aria-label="Fermer l'avertissement"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Icône */}
        <div className="flex justify-center mb-4">
          <div className="w-16 h-16 bg-amber-100 dark:bg-amber-900/30 rounded-full flex items-center justify-center">
            <AlertTriangle className="w-8 h-8 text-amber-600 dark:text-amber-400" />
          </div>
        </div>

        {/* Titre */}
        <h2 className="text-2xl font-bold text-neutral-900 dark:text-white text-center mb-3">
          Application non optimisée pour mobile
        </h2>

        {/* Message */}
        <div className="text-center mb-6">
          <p className="text-neutral-600 dark:text-neutral-400 text-base mb-4">
            Cette application est <strong className="text-neutral-900 dark:text-white">conseillée d'être utilisée sur un ordinateur</strong> ou une tablette pour une expérience optimale.
          </p>
          <div className="flex items-center justify-center gap-2 text-sm text-neutral-500 dark:text-neutral-500">
            <Monitor className="w-4 h-4" />
            <span>Pour une meilleure expérience, utilisez un ordinateur</span>
          </div>
        </div>

        {/* Boutons */}
        <div className="flex flex-col sm:flex-row gap-3">
          <button
            onClick={handleDismiss}
            className="flex-1 px-4 py-3 bg-neutral-100 dark:bg-neutral-800 hover:bg-neutral-200 dark:hover:bg-neutral-700 text-neutral-900 dark:text-white font-medium rounded-lg transition-colors"
          >
            Continuer quand même
          </button>
        </div>

        {/* Note supplémentaire */}
        <p className="text-xs text-neutral-500 dark:text-neutral-400 text-center mt-4">
          Vous pouvez continuer, mais certaines fonctionnalités peuvent être limitées.
        </p>
      </div>
    </div>
  );
}

