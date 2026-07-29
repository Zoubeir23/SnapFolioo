/**
 * Logger service pour remplacer console.log en production
 * REFACTORED: Centralized logging with production safety
 *
 * En production, warn()/error() sont envoyes a Sentry si VITE_SENTRY_DSN
 * est configuree (voir src/lib/sentry.ts). Sans DSN, l'app fonctionne
 * normalement (aucune erreur, simple absence de monitoring externe).
 */

import { captureMessage, captureException } from './sentry';

type LogLevel = 'debug' | 'info' | 'warn' | 'error';

class Logger {
  private isDev = import.meta.env.DEV;
  private isProd = import.meta.env.PROD;

  private formatMessage(level: LogLevel, message: string, data?: unknown): string {
    const timestamp = new Date().toISOString();
    const prefix = `[${timestamp}] [${level.toUpperCase()}]`;

    if (data) {
      return `${prefix} ${message}\n${JSON.stringify(data, null, 2)}`;
    }

    return `${prefix} ${message}`;
  }

  private sanitizeData(data: unknown): unknown {
    // Masquer les données sensibles en production
    if (this.isProd && data) {
      const dataStr = JSON.stringify(data);
      // Masquer les emails, tokens, passwords
      return dataStr
        .replace(/email["\s:]+([^",\s}]+)/gi, 'email": "[REDACTED]"')
        .replace(/password["\s:]+([^",\s}]+)/gi, 'password": "[REDACTED]"')
        .replace(/token["\s:]+([^",\s}]+)/gi, 'token": "[REDACTED]"')
        .replace(/key["\s:]+([^",\s}]+)/gi, 'key": "[REDACTED]"');
    }
    return data;
  }

  debug(message: string, data?: unknown): void {
    if (this.isDev) {
      console.debug(this.formatMessage('debug', message, data));
    }
  }

  info(message: string, data?: unknown): void {
    if (this.isDev) {
      console.info(this.formatMessage('info', message, data));
    }
  }

  warn(message: string, data?: unknown): void {
    const sanitized = this.sanitizeData(data);
    if (this.isDev) {
      console.warn(this.formatMessage('warn', message, sanitized));
    } else {
      captureMessage(message, 'warning', sanitized);
    }
  }

  error(message: string, error?: unknown): void {
    const sanitized = this.sanitizeData(error);

    if (this.isDev) {
      console.error(this.formatMessage('error', message, sanitized));
    } else {
      captureException(message, error, sanitized);
      console.error(message); // Minimum pour le debugging en prod
    }
  }
}

// Export singleton instance
export const logger = new Logger();

// Export functions for convenience
export const logDebug = (message: string, data?: unknown) => logger.debug(message, data);
export const logInfo = (message: string, data?: unknown) => logger.info(message, data);
export const logWarn = (message: string, data?: unknown) => logger.warn(message, data);
export const logError = (message: string, error?: unknown) => logger.error(message, error);
