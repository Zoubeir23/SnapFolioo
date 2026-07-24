/**
 * Service métier pour la gestion des CV
 * Responsabilités:
 * - CRUD avec validation
 * - Gestion des quotas
 * - Gestion du cycle de vie (draft → published → archived)
 * - Duplication intelligente
 * - Analytics
 */

import { supabase } from '../lib/supabase';
import { logger } from '../lib/logger';
import type {
  ResumeWithAnalytics,
  ResumeCreateData,
  ResumeUpdateData,
  ResumeFilters,
  ResumePagination,
  ResumeServiceResult,
  UserQuota,
  ResumeStatus,
} from '../types/resume.types';

const MAX_RESUMES_PER_USER = 50;

export class ResumeService {
  /**
   * Vérifie le quota de l'utilisateur
   */
  static async checkUserQuota(userId: string): Promise<ResumeServiceResult<UserQuota>> {
    try {
      const { count, error } = await supabase
        .from('resumes')
        .select('*', { count: 'exact', head: true })
        .eq('user_id', userId)
        .neq('status', 'archived'); // Ne pas compter les archivés

      if (error) throw error;

      const current = count || 0;
      return {
        data: {
          current,
          limit: MAX_RESUMES_PER_USER,
          canCreate: current < MAX_RESUMES_PER_USER,
        },
      };
    } catch (error) {
      logger.error('Erreur vérification quota', { error, userId });
      return {
        error: 'Impossible de vérifier le quota',
        code: 'QUOTA_CHECK_FAILED',
      };
    }
  }

  /**
   * Récupère les CV d'un utilisateur avec filtres et pagination
   */
  static async getUserResumes(
    userId: string,
    filters: ResumeFilters = {},
    pagination: Partial<ResumePagination> = {}
  ): Promise<ResumeServiceResult<{ resumes: ResumeWithAnalytics[]; pagination: ResumePagination }>> {
    try {
      const page = pagination.page || 1;
      const limit = pagination.limit || 20;
      const from = (page - 1) * limit;
      const to = from + limit - 1;

      let query = supabase
        .from('resumes')
        .select('*', { count: 'exact' })
        .eq('user_id', userId);

      // Filtres
      if (filters.status && filters.status.length > 0) {
        query = query.in('status', filters.status);
      } else {
        // Par défaut, exclure les archivés
        query = query.neq('status', 'archived');
      }

      if (filters.search) {
        query = query.ilike('title', `%${filters.search}%`);
      }

      if (filters.template_id) {
        query = query.eq('template_id', filters.template_id);
      }

      if (filters.date_from) {
        query = query.gte('created_at', filters.date_from);
      }

      if (filters.date_to) {
        query = query.lte('created_at', filters.date_to);
      }

      // Tri par défaut: plus récents en premier
      query = query.order('updated_at', { ascending: false });

      const { data, count, error } = await query.range(from, to);

      if (error) throw error;

      const totalPages = Math.ceil((count || 0) / limit);

      return {
        data: {
          resumes: (data || []) as ResumeWithAnalytics[],
          pagination: {
            page,
            limit,
            total: count || 0,
            totalPages,
          },
        },
      };
    } catch (error) {
      logger.error('Erreur chargement CV', { error, userId, filters });
      return {
        error: 'Impossible de charger les CV',
        code: 'LOAD_RESUMES_FAILED',
      };
    }
  }

  /**
   * Récupère un CV par ID
   */
  static async getResumeById(
    resumeId: string,
    userId: string
  ): Promise<ResumeServiceResult<ResumeWithAnalytics>> {
    try {
      const { data, error } = await supabase
        .from('resumes')
        .select('*')
        .eq('id', resumeId)
        .eq('user_id', userId)
        .single();

      if (error) throw error;

      if (!data) {
        return {
          error: 'CV non trouvé',
          code: 'RESUME_NOT_FOUND',
        };
      }

      return { data: data as ResumeWithAnalytics };
    } catch (error) {
      logger.error('Erreur récupération CV', { error, resumeId, userId });
      return {
        error: 'Impossible de récupérer le CV',
        code: 'GET_RESUME_FAILED',
      };
    }
  }

