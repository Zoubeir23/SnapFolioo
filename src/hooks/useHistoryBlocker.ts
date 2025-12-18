import { useEffect } from 'react';

/**
 * Bloque la navigation en arrière du navigateur pour éviter les erreurs
 * Utile après des redirections OAuth ou des actions critiques
 */
export function useHistoryBlocker(block: boolean = true) {
  useEffect(() => {
    if (!block) return;

    // Empêcher le retour en arrière
    const handlePopState = (event: PopStateEvent) => {
      // Empêcher le retour en arrière et remplacer l'état actuel
      window.history.pushState(null, '', window.location.href);
    };

    // Ajouter un état à l'historique pour pouvoir le bloquer
    window.history.pushState(null, '', window.location.href);
    
    window.addEventListener('popstate', handlePopState);

    return () => {
      window.removeEventListener('popstate', handlePopState);
    };
  }, [block]);
}

/**
 * Remplace l'URL actuelle sans ajouter d'entrée à l'historique
 * Utile pour nettoyer les paramètres OAuth après authentification
 */
export function replaceUrlWithoutHistory(url: string) {
  window.history.replaceState(null, '', url);
}

