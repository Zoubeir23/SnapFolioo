import { Trash2 } from 'lucide-react';

interface DeleteConfirmationModalProps {
  title: string;
  message: string;
  ariaLabel: string;
  onConfirm: () => void;
  onCancel: () => void;
}

/**
 * Modale de confirmation de suppression partagee par Dashboard.tsx
 * (portfolio, CV, banniere). Meme structure visuelle repetee 3 fois
 * dans le composant d'origine, seule differait le texte/les handlers.
 */
export function DeleteConfirmationModal({
  title,
  message,
  ariaLabel,
  onConfirm,
  onCancel,
}: DeleteConfirmationModalProps) {
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={ariaLabel}
      className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/60 animate-fade-in"
      style={{
        backdropFilter: 'none',
        WebkitBackdropFilter: 'none',
        filter: 'none',
        WebkitFilter: 'none',
        MozFilter: 'none'
      } as React.CSSProperties}
      onClick={onCancel}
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
          {title}
        </h3>

        {/* Message */}
        <p className="text-center text-neutral-700 dark:text-neutral-300 mb-6">
          {message}
        </p>

        {/* BUTTONS */}
        <div className="flex gap-3">
          <button
            onClick={onCancel}
            className="flex-1 px-4 py-3 rounded-xl border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 font-semibold hover:bg-neutral-50 dark:hover:bg-neutral-700 transition-all duration-200 hover:scale-105 active:scale-95 focus:outline-none focus:ring-2 focus:ring-neutral-500 focus:ring-offset-2"
          >
            Annuler
          </button>
          <button
            onClick={onConfirm}
            className="flex-1 px-4 py-3 rounded-xl bg-neutral-900 dark:bg-neutral-100 text-white dark:text-neutral-900 font-semibold hover:bg-neutral-800 dark:hover:bg-neutral-200 shadow-lg hover:shadow-xl transform hover:scale-105 active:scale-95 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-neutral-500 focus:ring-offset-2"
          >
            Supprimer
          </button>
        </div>
      </div>
    </div>
  );
}
