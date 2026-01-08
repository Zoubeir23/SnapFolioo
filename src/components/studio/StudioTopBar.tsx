import React from 'react';
import { Monitor, Smartphone, Moon, Sun, Eye, Rocket, CheckCheck } from 'lucide-react';

type Viewport = 'desktop' | 'mobile';

interface StudioTopBarProps {
  viewport: Viewport;
  onViewportChange: (viewport: Viewport) => void;
  darkMode: boolean;
  onDarkModeToggle: () => void;
  saving?: boolean;
  onPreview?: () => void;
  onPublish?: () => void;
}

/**
 * Barre supérieure minimaliste - Actions principales
 * Design épuré avec focus sur le bouton "Publier"
 */
export function StudioTopBar({
  viewport,
  onViewportChange,
  darkMode,
  onDarkModeToggle,
  saving = false,
  onPreview,
  onPublish,
}: StudioTopBarProps) {
  return (
    <header className="h-16 flex items-center justify-between px-6 border-b border-white/5 bg-slate-900/80 backdrop-blur z-10">
      {/* Contrôles gauche */}
      <div className="flex items-center gap-4">
        {/* Switch Desktop/Mobile */}
        <div className="flex items-center gap-2 bg-slate-800 rounded-full px-1 py-1 border border-white/5">
          <button
            onClick={() => onViewportChange('desktop')}
            className={`
              w-8 h-8 rounded-full flex items-center justify-center shadow-sm transition-all
              ${viewport === 'desktop'
                ? 'bg-white text-slate-900'
                : 'text-slate-400 hover:text-white'
              }
            `}
            aria-label="Vue Desktop"
          >
            <Monitor size={16} />
          </button>
          <button
            onClick={() => onViewportChange('mobile')}
            className={`
              w-8 h-8 rounded-full flex items-center justify-center transition-all
              ${viewport === 'mobile'
                ? 'bg-white text-slate-900'
                : 'text-slate-400 hover:text-white'
              }
            `}
            aria-label="Vue Mobile"
          >
            <Smartphone size={16} />
          </button>
        </div>

        {/* Séparateur */}
        <div className="h-4 w-px bg-white/10 mx-2" />

        {/* Toggle Dark Mode */}
        <button
          onClick={onDarkModeToggle}
          className="text-slate-400 hover:text-white transition"
          aria-label={darkMode ? 'Mode clair' : 'Mode sombre'}
        >
          {darkMode ? <Sun size={18} /> : <Moon size={18} />}
        </button>
      </div>

      {/* Actions droite */}
      <div className="flex items-center gap-3">
        {/* Indicateur de sauvegarde */}
        <span className="text-xs text-slate-400 mr-2 flex items-center gap-1">
          {saving ? (
            <>
              <div className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse" />
              Sauvegarde...
            </>
          ) : (
            <>
              <CheckCheck size={14} className="text-green-500" />
              Synchro
            </>
          )}
        </span>

        {/* Bouton Aperçu */}
        {onPreview && (
          <button
            onClick={onPreview}
            className="px-4 py-2 rounded-lg text-sm font-medium text-slate-300 hover:text-white hover:bg-white/5 transition flex items-center gap-2"
          >
            <Eye size={16} />
            Aperçu
          </button>
        )}

        {/* Bouton Publier (CTA principal) */}
        {onPublish && (
          <button
            onClick={onPublish}
            className="px-5 py-2 rounded-lg text-sm font-medium bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-500/25 transition flex items-center gap-2"
          >
            <Rocket size={16} />
            Publier
          </button>
        )}
      </div>
    </header>
  );
}
