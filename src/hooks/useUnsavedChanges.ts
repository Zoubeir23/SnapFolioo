import { useEffect, useCallback } from 'react';

/**
 * Hook pour avertir l'utilisateur des changements non sauvegardés
 * Empêche la navigation accidentelle et la perte de données
 */
export function useUnsavedChanges(hasUnsavedChanges: boolean, message?: string) {
  const defaultMessage = 'Vous avez des modifications non sauvegardées. Voulez-vous vraiment quitter ?';

  // Empêcher la fermeture de l'onglet/fenêtre
  useEffect(() => {
    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      if (hasUnsavedChanges) {
        e.preventDefault();
        // Chrome requires returnValue to be set
        e.returnValue = message || defaultMessage;
        return message || defaultMessage;
      }
    };

    window.addEventListener('beforeunload', handleBeforeUnload);

    return () => {
      window.removeEventListener('beforeunload', handleBeforeUnload);
    };
  }, [hasUnsavedChanges, message, defaultMessage]);

  // Fonction pour vérifier avant de naviguer
  const confirmNavigation = useCallback(() => {
    if (hasUnsavedChanges) {
      return window.confirm(message || defaultMessage);
    }
    return true;
  }, [hasUnsavedChanges, message, defaultMessage]);

  return { confirmNavigation };
}
