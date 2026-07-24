import { X, AlertCircle, ExternalLink } from 'lucide-react';
import React, { useEffect } from 'react';
import { formatError, ErrorMessage } from '../../utils/errorMessages';

interface ErrorNotificationProps {
  error: string | Error | unknown;
  onClose: () => void;
  duration?: number;
  onAction?: () => void;
}

export function ErrorNotification({ error, onClose, duration = 7000, onAction }: ErrorNotificationProps) {
  const errorData: ErrorMessage = formatError(error);

  useEffect(() => {
    const timer = setTimeout(onClose, duration);
    return () => clearTimeout(timer);
  }, [duration, onClose]);

  return (
    <div className="fixed top-4 right-4 z-50 max-w-md animate-slide-in">
      <div className="bg-red-50 dark:bg-red-900/20 border-2 border-red-200 dark:border-red-800 rounded-2xl p-5 shadow-error-glow backdrop-blur-sm">
        <div className="flex items-start gap-4">
          {/* Icon avec emoji */}
          <div className="flex-shrink-0 w-12 h-12 bg-red-100 dark:bg-red-900/40 rounded-xl flex items-center justify-center text-2xl">
            {errorData.icon}
          </div>

          {/* Contenu */}
          <div className="flex-1 min-w-0">
            <h3 className="font-bold text-red-900 dark:text-red-200 mb-1.5 text-base">
              {errorData.title}
            </h3>
            <p className="text-sm text-red-700 dark:text-red-300 leading-relaxed mb-3">
              {errorData.message}
            </p>

            {/* Actions */}
            <div className="flex items-center gap-2 flex-wrap">
              {errorData.action && (
                <button
                  onClick={() => {
                    onAction?.();
                    onClose();
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-red-600 hover:bg-red-700 dark:bg-red-700 dark:hover:bg-red-600 text-white text-xs font-semibold rounded-lg transition-colors"
                >
                  {errorData.action}
                </button>
              )}

              {errorData.helpLink && (
                <a
                  href={errorData.helpLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs text-red-700 dark:text-red-300 hover:text-red-900 dark:hover:text-red-100 font-medium transition-colors"
                >
                  Aide
                  <ExternalLink className="w-3 h-3" />
                </a>
              )}
            </div>
          </div>

          {/* Bouton fermer */}
          <button
            onClick={onClose}
            className="flex-shrink-0 p-1.5 text-red-400 hover:text-red-600 dark:text-red-500 dark:hover:text-red-300 hover:bg-red-100 dark:hover:bg-red-900/40 rounded-lg transition-all"
            aria-label="Fermer la notification"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