  /**
   * Crée un nouveau CV
   */
  static async createResume(
    userId: string,
    data: ResumeCreateData
  ): Promise<ResumeServiceResult<ResumeWithAnalytics>> {
    try {
      // Vérifier le quota
      const quotaCheck = await this.checkUserQuota(userId);
      if (quotaCheck.error || !quotaCheck.data?.canCreate) {
        return {
          error: `Quota atteint (${MAX_RESUMES_PER_USER} CV maximum)`,
          code: 'QUOTA_EXCEEDED',
        };
      }

      // Validation basique
      if (!data.title || data.title.trim().length === 0) {
        return {
          error: 'Le titre est obligatoire',
          code: 'INVALID_TITLE',
        };
      }

      const { data: resume, error } = await supabase
        .from('resumes')
        .insert([
          {
            user_id: userId,
            status: 'draft', // Toujours créer en draft
            version: 1,
            ...data,
          },
        ])
        .select()
        .single();

      if (error) throw error;

      logger.info('CV créé', { userId, resumeId: resume.id, title: data.title });

      return { data: resume as ResumeWithAnalytics };
    } catch (error) {
      logger.error('Erreur création CV', { error, userId, data });
      return {
        error: 'Impossible de créer le CV',
        code: 'CREATE_RESUME_FAILED',
      };
    }
  }

  /**
   * Met à jour un CV
   */
  static async updateResume(
    resumeId: string,
    userId: string,
    updates: ResumeUpdateData
  ): Promise<ResumeServiceResult<ResumeWithAnalytics>> {
    try {
      // Vérifier que le CV existe et appartient à l'utilisateur
      const existing = await this.getResumeById(resumeId, userId);
      if (existing.error) return existing;

      const { data: resume, error } = await supabase
        .from('resumes')
        .update({
          ...updates,
          updated_at: new Date().toISOString(),
        })
        .eq('id', resumeId)
        .eq('user_id', userId)
        .select()
        .single();

      if (error) throw error;

      logger.info('CV mis à jour', { userId, resumeId, updates: Object.keys(updates) });

      return { data: resume as ResumeWithAnalytics };
    } catch (error) {
      logger.error('Erreur mise à jour CV', { error, resumeId, userId });
      return {
        error: 'Impossible de mettre à jour le CV',
        code: 'UPDATE_RESUME_FAILED',
      };
    }
  }

  /**
   * Change le statut d'un CV
   */
  static async changeStatus(
    resumeId: string,
    userId: string,
    newStatus: ResumeStatus
  ): Promise<ResumeServiceResult<ResumeWithAnalytics>> {
    try {
      const updates: Record<string, unknown> = { status: newStatus };

      if (newStatus === 'published') {
        updates.published_at = new Date().toISOString();
      } else if (newStatus === 'archived') {
        updates.archived_at = new Date().toISOString();
      }

      return await this.updateResume(resumeId, userId, updates);
    } catch (error) {
      logger.error('Erreur changement statut', { error, resumeId, userId, newStatus });
      return {
        error: 'Impossible de changer le statut',
        code: 'CHANGE_STATUS_FAILED',
      };
    }
  }

  /**
   * Duplique un CV
   */
  static async duplicateResume(
    resumeId: string,
    userId: string,
    newTitle?: string
  ): Promise<ResumeServiceResult<ResumeWithAnalytics>> {
    try {
      // Récupérer le CV source
      const sourceResult = await this.getResumeById(resumeId, userId);
      if (sourceResult.error || !sourceResult.data) return sourceResult;

      const source = sourceResult.data;

      // Créer une copie
      const duplicateData: ResumeCreateData = {
        title: newTitle || `${source.title} (Copie)`,
        template_id: source.template_id,
        personal_info: source.personal_info,
        professional_summary: source.professional_summary,
        experience: source.experience,
        education: source.education,
        skills: source.skills,
        languages: source.languages,
        certifications: source.certifications,
        projects: source.projects,
        interests: source.interests,
        resume_references: source.resume_references,
        style_config: source.style_config,
      };

      const result = await this.createResume(userId, duplicateData);

      if (result.data) {
        logger.info('CV dupliqué', {
          userId,
          sourceId: resumeId,
          duplicateId: result.data.id,
        });
      }

      return result;
    } catch (error) {
      logger.error('Erreur duplication CV', { error, resumeId, userId });
      return {
        error: 'Impossible de dupliquer le CV',
        code: 'DUPLICATE_RESUME_FAILED',
      };
    }
  }

