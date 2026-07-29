/**
 * ============================================================================
 * HOOK UNDO/REDO - SNAPFOLIOO
 * ============================================================================
 *
 * Hook personnalisé pour gérer l'historique Undo/Redo dans les éditeurs.
 * Implémente le pattern Command avec history stack.
 *
 * Features:
 * - Stack d'historique avec limite configurable
 * - Undo/Redo avec raccourcis clavier (Ctrl+Z / Ctrl+Y)
 * - Debouncing automatique pour éviter les commits trop fréquents
 * - Fusion automatique des changements rapides
 * - État de la stack (canUndo, canRedo)
 */

import { useState, useCallback, useEffect, useRef } from 'react';
import { useToast } from '../contexts/ToastContext';

interface UseUndoRedoOptions<T> {
  /**
   * État initial
   */
  initialState: T;

  /**
   * Taille maximale de l'historique (par défaut: 50)
   */
  maxHistorySize?: number;

  /**
   * Délai de debounce en ms pour fusionner les changements rapides (par défaut: 300ms)
   */
  debounceDelay?: number;

  /**
   * Callback appelé quand l'état change
   */
  onChange?: (state: T) => void;

  /**
   * Callback appelé quand undo est exécuté
   */
  onUndo?: (state: T) => void;

  /**
   * Callback appelé quand redo est exécuté
   */
  onRedo?: (state: T) => void;

  /**
   * Activer les raccourcis clavier (par défaut: true)
   */
  enableKeyboardShortcuts?: boolean;

  /**
   * Afficher les toasts pour undo/redo (par défaut: false)
   */
  showToasts?: boolean;
}

interface HistoryState<T> {
  past: T[];
  present: T;
  future: T[];
}

