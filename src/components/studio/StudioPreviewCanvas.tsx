import React, { ReactNode } from 'react';

interface StudioPreviewCanvasProps {
  children: ReactNode;
  showSectionBorder?: boolean;
}

/**
 * Canvas de prévisualisation - Effet fenêtre de navigateur flottante
 * Design inspiré de Webflow avec ombre portée et effet de profondeur
 */
export function StudioPreviewCanvas({ children, showSectionBorder = false }: StudioPreviewCanvasProps) {
  return (
    <div className="flex-1 flex items-center justify-center p-8 overflow-hidden">
      <div className="w-full max-w-5xl h-full bg-white rounded-xl shadow-2xl flex flex-col overflow-hidden ring-1 ring-white/10 relative transform transition-all hover:scale-[1.005]">
        {/* Barre de navigation Chrome */}
        <ChromeBar />

        {/* Contenu de la prévisualisation */}
        <div className="flex-1 overflow-y-auto bg-slate-50 relative group">
          {children}

          {/* Bordure de sélection au survol */}
          {showSectionBorder && (
            <div className="absolute inset-0 border-2 border-indigo-500 opacity-0 group-hover:opacity-100 pointer-events-none transition duration-300 z-50 flex items-start justify-start p-4">
              <span className="bg-indigo-500 text-white text-xs px-2 py-1 rounded shadow-lg">
                Section Active
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/**
 * Barre Chrome macOS style
 */
function ChromeBar() {
  return (
    <div className="h-8 bg-[#eef0f2] border-b border-slate-200 flex items-center px-4 gap-2">
      {/* Traffic lights macOS */}
      <div className="flex gap-1.5">
        <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
        <div className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
        <div className="w-2.5 h-2.5 rounded-full bg-green-400" />
      </div>

      {/* Barre d'adresse simulée */}
      <div className="flex-1 mx-4">
        <div className="bg-white h-5 rounded-md w-1/3 mx-auto shadow-sm border border-slate-200" />
      </div>
    </div>
  );
}

/**
 * Fond avec motif de grille pour le canvas
 */
export function GridBackground({ children }: { children: ReactNode }) {
  return (
    <div className="flex-1 flex flex-col relative bg-slate-900 bg-grid-pattern">
      {children}
      <style>{`
        .bg-grid-pattern {
          background-image: radial-gradient(#334155 1px, transparent 1px);
          background-size: 20px 20px;
        }
      `}</style>
    </div>
  );
}
