import React from 'react';
import { GripVertical, Lock, Trash2, Type, Image as ImageIcon, Sticker } from 'lucide-react';

interface Layer {
  id: string;
  type: 'text' | 'image' | 'icon';
  content?: string;
  position?: { x: number; y: number };
  style?: Record<string, unknown>;
}

interface LayersPanelProps {
  layers?: Layer[];
  onDelete?: (id: string) => void;
}

export function LayersPanel({ layers = [], onDelete }: LayersPanelProps) {
  return (
    <div className="w-[288px] border-r border-[#ddd6d1] bg-[#fbf8f5] flex flex-col h-full shrink-0 transition-all">
      <div className="p-6 border-b border-[#e6e6e6]">
        <h2 className="text-xl font-bold text-[#191919]">Calques</h2>
        <p className="text-sm text-[#5d6b76] mt-1">Gérez l'ordre des éléments</p>
      </div>

      <div className="flex-1 overflow-y-auto p-4">
        <div className="space-y-2">
            
          {/* Static layers for Title/Subtitle if they exist (mocked as fixed layers for now) */}
          <div className="group flex items-center gap-3 bg-white p-3 rounded-lg border border-[#e6e6e6] opacity-75">
             <div className="w-8 h-8 rounded bg-slate-100 flex items-center justify-center shrink-0">
               <Type className="w-4 h-4 text-slate-600" />
             </div>
             <p className="text-sm font-medium text-[#191919] truncate">Contenu Principal</p>
             <Lock className="w-3.5 h-3.5 text-slate-400 ml-auto" />
          </div>

          {layers.map((layer) => (
            <div 
              key={layer.id}
              className="group flex items-center gap-3 bg-white p-3 rounded-lg border border-[#e6e6e6] hover:border-[#0A66C2] transition-colors cursor-pointer"
            >
              <GripVertical className="w-4 h-4 text-slate-400 cursor-grab active:cursor-grabbing" />
              
              <div className="w-8 h-8 rounded bg-slate-100 flex items-center justify-center shrink-0">
                {layer.type === 'text' && <Type className="w-4 h-4 text-slate-600" />}
                {layer.type === 'image' && <ImageIcon className="w-4 h-4 text-slate-600" />}
                {layer.type === 'icon' && <Sticker className="w-4 h-4 text-slate-600" />}
              </div>

              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-[#191919] truncate">
                    {layer.type === 'text' ? 'Texte' : layer.type === 'image' ? 'Image' : layer.content}
                </p>
              </div>

              <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                <button 
                    onClick={(e) => {
                        e.stopPropagation();
                        onDelete?.(layer.id);
                    }}
                    className="p-1 hover:bg-red-50 rounded text-slate-500 hover:text-red-600"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}

          {layers.length === 0 && (
              <p className="text-xs text-center text-slate-400 mt-4">Aucun élément ajouté</p>
          )}

        </div>
      </div>
    </div>
  );
}
