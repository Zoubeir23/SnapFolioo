/**
 * Hook pour la gestion des CV
 * Utilise ResumeService pour toutes les opérations
 */

import { useState, useCallback, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useToast } from '../contexts/ToastContext';
import { ResumeService } from '../services/resume.service';
import type {
  ResumeWithAnalytics,
  ResumeFilters,
  ResumePagination,
  ResumeCreateData,
  ResumeUpdateData,
  UserQuota,
} from '../types/resume.types';

export function useResumes(initialFilters: ResumeFilters = {}) {
  const { user } = useAuth();
  const { showToast } = useToast();

  const [resumes, setResumes] = useState<ResumeWithAnalytics[]>([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState<ResumeFilters>(initialFilters);
  const [pagination, setPagination] = useState<ResumePagination>({
    page: 1,
    limit: 20,
    total: 0,
    totalPages: 0,
  });
  const [quota, setQuota] = useState<UserQuota | null>(null);

  // Charger les CV
  const loadResumes = useCallback(async () => {
    if (!user?.id) return;

    setLoading(true);
    const result = await ResumeService.getUserResumes(user.id, filters, pagination);

    if (result.error) {
      showToast('error', result.error);
      setResumes([]);
    } else if (result.data) {
      setResumes(result.data.resumes);
      setPagination(result.data.pagination);
    }

    setLoading(false);
  }, [user?.id, filters, pagination, showToast]);

  // Charger le quota
  const loadQuota = useCallback(async () => {
    if (!user?.id) return;

    const result = await ResumeService.checkUserQuota(user.id);
    if (result.data) {
      setQuota(result.data);
    }
  }, [user?.id]);

  // Créer un CV
  const createResume = useCallback(
    async (data: ResumeCreateData) => {
      if (!user?.id) return null;

      const result = await ResumeService.createResume(user.id, data);

      if (result.error) {
        showToast('error', result.error);
        return null;
      }

      showToast('success', 'CV créé avec succès !');
      await loadResumes();
      await loadQuota();
      return result.data || null;
    },
    [user?.id, loadResumes, loadQuota, showToast]
  );

  // Mettre à jour un CV
  const updateResume = useCallback(
    async (resumeId: string, updates: ResumeUpdateData) => {
      if (!user?.id) return null;

      const result = await ResumeService.updateResume(resumeId, user.id, updates);

      if (result.error) {
        showToast('error', result.error);
        return null;
      }

      showToast('success', 'CV mis à jour !');
      await loadResumes();
      return result.data || null;
    },
    [user?.id, loadResumes, showToast]
  );

  // Dupliquer un CV
  const duplicateResume = useCallback(
    async (resumeId: string, newTitle?: string) => {
      if (!user?.id) return null;

      const result = await ResumeService.duplicateResume(resumeId, user.id, newTitle);

      if (result.error) {
        showToast('error', result.error);
        return null;
      }

      showToast('success', 'CV dupliqué avec succès !');
      await loadResumes();
      await loadQuota();
      return result.data || null;
    },
    [user?.id, loadResumes, loadQuota, showToast]
  );

  // Archiver un CV
  const archiveResume = useCallback(
    async (resumeId: string) => {
      if (!user?.id) return false;

      const result = await ResumeService.archiveResume(resumeId, user.id);

      if (result.error) {
        showToast('error', result.error);
        return false;
      }

      showToast('success', 'CV archivé');
      await loadResumes();
      await loadQuota();
      return true;
    },
    [user?.id, loadResumes, loadQuota, showToast]
  );

  // Supprimer définitivement un CV
  const deleteResume = useCallback(
    async (resumeId: string) => {
      if (!user?.id) return false;

      const result = await ResumeService.deleteResume(resumeId, user.id);

      if (result.error) {
        showToast('error', result.error);
        return false;
      }

      showToast('success', 'CV supprimé');
      await loadResumes();
      await loadQuota();
      return true;
    },
    [user?.id, loadResumes, loadQuota, showToast]
  );

  // Publier un CV
  const publishResume = useCallback(
    async (resumeId: string) => {
      if (!user?.id) return false;

      const result = await ResumeService.changeStatus(resumeId, user.id, 'published');

      if (result.error) {
        showToast('error', result.error);
        return false;
      }

      showToast('success', 'CV publié !');
      await loadResumes();
      return true;
    },
    [user?.id, loadResumes, showToast]
  );

  // Changement de page
  const goToPage = useCallback((page: number) => {
    setPagination((prev) => ({ ...prev, page }));
  }, []);

  // Appliquer des filtres
  const applyFilters = useCallback((newFilters: ResumeFilters) => {
    setFilters(newFilters);
    setPagination((prev) => ({ ...prev, page: 1 })); // Reset à la page 1
  }, []);

  // Charger initialement
  useEffect(() => {
    loadResumes();
  }, [loadResumes]);

  useEffect(() => {
    loadQuota();
  }, [loadQuota]);

  return {
    resumes,
    loading,
    filters,
    pagination,
    quota,
    actions: {
      createResume,
      updateResume,
      duplicateResume,
      archiveResume,
      deleteResume,
      publishResume,
      goToPage,
      applyFilters,
      refresh: loadResumes,
    },
  };
}
