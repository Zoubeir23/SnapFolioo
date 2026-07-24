/**
 * Hook pour la gestion des CV
 * Corrections:
 * - Suppression de la boucle infinie (pagination hors des deps de loadResumes)
 * - Mises à jour optimistes (UI réactive sans attendre le serveur)
 * - Gestion d'erreurs précise par opération
 * - Quota rechargé après publish (était oublié)
 */

import { useState, useCallback, useEffect, useRef } from 'react';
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

  // Ref pour pagination — évite la boucle infinie (loadResumes ne dépend plus de pagination state)
  const paginationRef = useRef(pagination);
  paginationRef.current = pagination;

  // Charger les CV
  const loadResumes = useCallback(async () => {
    if (!user?.id) return;

    setLoading(true);
    const result = await ResumeService.getUserResumes(user.id, filters, paginationRef.current);

    if (result.error) {
      showToast('error', 'Impossible de charger vos CVs. Vérifiez votre connexion.');
      setResumes([]);
    } else if (result.data) {
      setResumes(result.data.resumes);
      setPagination(result.data.pagination);
    }

    setLoading(false);
  }, [user?.id, filters]); // ✅ pagination retiré des deps → plus de boucle infinie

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
      // Mise à jour optimiste : ajouter localement sans recharger
      if (result.data) {
        setResumes(prev => [result.data!, ...prev]);
        setQuota(prev => prev ? { ...prev, current: prev.current + 1, canCreate: prev.current + 1 < prev.limit } : prev);
      }
      return result.data || null;
    },
    [user?.id, showToast]
  );

  // Mettre à jour un CV
  const updateResume = useCallback(
    async (resumeId: string, updates: ResumeUpdateData) => {
      if (!user?.id) return null;

      // Mise à jour optimiste immédiate
      setResumes(prev =>
        prev.map(r => r.id === resumeId ? { ...r, ...updates, updated_at: new Date().toISOString() } : r)
      );

      const result = await ResumeService.updateResume(resumeId, user.id, updates);

      if (result.error) {
        showToast('error', `Sauvegarde échouée : ${result.error}`);
        // Rollback : recharger depuis le serveur
        await loadResumes();
        return null;
      }

      // Sync avec la réponse serveur
      if (result.data) {
        setResumes(prev => prev.map(r => r.id === resumeId ? result.data! : r));
      }

      return result.data || null;
    },
    [user?.id, showToast, loadResumes]
  );

  // Dupliquer un CV
  const duplicateResume = useCallback(
    async (resumeId: string, newTitle?: string) => {
      if (!user?.id) return null;

      const result = await ResumeService.duplicateResume(resumeId, user.id, newTitle);

      if (result.error) {
        showToast('error', `Duplication impossible : ${result.error}`);
        return null;
      }

      showToast('success', 'CV dupliqué avec succès !');
      if (result.data) {
        setResumes(prev => [result.data!, ...prev]);
        setQuota(prev => prev ? { ...prev, current: prev.current + 1, canCreate: prev.current + 1 < prev.limit } : prev);
      }
      return result.data || null;
    },
    [user?.id, showToast]
  );

  // Archiver un CV
  const archiveResume = useCallback(
    async (resumeId: string) => {
      if (!user?.id) return false;

      // Mise à jour optimiste : retirer de la liste (vue par défaut sans archivés)
      setResumes(prev => prev.filter(r => r.id !== resumeId));
      setQuota(prev => prev ? { ...prev, current: Math.max(0, prev.current - 1), canCreate: true } : prev);

      const result = await ResumeService.archiveResume(resumeId, user.id);

      if (result.error) {
        showToast('error', `Archivage impossible : ${result.error}`);
        await loadResumes(); // Rollback
        return false;
      }

      showToast('success', 'CV archivé');
      return true;
    },
    [user?.id, showToast, loadResumes]
  );

  // Supprimer définitivement un CV
  const deleteResume = useCallback(
    async (resumeId: string) => {
      if (!user?.id) return false;

      // Mise à jour optimiste
      setResumes(prev => prev.filter(r => r.id !== resumeId));
      setQuota(prev => prev ? { ...prev, current: Math.max(0, prev.current - 1), canCreate: true } : prev);

      const result = await ResumeService.deleteResume(resumeId, user.id);

      if (result.error) {
        showToast('error', `Suppression impossible : ${result.error}`);
        await loadResumes(); // Rollback
        return false;
      }

      showToast('success', 'CV supprimé définitivement');
      return true;
    },
    [user?.id, showToast, loadResumes]
  );

  // Publier un CV
  const publishResume = useCallback(
    async (resumeId: string) => {
      if (!user?.id) return false;

      // Mise à jour optimiste
      setResumes(prev =>
        prev.map(r => r.id === resumeId ? { ...r, status: 'published' as const, published_at: new Date().toISOString() } : r)
      );

      const result = await ResumeService.changeStatus(resumeId, user.id, 'published');

      if (result.error) {
        showToast('error', `Publication impossible : ${result.error}`);
        await loadResumes(); // Rollback
        return false;
      }

      showToast('success', 'CV publié ! Un lien de partage est disponible.');
      await loadQuota(); // ✅ était oublié avant
      return true;
    },
    [user?.id, showToast, loadResumes, loadQuota]
  );

  // Changement de page
  const goToPage = useCallback((page: number) => {
    setPagination(prev => ({ ...prev, page }));
    // Déclencher le reload manuellement après le changement de page
    setTimeout(() => loadResumes(), 0);
  }, [loadResumes]);

  // Appliquer des filtres
  const applyFilters = useCallback((newFilters: ResumeFilters) => {
    setFilters(newFilters);
    setPagination(prev => ({ ...prev, page: 1 }));
  }, []);

  // Chargement initial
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
