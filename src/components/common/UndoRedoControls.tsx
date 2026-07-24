/**
 * ============================================================================
 * CONTRÔLES UNDO/REDO - SNAPFOLIOO
 * ============================================================================
 *
 * Composant UI pour afficher les boutons Undo/Redo dans les éditeurs.
 */

import React from 'react';
import { Undo2, Redo2 } from 'lucide-react';

interface UndoRedoControlsProps {
  canUndo: boolean;
  canRedo: boolean;
  onUndo: () => void;
  onRedo: () => void;
  historySize?: number;
  futureSize?: number;
  showCounts?: boolean;
  className?: string;
  variant?: 'default' | 'compact' | 'minimal';
}

export function UndoRedoControls({
  canUndo,
  canRedo,
  onUndo,
  onRedo,
  historySize = 0,
  futureSize = 0,
  showCounts = false,
  className = '',
  variant = 'default'
}: UndoRedoControlsProps) {
  const isMac = navigator.platform.toUpperCase().indexOf('MAC') >= 0;
  const undoShortcut = isMac ? '⌘Z' : 'Ctrl+Z';
  const redoShortcut = isMac ? '⌘⇧Z' : 'Ctrl+Y';

  if (variant === 'minimal') {
    return (
      <div className={`flex items-center gap-1 ${className}`}>
        <button
          type="button"
          onClick={onUndo}
          disabled={!canUndo}
          title={`Annuler (${undoShortcut})`}
          className="p-1.5 rounded hover:bg-neutral-100 dark:hover:bg-neutral-800 disabled:opacity-40 disabled:cursor-not-allowed text-neutral-600 dark:text-neutral-400 transition-colors"
          aria-label="Annuler"
        >
          <Undo2 className="w-4 h-4" />
        </button>
        <button
          type="button"
          onClick={onRedo}
          disabled={!canRedo}
          title={`Refaire (${redoShortcut})`}
          className="p-1.5 rounded hover:bg-neutral-100 dark:hover:bg-neutral-800 disabled:opacity-40 disabled:cursor-not-allowed text-neutral-600 dark:text-neutral-400 transition-colors"
          aria-label="Refaire"
        >
          <Redo2 className="w-4 h-4" />
        </button>
      </div>
    );
  }

  if (variant === 'compact') {
    return (
      <div className={`flex items-center gap-2 ${className}`}>
        <button
          type="button"
          onClick={onUndo}
          disabled={!canUndo}
          title={`Annuler (${undoShortcut})`}
          className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 hover:bg-neutral-50 dark:hover:bg-neutral-700 disabled:opacity-40 disabled:cursor-not-allowed text-neutral-700 dark:text-neutral-300 text-sm font-medium transition-all"
          aria-label="Annuler"
        >
          <Undo2 className="w-4 h-4" />
          <span className="hidden sm:inline">Annuler</span>
        </button>
        <button
          type="button"
          onClick={onRedo}
          disabled={!canRedo}
          title={`Refaire (${redoShortcut})`}
          className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 hover:bg-neutral-50 dark:hover:bg-neutral-700 disabled:opacity-40 disabled:cursor-not-allowed text-neutral-700 dark:text-neutral-300 text-sm font-medium transition-all"
          aria-label="Refaire"
        >
          <Redo2 className="w-4 h-4" />
          <span className="hidden sm:inline">Refaire</span>
        </button>
      </div>
    );
  }

  // Default variant
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <div className="flex items-center gap-1 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-lg p-1 shadow-sm">
        <button
          type="button"
          onClick={onUndo}
          disabled={!canUndo}
          title={`Annuler (${undoShortcut})`}
          className="flex items-center gap-2 px-3 py-2 rounded-md hover:bg-neutral-100 dark:hover:bg-neutral-800 disabled:opacity-40 disabled:cursor-not-allowed text-neutral-700 dark:text-neutral-300 text-sm font-medium transition-all group"
          aria-label="Annuler"
        >
          <Undo2 className="w-4 h-4 group-hover:scale-110 transition-transform" />
          <span>Annuler</span>
          {showCounts && historySize > 0 && (
            <span className="ml-1 px-1.5 py-0.5 bg-neutral-200 dark:bg-neutral-700 rounded text-xs">
              {historySize}
            </span>
          )}
        </button>

        <div className="w-px h-6 bg-neutral-200 dark:bg-neutral-700" />

        <button
          type="button"
          onClick={onRedo}
          disabled={!canRedo}
          title={`Refaire (${redoShortcut})`}
          className="flex items-center gap-2 px-3 py-2 rounded-md hover:bg-neutral-100 dark:hover:bg-neutral-800 disabled:opacity-40 disabled:cursor-not-allowed text-neutral-700 dark:text-neutral-300 text-sm font-medium transition-all group"
          aria-label="Refaire"
        >
          <Redo2 className="w-4 h-4 group-hover:scale-110 transition-transform" />
          <span>Refaire</span>
          {showCounts && futureSize > 0 && (
            <span className="ml-1 px-1.5 py-0.5 bg-neutral-200 dark:bg-neutral-700 rounded text-xs">
              {futureSize}
            </span>
          )}
        </button>
      </div>

      {showCounts && (
        <div className="text-xs text-neutral-500 dark:text-neutral-400 hidden lg:block">
          Historique: {historySize} | Futur: {futureSize}
        </div>
      )}
    </div>
  );
}
