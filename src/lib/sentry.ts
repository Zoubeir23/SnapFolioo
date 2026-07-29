/**
 * Integration Sentry pour le suivi des erreurs de production.
 *
 * Sans VITE_SENTRY_DSN configuree, toutes les fonctions de ce module
 * sont des no-op : l'application fonctionne normalement, simplement
 * sans visibilite externe sur les erreurs de production.
 */
import * as Sentry from '@sentry/react';

const dsn = import.meta.env.VITE_SENTRY_DSN;
let initialized = false;

/**
 * Initialise Sentry si une DSN est configuree. A appeler une seule fois
 * au demarrage de l'application (voir main.tsx).
 */
export function initSentry(): void {
  if (!dsn || initialized) return;

  Sentry.init({
    dsn,
    environment: import.meta.env.MODE,
    tracesSampleRate: 0.1,
  });

  initialized = true;
}

/**
 * @param error Erreur d'origine (conservee pour le stack trace Sentry)
 * @param sanitizedContext Contexte deja passe par sanitizeData() (emails/
 *   passwords/tokens/keys masques) : c'est CE contexte, jamais `error` brut,
 *   qui doit etre attache a l'evenement envoye au service tiers Sentry.
 */
export function captureException(message: string, error?: unknown, sanitizedContext?: unknown): void {
  if (!dsn) return;

  Sentry.withScope((scope) => {
    scope.setLevel('error');
    if (sanitizedContext !== undefined) {
      scope.setExtra('context', sanitizedContext);
    }
    Sentry.captureException(error instanceof Error ? error : new Error(message));
  });
}

export function captureMessage(message: string, level: 'warning' | 'info' = 'warning', data?: unknown): void {
  if (!dsn) return;

  Sentry.withScope((scope) => {
    scope.setLevel(level);
    if (data !== undefined) {
      scope.setExtra('context', data);
    }
    Sentry.captureMessage(message);
  });
}