  /**
   * Archive un CV (soft delete)
   */
  static async archiveResume(
    resumeId: string,
    userId: string
  ): Promise<ResumeServiceResult<void>> {
    try {
      const result = await this.changeStatus(resumeId, userId, 'archived');
      if (result.error) {
        return {
          error: result.error
        };
      }

      logger.info('CV archivé', { userId, resumeId });

      return { data: undefined };
    } catch (error) {
      logger.error('Erreur archivage CV', { error, resumeId, userId });
      return {
        error: 'Impossible d\'archiver le CV',
        code: 'ARCHIVE_RESUME_FAILED',
      };
    }
  }

  /**
   * Supprime définitivement un CV
   */
  static async deleteResume(
    resumeId: string,
    userId: string
  ): Promise<ResumeServiceResult<void>> {
    try {
      const { error } = await supabase
        .from('resumes')
        .delete()
        .eq('id', resumeId)
        .eq('user_id', userId);

      if (error) throw error;

      logger.info('CV supprimé', { userId, resumeId });

      return { data: undefined };
    } catch (error) {
      logger.error('Erreur suppression CV', { error, resumeId, userId });
      return {
        error: 'Impossible de supprimer le CV',
        code: 'DELETE_RESUME_FAILED',
      };
    }
  }

  /**
   * Incrémente le compteur de vues
   * Utilise un UPDATE direct (pas de RPC) pour éviter les erreurs si la fonction n'existe pas
   */
  static async incrementViews(resumeId: string): Promise<void> {
    try {
      // Tenter via RPC d'abord, fallback sur UPDATE direct
      const { error: rpcError } = await supabase.rpc('increment_resume_views', { resume_id: resumeId });

      if (rpcError) {
        // Fallback : UPDATE direct avec increment SQL
        const { data: current } = await supabase
          .from('resumes')
          .select('views_count')
          .eq('id', resumeId)
          .single();

        if (current) {
          await supabase
            .from('resumes')
            .update({ views_count: (current.views_count || 0) + 1 })
            .eq('id', resumeId);
        }
      }
    } catch (error) {
      // Silencieux — ne pas bloquer l'expérience utilisateur pour un compteur
      logger.error('Erreur incrémentation vues', { error, resumeId });
    }
  }

  /**
   * Récupère les statistiques globales d'un utilisateur
   */
  static async getUserStats(userId: string): Promise<
    ResumeServiceResult<{
      total: number;
      published: number;
      draft: number;
      archived: number;
      totalViews: number;
      totalDownloads: number;
    }>
  > {
    try {
      const { data, error } = await supabase
        .from('resumes')
        .select('status, views_count, downloads_count')
        .eq('user_id', userId);

      if (error) throw error;

      const stats = {
        total: 0,      // total non-archivés (actifs)
        published: 0,
        draft: 0,
        archived: 0,
        totalViews: 0,
        totalDownloads: 0,
      };

      (data || []).forEach((resume: Record<string, unknown>) => {
        if (resume.status === 'published') { stats.published++; stats.total++; }
        else if (resume.status === 'draft') { stats.draft++; stats.total++; }
        else if (resume.status === 'archived') { stats.archived++; } // ✅ archivés exclus du total actif
        stats.totalViews += (resume.views_count as number) || 0;
        stats.totalDownloads += (resume.downloads_count as number) || 0;
      });

      return { data: stats };
    } catch (error) {
      logger.error('Erreur stats utilisateur', { error, userId });
      return {
        error: 'Impossible de récupérer les statistiques',
        code: 'GET_STATS_FAILED',
      };
    }
  }
}