export function useUndoRedo<T>({
  initialState,
  maxHistorySize = 50,
  debounceDelay = 300,
  onChange,
  onUndo,
  onRedo,
  enableKeyboardShortcuts = true,
  showToasts = false
}: UseUndoRedoOptions<T>) {
  const { showToast } = useToast();

  // État de l'historique
  const [history, setHistory] = useState<HistoryState<T>>({
    past: [],
    present: initialState,
    future: []
  });

  // Référence pour le debounce
  const debounceTimerRef = useRef<NodeJS.Timeout | null>(null);
  const pendingStateRef = useRef<T | null>(null);

  /**
   * État actuel
   */
  const state = history.present;

  /**
   * Peut annuler (undo)
   */
  const canUndo = history.past.length > 0;

  /**
   * Peut refaire (redo)
   */
  const canRedo = history.future.length > 0;

  /**
   * Met à jour l'état avec debounce
   */
  const setState = useCallback(
    (newState: T | ((prev: T) => T), options?: { immediate?: boolean }) => {
      const resolvedState =
        typeof newState === 'function'
          ? (newState as (prev: T) => T)(history.present)
          : newState;

      // Si immediate est true, commit directement
      if (options?.immediate) {
        setHistory((current) => {
          const newPast = [...current.past, current.present];

          // Limiter la taille de l'historique
          if (newPast.length > maxHistorySize) {
            newPast.shift();
          }

          return {
            past: newPast,
            present: resolvedState,
            future: [] // Réinitialiser le future quand on fait un nouveau changement
          };
        });

        if (onChange) {
          onChange(resolvedState);
        }

        return;
      }

      // Sinon, utiliser le debounce
      pendingStateRef.current = resolvedState;

      if (debounceTimerRef.current) {
        clearTimeout(debounceTimerRef.current);
      }

      debounceTimerRef.current = setTimeout(() => {
        if (pendingStateRef.current !== null) {
          setHistory((current) => {
            const newPast = [...current.past, current.present];

            // Limiter la taille de l'historique
            if (newPast.length > maxHistorySize) {
              newPast.shift();
            }

            return {
              past: newPast,
              present: pendingStateRef.current as T,
              future: []
            };
          });

          if (onChange) {
            onChange(pendingStateRef.current);
          }

          pendingStateRef.current = null;
        }
      }, debounceDelay);
    },
    [history.present, maxHistorySize, debounceDelay, onChange]
  );

  /**
   * Annuler (undo)
   */
  const undo = useCallback(() => {
    // Flush les changements pending avant undo
    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current);
      debounceTimerRef.current = null;
    }

    if (!canUndo) {
      if (showToasts) {
        showToast('info', 'Aucune action à annuler');
      }
      return;
    }

    setHistory((current) => {
      const previous = current.past[current.past.length - 1];
      const newPast = current.past.slice(0, current.past.length - 1);

      if (onUndo) {
        onUndo(previous);
      }

      if (showToasts) {
        showToast('success', 'Action annulée');
      }

      return {
        past: newPast,
        present: previous,
        future: [current.present, ...current.future]
      };
    });
  }, [canUndo, onUndo, showToasts, showToast]);

  /**
   * Refaire (redo)
   */
  const redo = useCallback(() => {
    // Flush les changements pending avant redo
    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current);
      debounceTimerRef.current = null;
    }

    if (!canRedo) {
      if (showToasts) {
        showToast('info', 'Aucune action à refaire');
      }
      return;
    }

    setHistory((current) => {
      const next = current.future[0];
      const newFuture = current.future.slice(1);

      if (onRedo) {
        onRedo(next);
      }

      if (showToasts) {
        showToast('success', 'Action refaite');
      }

      return {
        past: [...current.past, current.present],
        present: next,
        future: newFuture
      };
    });
  }, [canRedo, onRedo, showToasts, showToast]);

  /**
   * Réinitialiser l'historique
   */
  const reset = useCallback(
    (newInitialState?: T) => {
      if (debounceTimerRef.current) {
        clearTimeout(debounceTimerRef.current);
        debounceTimerRef.current = null;
      }

      setHistory({
        past: [],
        present: newInitialState ?? initialState,
        future: []
      });
    },
    [initialState]
  );

  /**
   * Vider l'historique (garder l'état actuel)
   */
  const clearHistory = useCallback(() => {
    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current);
      debounceTimerRef.current = null;
    }

    setHistory((current) => ({
      past: [],
      present: current.present,
      future: []
    }));
  }, []);

  /**
   * Raccourcis clavier
   */
  useEffect(() => {
    if (!enableKeyboardShortcuts) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      const isMac = navigator.platform.toUpperCase().indexOf('MAC') >= 0;
      const cmdKey = isMac ? e.metaKey : e.ctrlKey;

      // Ctrl+Z / Cmd+Z = Undo
      if (cmdKey && e.key === 'z' && !e.shiftKey) {
        e.preventDefault();
        undo();
      }

      // Ctrl+Y / Cmd+Shift+Z = Redo
      if ((cmdKey && e.key === 'y') || (cmdKey && e.shiftKey && e.key === 'z')) {
        e.preventDefault();
        redo();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [undo, redo, enableKeyboardShortcuts]);

  /**
   * Cleanup du debounce timer
   */
  useEffect(() => {
    return () => {
      if (debounceTimerRef.current) {
        clearTimeout(debounceTimerRef.current);
      }
    };
  }, []);

  return {
    // État
    state,
    setState,

    // Actions
    undo,
    redo,
    reset,
    clearHistory,

    // État de la stack
    canUndo,
    canRedo,
    historySize: history.past.length,
    futureSize: history.future.length
  };
}

/**
 * ============================================================================
 * HOOK UNDO/REDO POUR OBJETS PROFONDS
 * ============================================================================
 *
 * Variante du hook useUndoRedo qui compare les objets en profondeur
 * pour éviter les commits inutiles.
 */

export function useUndoRedoDeep<T>(
  options: UseUndoRedoOptions<T>
) {
  const areEqual = (a: T, b: T): boolean => {
    return JSON.stringify(a) === JSON.stringify(b);
  };

  const setStateWithComparison = useCallback(
    (
      newState: T | ((prev: T) => T),
      setStateOriginal: (state: T | ((prev: T) => T), options?: { immediate?: boolean }) => void,
      currentState: T
    ) => {
      const resolvedState =
        typeof newState === 'function'
          ? (newState as (prev: T) => T)(currentState)
          : newState;

      // Ne commit que si l'état a changé
      if (!areEqual(resolvedState, currentState)) {
        setStateOriginal(resolvedState);
      }
    },
    []
  );

  const undoRedoHook = useUndoRedo<T>(options);

  return {
    ...undoRedoHook,
    setState: (newState: T | ((prev: T) => T), opts?: { immediate?: boolean }) =>
      setStateWithComparison(newState, (state, options) => undoRedoHook.setState(state, options || opts), undoRedoHook.state)
  };
}
