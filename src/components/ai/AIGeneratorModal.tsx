import { useState } from 'react';
import { X, Sparkles, Loader2, AlertCircle, CheckCircle2 } from 'lucide-react';
import { generateContentWithAI, AIGenerationOptions } from '../../lib/aiService';
import { logger } from '../../lib/logger';

interface AIGeneratorModalProps {
  isOpen: boolean;
  onClose: () => void;
  section: AIGenerationOptions['section'];
  onGenerate: (data: Record<string, unknown>) => void;
  existingData?: Record<string, unknown>;
}

export function AIGeneratorModal({
  isOpen,
  onClose,
  section,
  onGenerate,
  existingData,
}: AIGeneratorModalProps) {
  const [prompt, setPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  if (!isOpen) return null;

  const sectionLabels: Record<AIGenerationOptions['section'], string> = {
    hero: 'Section Hero',
    profile: 'Profil & Bio',
    services: 'Services',
    projects: 'Projets',
    experience: 'Expérience',
    testimonials: 'Témoignages',
    blog: 'Blog',
  };

  const defaultPrompts: Record<AIGenerationOptions['section'], string> = {
    hero: 'Génère un titre accrocheur et un sous-titre engageant pour ma section hero. Mentionne mon expertise et ma passion.',
    profile: 'Génère une bio professionnelle qui met en valeur mon parcours, mes compétences et ma personnalité.',
    services: 'Génère une liste de services professionnels avec descriptions.',
    projects: 'Génère des descriptions de projets professionnels.',
    experience: 'Génère des entrées d\'expérience professionnelle.',
    testimonials: 'Génère des témoignages clients professionnels.',
    blog: 'Génère des titres et extraits d\'articles de blog.',
  };

  const handleGenerate = async () => {
    if (isGenerating) return;

    setIsGenerating(true);
    setError(null);
    setSuccess(false);

    try {
      const userPrompt = prompt.trim() || defaultPrompts[section];
      
      logger.debug('Génération IA démarrée', { section, prompt: userPrompt });

      const result = await generateContentWithAI({
        section,
        prompt: userPrompt,
        existingData,
      });

      if (result.success && result.data) {
        setSuccess(true);
        logger.debug('Génération IA réussie', { section, data: result.data });
        
        // Appliquer les données générées après un court délai pour l'animation
        setTimeout(() => {
          onGenerate(result.data!);
          handleClose();
        }, 1000);
      } else {
        throw new Error(result.error || 'Erreur lors de la génération');
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Erreur inconnue';
      setError(errorMessage);
      logger.error('Erreur génération IA', err);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleClose = () => {
    setPrompt('');
    setError(null);
    setSuccess(false);
    setIsGenerating(false);
    onClose();
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      handleClose();
    } else if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
      handleGenerate();
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
      onClick={handleClose}
      onKeyDown={handleKeyDown}
    >
      <div
        className="relative w-full max-w-2xl bg-white dark:bg-neutral-900 rounded-2xl shadow-2xl border border-neutral-200 dark:border-neutral-700 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-neutral-200 dark:border-neutral-700 bg-gradient-to-r from-indigo-50 to-cyan-50 dark:from-indigo-900/20 dark:to-cyan-900/20">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-gradient-to-br from-indigo-500 to-cyan-500 rounded-lg shadow-lg">
              <Sparkles size={20} className="text-white" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-neutral-900 dark:text-white">
                Génération avec l'IA
              </h2>
              <p className="text-sm text-neutral-600 dark:text-neutral-400">
                {sectionLabels[section]}
              </p>
            </div>
          </div>
          <button
            onClick={handleClose}
            className="p-2 rounded-lg text-neutral-500 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
            aria-label="Fermer"
          >
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-4">
          {/* Instructions */}
          <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
            <p className="text-sm text-blue-900 dark:text-blue-200">
              <strong>💡 Astuce :</strong> Décrivez ce que vous souhaitez générer. L'IA créera du contenu professionnel adapté à votre section.
              {!import.meta.env.VITE_OPENAI_API_KEY ? (
                <span className="block mt-2 text-xs text-blue-700 dark:text-blue-300">
                  ✅ <strong>Mode gratuit activé</strong> : Génération intelligente basée sur vos données existantes (aucun coût).
                  <br />
                  💰 Pour utiliser l'API OpenAI (payante ~$0.001/génération), configurez VITE_OPENAI_API_KEY dans votre .env
                </span>
              ) : (
                <span className="block mt-2 text-xs text-blue-700 dark:text-blue-300">
                  ⚡ Mode API OpenAI activé - Coût approximatif : ~$0.001 par génération
                </span>
              )}
            </p>
          </div>

          {/* Prompt Input */}
          <div className="space-y-2">
            <label className="block text-sm font-semibold text-neutral-700 dark:text-neutral-300">
              Votre demande
            </label>
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder={defaultPrompts[section]}
              rows={5}
              className="w-full bg-neutral-50 dark:bg-neutral-800/50 text-neutral-900 dark:text-white text-sm rounded-xl p-4 border-2 border-neutral-200 dark:border-neutral-700 focus:border-indigo-500 dark:focus:border-indigo-400 focus:ring-2 focus:ring-indigo-500/20 dark:focus:ring-indigo-400/20 outline-none transition-all resize-none placeholder-neutral-400 dark:placeholder-neutral-500"
              disabled={isGenerating || success}
              autoFocus
            />
            <p className="text-xs text-neutral-500 dark:text-neutral-400">
              Appuyez sur <kbd className="px-1.5 py-0.5 bg-neutral-200 dark:bg-neutral-700 rounded text-xs">Ctrl+Entrée</kbd> pour générer
            </p>
          </div>

          {/* Error Message */}
          {error && (
            <div className="flex items-start gap-3 p-4 bg-red-50 dark:bg-red-900/20 rounded-lg border border-red-200 dark:border-red-800">
              <AlertCircle size={20} className="text-red-600 dark:text-red-400 flex-shrink-0 mt-0.5" />
              <div className="flex-1">
                <p className="text-sm font-medium text-red-900 dark:text-red-200">Erreur</p>
                <p className="text-sm text-red-700 dark:text-red-300">{error}</p>
              </div>
            </div>
          )}

          {/* Success Message */}
          {success && (
            <div className="flex items-start gap-3 p-4 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800">
              <CheckCircle2 size={20} className="text-green-600 dark:text-green-400 flex-shrink-0 mt-0.5" />
              <div className="flex-1">
                <p className="text-sm font-medium text-green-900 dark:text-green-200">
                  Contenu généré avec succès !
                </p>
                <p className="text-sm text-green-700 dark:text-green-300">
                  Les données sont en cours d'application...
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-3 p-6 border-t border-neutral-200 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-800/30">
          <button
            onClick={handleClose}
            className="px-4 py-2 text-sm font-medium text-neutral-700 dark:text-neutral-300 hover:bg-neutral-200 dark:hover:bg-neutral-700 rounded-lg transition-colors"
            disabled={isGenerating}
          >
            Annuler
          </button>
          <button
            onClick={handleGenerate}
            disabled={isGenerating || success || !prompt.trim()}
            className="px-6 py-2 text-sm font-medium text-white bg-gradient-to-r from-indigo-500 to-cyan-500 hover:from-indigo-600 hover:to-cyan-600 rounded-lg shadow-lg hover:shadow-xl transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
          >
            {isGenerating ? (
              <>
                <Loader2 size={16} className="animate-spin" />
                Génération en cours...
              </>
            ) : success ? (
              <>
                <CheckCircle2 size={16} />
                Généré
              </>
            ) : (
              <>
                <Sparkles size={16} />
                Générer
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

