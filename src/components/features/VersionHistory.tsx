import React, { useState, useEffect, useCallback } from 'react';
import { History, RotateCcw, Clock } from 'lucide-react';
import { supabase, Portfolio } from '../../lib/supabase';
import { logger } from '../../lib/logger';

interface VersionHistoryProps {
  portfolioId: string;
  onRestore: (versionData: Portfolio) => void;
}

interface Version {
  id: string;
  version_number: number;
  data: Portfolio;
  comment: string;
  created_at: string;
  created_by: string;
}

export function VersionHistory({ portfolioId, onRestore }: VersionHistoryProps) {
  const [versions, setVersions] = useState<Version[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedVersion, setSelectedVersion] = useState<Version | null>(null);

  const loadVersions = useCallback(async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('portfolio_versions')
        .select('*')
        .eq('portfolio_id', portfolioId)
        .order('version_number', { ascending: false });

      if (error) throw error;
      setVersions(data || []);
    } catch (error) {
      logger.error('Error loading versions', error);
    } finally {
      setLoading(false);
    }
  }, [portfolioId]);

  useEffect(() => {
    loadVersions();
  }, [loadVersions]);

  const restoreVersion = async (version: Version) => {
    if (!confirm(`Restaurer la version ${version.version_number} ? Les modifications non sauvegardées seront perdues.`)) {
      return;
    }

    try {
      onRestore(version.data);
      setSelectedVersion(null);
    } catch (error) {
      logger.error('Error restoring version', error);
      alert('Erreur lors de la restauration de la version');
    }
  };

  const formatDate = (date: string) => {
    return new Date(date).toLocaleString('fr-FR', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 bg-brand-100 rounded-xl flex items-center justify-center">
          <History className="w-5 h-5 text-brand-600" />
        </div>
        <div>
          <h3 className="text-lg font-bold text-neutral-900">Historique des versions</h3>
          <p className="text-sm text-neutral-500">Restaurez une version antérieure de votre portfolio</p>
        </div>
      </div>

      {loading ? (
        <div className="text-center py-12">
          <div className="inline-block w-8 h-8 border-4 border-brand-600 border-t-transparent rounded-full animate-spin"></div>
          <p className="mt-4 text-neutral-600">Chargement de l'historique...</p>
        </div>
      ) : versions.length === 0 ? (
        <div className="text-center py-12 bg-neutral-50 rounded-xl border-2 border-dashed border-neutral-200">
          <History className="w-12 h-12 text-neutral-300 mx-auto mb-3" />
          <p className="text-neutral-600 font-semibold">Aucune version sauvegardée</p>
          <p className="text-sm text-neutral-500 mt-1">
            Les versions sont automatiquement créées toutes les 5 minutes
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {versions.map((version) => (
            <div
              key={version.id}
              className={`border-2 rounded-lg p-4 transition cursor-pointer ${
                selectedVersion?.id === version.id
                  ? 'border-brand-600 bg-brand-50'
                  : 'border-neutral-200 bg-white hover:border-neutral-300'
              }`}
              onClick={() => setSelectedVersion(version)}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="px-3 py-1 bg-neutral-900 text-white text-sm font-bold rounded-xl">
                      v{version.version_number}
                    </span>
                    <span className="text-sm text-neutral-600 flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      {formatDate(version.created_at)}
                    </span>
                  </div>
                  {version.comment && (
                    <p className="text-sm text-neutral-700 mt-2">{version.comment}</p>
                  )}
                </div>
                {selectedVersion?.id === version.id && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      restoreVersion(version);
                    }}
                    className="px-4 py-2 bg-brand-600 text-white rounded-xl font-semibold hover:bg-brand-700 transition flex items-center gap-2 whitespace-nowrap"
                  >
                    <RotateCcw className="w-4 h-4" />
                    Restaurer
                  </button>
                )}
              </div>

              {selectedVersion?.id === version.id && version.data && (
                <div className="mt-4 pt-4 border-t border-slate-200">
                  <p className="text-xs font-bold text-slate-500 mb-2">APERÇU DES DONNÉES</p>
                  <div className="grid grid-cols-2 gap-3 text-sm">
                    <div className="bg-slate-50 p-2 rounded">
                      <span className="text-slate-500">Titre:</span>{' '}
                      <span className="font-semibold">{version.data.title}</span>
                    </div>
                    <div className="bg-slate-50 p-2 rounded">
                      <span className="text-slate-500">Publié:</span>{' '}
                      <span className="font-semibold">{version.data.is_published ? 'Oui' : 'Non'}</span>
                    </div>
                    <div className="bg-slate-50 p-2 rounded">
                      <span className="text-slate-500">Projets:</span>{' '}
                      <span className="font-semibold">{version.data.projects?.length || 0}</span>
                    </div>
                    <div className="bg-slate-50 p-2 rounded">
                      <span className="text-slate-500">Services:</span>{' '}
                      <span className="font-semibold">{version.data.services?.length || 0}</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      <div className="mt-6 p-4 bg-blue-50 border border-blue-100 rounded-lg">
        <p className="text-sm text-blue-900 font-medium flex items-center gap-2">
          <History className="w-4 h-4" />
          Les versions sont créées automatiquement toutes les 5 minutes lors de modifications
        </p>
      </div>
    </div>
  );
}
