// src/services/resume.service.ts
// Service centralisé pour la gestion des CV

import { supabase, Resume } from '../lib/supabase';
import { logger } from '../lib/logger';

export type ResumeStatus = 'draft' | 'published' | 'archived';

export class ResumeService {
  private static readonly TABLE = 'resumes';
  private static readonly MAX_RESUMES_PER_USER = 50;

  /**
   * Récupère tous les CV d'un utilisateur
   */
  static async getUserResumes(userId: string, options?: {
    status?: ResumeStatus;
    search?: string;
    limit?: number;
    offset?: number;
  }) {
    try {
      let query = supabase
        .from(this.TABLE)
        .select('*', { count: 'exact' })
        .eq('user_id', userId);

      if (options?.status) {
        query = query.eq('status', options.status);
      }

      if (options?.search) {
        query = query.ilike('title', `%${options.search}%`);
      }

      query = query.order('updated_at', { ascending: false });

      if (options?.limit) {
        const offset = options.offset || 0;
        query = query.range(offset, offset + options.limit - 1);
      }

      const { data, error, count } = await query;
      if (error) throw error;

      return { data: data || [], total: count || 0 };
    } catch (error) {
      logger.error('Erreur getUserResumes', { error, userId });
      throw new Error('Impossible de charger les CV');
    }
  }

  /**
   * Crée un nouveau CV
   */
  static async createResume(userId: string, data: Partial<Resume>) {
    try {
      // Vérifier le quota
      await this.checkUserQuota(userId);

      // Validation
      this.validateResumeData(data);

      const newResume = {
        user_id: userId,
        status: 'draft' as ResumeStatus,
        ...data,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      };

      const { data: created, error } = await supabase
        .from(this.TABLE)
        .insert(newResume)
        .select()
        .single();

      if (error) throw error;

      logger.info('CV créé', { resumeId: created.id, userId });
      return created;
    } catch (error) {
      logger.error('Erreur createResume', { error, userId });
      throw error;
    }
  }

  /**
   * Duplique un CV
   */
  static async duplicateResume(resumeId: string, userId: string, newTitle?: string) {
    try {
      const { data: original, error } = await supabase
        .from(this.TABLE)
        .select('*')
        .eq('id', resumeId)
        .eq('user_id', userId)
        .single();

      if (error || !original) throw new Error('CV introuvable');

      await this.checkUserQuota(userId);

      const { id, created_at, updated_at, ...resumeData } = original;
      const duplicate = {
        ...resumeData,
        title: newTitle || `${original.title} (Copie)`,
        status: 'draft' as ResumeStatus,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      };

      const { data, error: createError } = await supabase
        .from(this.TABLE)
        .insert(duplicate)
        .select()
        .single();

      if (createError) throw createError;

      logger.info('CV dupliqué', { originalId: resumeId, newId: data.id });
      return data;
    } catch (error) {
      logger.error('Erreur duplicateResume', { error, resumeId });
      throw error;
    }
  }

  /**
   * Archive un CV (soft delete)
   */
  static async archiveResume(resumeId: string, userId: string) {
    try {
      const { error } = await supabase
        .from(this.TABLE)
        .update({
          status: 'archived',
          archived_at: new Date().toISOString()
        })
        .eq('id', resumeId)
        .eq('user_id', userId);

      if (error) throw error;
      logger.info('CV archivé', { resumeId });
    } catch (error) {
      logger.error('Erreur archiveResume', { error, resumeId });
      throw error;
    }
  }

  /**
   * Change le statut d'un CV
   */
  static async changeStatus(
    resumeId: string,
    userId: string,
    newStatus: ResumeStatus
  ) {
    try {
      const updates: any = {
        status: newStatus,
        updated_at: new Date().toISOString()
      };

      if (newStatus === 'published') {
        updates.published_at = new Date().toISOString();
      }

      const { data, error } = await supabase
        .from(this.TABLE)
        .update(updates)
        .eq('id', resumeId)
        .eq('user_id', userId)
        .select()
        .single();

      if (error) throw error;

      logger.info('Statut changé', { resumeId, newStatus });
      return data;
    } catch (error) {
      logger.error('Erreur changeStatus', { error, resumeId });
      throw error;
    }
  }

  // --- Privates ---

  private static async checkUserQuota(userId: string) {
    const { count } = await supabase
      .from(this.TABLE)
      .select('*', { count: 'exact', head: true })
      .eq('user_id', userId)
      .neq('status', 'archived');

    if (count && count >= this.MAX_RESUMES_PER_USER) {
      throw new Error(`Limite atteinte: ${this.MAX_RESUMES_PER_USER} CV maximum`);
    }
  }

  private static validateResumeData(data: any) {
    if (!data.title?.trim()) {
      throw new Error('Le titre est requis');
    }
    if (data.title.length > 100) {
      throw new Error('Le titre est trop long');
    }
  }
}
