import { supabase } from '../lib/supabase';
import { logger } from '../lib/logger';

/**
 * Système de heartbeat pour maintenir le projet Supabase actif
 * Évite la suspension automatique après 7 jours d'inactivité
 */
class HeartbeatService {
  private intervalId: ReturnType<typeof setInterval> | null = null;
  private readonly INTERVAL_MS = 6 * 24 * 60 * 60 * 1000; // 6 jours (pour être sûr avant les 7 jours)

  /**
   * Effectue une requête légère à Supabase pour maintenir l'activité
   */
  private async pingSupabase(): Promise<void> {
    try {
      // Requête très légère : juste vérifier la connexion
      const { error } = await supabase
        .from('portfolios')
        .select('id')
        .limit(1);

      if (error && error.code !== 'PGRST116') {
        // PGRST116 = "no rows returned" - c'est OK, on veut juste une requête
        logger.warn('Heartbeat: Erreur lors du ping', { error: error.message });
      } else {
        logger.debug('Heartbeat: Ping réussi - Projet maintenu actif');
      }
    } catch (err) {
      logger.error('Heartbeat: Erreur inattendue', err);
    }
  }

  /**
   * Démarre le service de heartbeat
   */
  start(): void {
    if (this.intervalId) {
      logger.warn('Heartbeat: Déjà démarré');
      return;
    }

    // Premier ping immédiat
    this.pingSupabase();

    // Puis ping tous les 6 jours
    this.intervalId = setInterval(() => {
      this.pingSupabase();
    }, this.INTERVAL_MS);

    logger.info('Heartbeat: Service démarré - Ping toutes les 6 jours');
  }

  /**
   * Arrête le service de heartbeat
   */
  stop(): void {
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
      logger.info('Heartbeat: Service arrêté');
    }
  }
}

// Instance singleton
export const heartbeatService = new HeartbeatService();

// Démarrer automatiquement en production
if (import.meta.env.PROD) {
  heartbeatService.start();
}

