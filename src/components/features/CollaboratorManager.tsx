import React, { useState, useEffect, useCallback } from 'react';
import { Users, Mail, UserPlus, Trash2, Shield, Eye, Edit3 } from 'lucide-react';
import { supabase } from '../../lib/supabase';
import { logger } from '../../lib/logger';

interface CollaboratorManagerProps {
  portfolioId: string;
}

interface Collaborator {
  id: string;
  user_email: string;
  role: 'viewer' | 'editor' | 'admin';
  accepted: boolean;
  created_at: string;
}

export function CollaboratorManager({ portfolioId }: CollaboratorManagerProps) {
  const [collaborators, setCollaborators] = useState<Collaborator[]>([]);
  const [loading, setLoading] = useState(true);
  const [inviteEmail, setInviteEmail] = useState('');
  const [inviteRole, setInviteRole] = useState<'viewer' | 'editor' | 'admin'>('viewer');
  const [inviting, setInviting] = useState(false);

  const loadCollaborators = useCallback(async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('portfolio_collaborators')
        .select('*')
        .eq('portfolio_id', portfolioId)
        .order('created_at', { ascending: false });

      if (error) throw error;
      setCollaborators(data || []);
    } catch (error) {
      logger.error('Error loading collaborators', error);
    } finally {
      setLoading(false);
    }
  }, [portfolioId]);

  useEffect(() => {
    loadCollaborators();
  }, [loadCollaborators]);

  const inviteCollaborator = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!inviteEmail.trim()) {
      alert('Veuillez entrer un email');
      return;
    }

    try {
      setInviting(true);
      const { data: user } = await supabase.auth.getUser();

      const { error } = await supabase
        .from('portfolio_collaborators')
        .insert([
          {
            portfolio_id: portfolioId,
            user_email: inviteEmail.trim(),
            role: inviteRole,
            invited_by: user.user?.id,
          },
        ]);

      if (error) throw error;

      alert(`Invitation envoyée à ${inviteEmail}`);
      setInviteEmail('');
      setInviteRole('viewer');
      loadCollaborators();
    } catch (error: unknown) {
      logger.error('Error inviting collaborator', error);
      const errorMessage = error instanceof Error ? error.message : 'Erreur inconnue';
      alert(`Erreur lors de l'invitation : ${errorMessage}`);
    } finally {
      setInviting(false);
    }
  };

  const removeCollaborator = async (id: string) => {
    if (!confirm('Retirer ce collaborateur ?')) return;

    try {
      const { error } = await supabase
        .from('portfolio_collaborators')
        .delete()
        .eq('id', id);

      if (error) throw error;
      loadCollaborators();
    } catch (error) {
      logger.error('Error removing collaborator', error);
      alert('Erreur lors de la suppression');
    }
  };

  const roleIcons = {
    viewer: Eye,
    editor: Edit3,
    admin: Shield,
  };

  const roleLabels = {
    viewer: 'Lecteur',
    editor: 'Éditeur',
    admin: 'Administrateur',
  };

  const roleColors = {
    viewer: 'bg-gray-100 text-gray-700',
    editor: 'bg-blue-100 text-blue-700',
    admin: 'bg-purple-100 text-purple-700',
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
          <Users className="w-5 h-5 text-purple-600" />
        </div>
        <div>
          <h3 className="text-lg font-bold text-slate-900">Collaborateurs</h3>
          <p className="text-sm text-slate-500">Invitez des personnes à travailler sur ce portfolio</p>
        </div>
      </div>

      {/* Invite Form */}
      <form onSubmit={inviteCollaborator} className="bg-white border-2 border-slate-200 rounded-xl p-6">
        <h4 className="text-md font-bold text-slate-900 mb-4 flex items-center gap-2">
          <UserPlus className="w-5 h-5" />
          Inviter un collaborateur
        </h4>
        <div className="space-y-4">
          <div>
            <label className="text-sm font-semibold text-slate-700 mb-2 block">
              Adresse email
            </label>
            <input
              type="email"
              value={inviteEmail}
              onChange={(e) => setInviteEmail(e.target.value)}
              placeholder="email@exemple.com"
              className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-purple-600 focus:border-transparent outline-none"
              required
            />
          </div>
          <div>
            <label className="text-sm font-semibold text-slate-700 mb-2 block">
              Rôle
            </label>
            <select
              value={inviteRole}
              onChange={(e) => setInviteRole(e.target.value as 'viewer' | 'editor' | 'admin')}
              className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-purple-600 focus:border-transparent outline-none"
            >
              <option value="viewer">Lecteur - Peut uniquement consulter</option>
              <option value="editor">Éditeur - Peut modifier le contenu</option>
              <option value="admin">Administrateur - Accès complet</option>
            </select>
          </div>
          <button
            type="submit"
            disabled={inviting}
            className="w-full py-3 px-6 bg-purple-600 text-white rounded-lg font-semibold hover:bg-purple-700 transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {inviting ? (
              <>
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                Envoi en cours...
              </>
            ) : (
              <>
                <Mail className="w-5 h-5" />
                Envoyer l'invitation
              </>
            )}
          </button>
        </div>
      </form>

      {/* Collaborators List */}
      <div className="bg-white border-2 border-slate-200 rounded-xl p-6">
        <h4 className="text-md font-bold text-slate-900 mb-4">
          Collaborateurs actuels ({collaborators.length})
        </h4>

        {loading ? (
          <div className="text-center py-8">
            <div className="inline-block w-6 h-6 border-4 border-purple-600 border-t-transparent rounded-full animate-spin"></div>
          </div>
        ) : collaborators.length === 0 ? (
          <div className="text-center py-8 text-slate-500">
            Aucun collaborateur pour le moment
          </div>
        ) : (
          <div className="space-y-3">
            {collaborators.map((collab) => {
              const RoleIcon = roleIcons[collab.role];
              return (
                <div
                  key={collab.id}
                  className="flex items-center justify-between p-4 bg-slate-50 rounded-lg border border-slate-200"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-slate-200 rounded-full flex items-center justify-center">
                      <Users className="w-5 h-5 text-slate-600" />
                    </div>
                    <div>
                      <p className="font-semibold text-slate-900">{collab.user_email}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <span className={`px-2 py-1 rounded text-xs font-semibold ${roleColors[collab.role]}`}>
                          <RoleIcon className="w-3 h-3 inline mr-1" />
                          {roleLabels[collab.role]}
                        </span>
                        {!collab.accepted && (
                          <span className="px-2 py-1 rounded text-xs font-semibold bg-yellow-100 text-yellow-700">
                            En attente
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={() => removeCollaborator(collab.id)}
                    className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>

      <div className="p-4 bg-purple-50 border border-purple-100 rounded-lg">
        <p className="text-sm text-purple-900 font-medium flex items-center gap-2">
          <Shield className="w-4 h-4" />
          Les collaborateurs recevront un email d'invitation pour accéder au portfolio
        </p>
      </div>
    </div>
  );
}
