import React, { useState } from 'react';
import { GripVertical, Lock, Trash2, Type, Image as ImageIcon, Sticker, ArrowUp, ArrowDown } from 'lucide-react';

interface Layer {
  id: string;
  type: 'text' | 'image' | 'icon';
  content?: string;
  position?: { x: number; y: number };
  style?: Record<string, unknown>;
  zIndex?: number;
}

interface LayersPanelProps {
  layers?: Layer[];
  onDelete?: (id: string) => void;
  onReorder?: (layers: Layer[]) => void;
  onMoveUp?: (id: string) => void;
  onMoveDown?: (id: string) => void;
}

export function LayersPanel({ layers = [], onDelete, onReorder, onMoveUp, onMoveDown }: LayersPanelProps) {
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);

  const handleDragStart = (e: React.DragEvent, index: number) => {
    setDraggedIndex(index);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragOver = (e: React.DragEvent, index: number) => {
    e.preventDefault();
    if (draggedIndex === null || draggedIndex === index) return;

    const newLayers = [...layers];
    const draggedLayer = newLayers[draggedIndex];
    newLayers.splice(draggedIndex, 1);
    newLayers.splice(index, 0, draggedLayer);

    setDraggedIndex(index);
    onReorder?.(newLayers);
  };

  const handleDragEnd = () => {
    setDraggedIndex(null);
  };

  const moveLayerUp = (id: string) => {
    const index = layers.findIndex(l => l.id === id);
    if (index > 0 && onReorder) {
      const newLayers = [...layers];
      [newLayers[index - 1], newLayers[index]] = [newLayers[index], newLayers[index - 1]];
      onReorder(newLayers);
    }
    onMoveUp?.(id);
  };

  const moveLayerDown = (id: string) => {
    const index = layers.findIndex(l => l.id === id);
    if (index < layers.length - 1 && onReorder) {
      const newLayers = [...layers];
      [newLayers[index], newLayers[index + 1]] = [newLayers[index + 1], newLayers[index]];
      onReorder(newLayers);
    }
    onMoveDown?.(id);
  };

  return (
    <div className="fixed md:relative inset-0 md:inset-auto top-14 md:top-0 bottom-16 md:bottom-0 w-full md:w-[320px] h-auto md:h-full bg-white dark:bg-neutral-900 border-r-0 md:border-r border-neutral-200 dark:border-neutral-800 flex flex-col z-40 md:z-auto md:shrink-0 overflow-hidden">
      <div className="p-4 md:p-5 border-b border-neutral-200 dark:border-neutral-800">
        <h2 className="text-base md:text-lg font-bold text-neutral-900 dark:text-white">Calques</h2>
        <p className="text-[10px] md:text-xs text-neutral-500 dark:text-neutral-400 mt-1">
          Gérez l'ordre et la superposition des éléments
        </p>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-2">
        {/* Static layers for Title/Subtitle */}
        <div className="group flex items-center gap-3 bg-neutral-50 dark:bg-neutral-800/50 p-3 rounded-xl border border-neutral-200 dark:border-neutral-700 opacity-75">
          <div className="w-8 h-8 rounded bg-neutral-200 dark:bg-neutral-700 flex items-center justify-center shrink-0">
            <Type className="w-4 h-4 text-neutral-600 dark:text-neutral-400" />
          </div>
          <p className="text-sm font-medium text-neutral-700 dark:text-neutral-300 truncate flex-1">Contenu Principal</p>
          <Lock className="w-3.5 h-3.5 text-neutral-400 dark:text-neutral-500" />
        </div>

        {layers.length === 0 ? (
          <div className="text-center py-12">
            <div className="w-16 h-16 mx-auto mb-3 rounded-full bg-neutral-100 dark:bg-neutral-800 flex items-center justify-center">
              <Sticker className="w-8 h-8 text-neutral-400 dark:text-neutral-500" />
            </div>
            <p className="text-sm font-medium text-neutral-600 dark:text-neutral-400 mb-1">Aucun élément</p>
            <p className="text-xs text-neutral-500 dark:text-neutral-500">Ajoutez des images, icônes ou textes</p>
          </div>
        ) : (
          layers.map((layer, index) => (
            <div
              key={layer.id}
              draggable
              onDragStart={(e) => handleDragStart(e, index)}
              onDragOver={(e) => handleDragOver(e, index)}
              onDragEnd={handleDragEnd}
              className={`group flex items-center gap-3 bg-white dark:bg-neutral-800 p-3 rounded-xl border transition-all cursor-move ${
                draggedIndex === index
                  ? 'border-brand-500 dark:border-brand-400 shadow-lg scale-105 opacity-50'
                  : 'border-neutral-200 dark:border-neutral-700 hover:border-brand-400 dark:hover:border-brand-500 hover:shadow-md'
              }`}
            >
              <GripVertical className="w-4 h-4 text-neutral-400 dark:text-neutral-500 cursor-grab active:cursor-grabbing shrink-0" />

              <div className="w-8 h-8 rounded bg-neutral-100 dark:bg-neutral-700 flex items-center justify-center shrink-0">
                {layer.type === 'text' && <Type className="w-4 h-4 text-neutral-600 dark:text-neutral-400" />}
                {layer.type === 'image' && <ImageIcon className="w-4 h-4 text-neutral-600 dark:text-neutral-400" />}
                {layer.type === 'icon' && <Sticker className="w-4 h-4 text-neutral-600 dark:text-neutral-400" />}
              </div>

              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-neutral-900 dark:text-white truncate">
                  {layer.type === 'text' ? (layer.content || 'Texte') : layer.type === 'image' ? 'Image' : layer.content || 'Icône'}
                </p>
                <p className="text-xs text-neutral-500 dark:text-neutral-400">
                  Niveau {layers.length - index}
                </p>
              </div>

              <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity shrink-0">
                {/* Move Up */}
                {index > 0 && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      moveLayerUp(layer.id);
                    }}
                    className="p-1.5 hover:bg-brand-50 dark:hover:bg-brand-900/20 rounded text-neutral-500 dark:text-neutral-400 hover:text-brand-600 dark:hover:text-brand-400"
                    title="Mettre devant"
                  >
                    <ArrowUp className="w-3.5 h-3.5" />
                  </button>
                )}

                {/* Move Down */}
                {index < layers.length - 1 && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      moveLayerDown(layer.id);
                    }}
                    className="p-1.5 hover:bg-brand-50 dark:hover:bg-brand-900/20 rounded text-neutral-500 dark:text-neutral-400 hover:text-brand-600 dark:hover:text-brand-400"
                    title="Mettre derrière"
                  >
                    <ArrowDown className="w-3.5 h-3.5" />
                  </button>
                )}

                {/* Delete */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onDelete?.(layer.id);
                  }}
                  className="p-1.5 hover:bg-red-50 dark:hover:bg-red-900/20 rounded text-neutral-500 dark:text-neutral-400 hover:text-red-600 dark:hover:text-red-400"
                  title="Supprimer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {layers.length > 0 && (
        <div className="p-4 border-t border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900/50">
          <div className="text-xs text-neutral-500 dark:text-neutral-400 space-y-1">
            <p>💡 <strong>Astuce:</strong> Glissez pour réorganiser</p>
            <p className="pl-4">Les éléments en haut sont devant</p>
          </div>
        </div>
      )}
    </div>
  );
}
