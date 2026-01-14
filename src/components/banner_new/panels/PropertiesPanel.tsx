import React from 'react';
import { useBannerStore } from '../store/bannerStore';
import { Trash2, Copy, Layers, ChevronUp, ChevronDown, AlignLeft, AlignCenter, AlignRight, Type } from 'lucide-react';
import { useLanguage } from '../../../contexts/LanguageContext';

export function PropertiesPanel() {
  const { t } = useLanguage();
  const { selectedIds, elements, updateElement, removeElement, bringToFront, sendToBack, addElement } = useBannerStore();

  if (selectedIds.length === 0) return null;

  // Multi-selection not fully supported in UI yet, take first
  const selectedId = selectedIds[0];
  const element = elements.find(el => el.id === selectedId);

  if (!element) return null;

  const handleDuplicate = () => {
    const newElement = {
      ...element,
      id: undefined, // addElement will generate new ID
      x: element.x + 20,
      y: element.y + 20,
      zIndex: undefined // addElement will handle zIndex
    };
    // Clean up internal props
    delete (newElement as any).id;
    delete (newElement as any).zIndex;

    addElement(newElement);
  };

  const handleStyleChange = (key: string, value: any) => {
    updateElement(selectedId, {
      style: {
        ...element.style,
        [key]: value
      }
    });
  };

  return (
    <div className="w-64 h-full bg-white dark:bg-neutral-900 border-l border-neutral-200 dark:border-neutral-800 flex flex-col overflow-y-auto z-20 shadow-lg">
      <div className="p-4 border-b border-neutral-200 dark:border-neutral-800 flex justify-between items-center">
        <h2 className="text-sm font-bold uppercase tracking-wider text-neutral-500">
          {element.type === 'text' ? 'Texte' : element.type === 'image' ? 'Image' : 'Élément'}
        </h2>
        <div className="flex gap-1">
            <button onClick={handleDuplicate} className="p-1.5 hover:bg-neutral-100 rounded" title="Dupliquer">
                <Copy className="w-4 h-4" />
            </button>
            <button onClick={() => removeElement(selectedId)} className="p-1.5 hover:bg-red-100 text-red-500 rounded" title="Supprimer">
                <Trash2 className="w-4 h-4" />
            </button>
        </div>
      </div>

      <div className="p-4 space-y-6">
        {/* Common: Position & Size */}
        <div className="grid grid-cols-2 gap-2 text-xs">
            <div>
                <label className="text-neutral-500 block mb-1">X</label>
                <input
                    type="number"
                    value={Math.round(element.x)}
                    onChange={(e) => updateElement(selectedId, { x: Number(e.target.value) })}
                    className="w-full p-1 border rounded bg-neutral-50 dark:bg-neutral-800"
                />
            </div>
            <div>
                <label className="text-neutral-500 block mb-1">Y</label>
                <input
                    type="number"
                    value={Math.round(element.y)}
                    onChange={(e) => updateElement(selectedId, { y: Number(e.target.value) })}
                    className="w-full p-1 border rounded bg-neutral-50 dark:bg-neutral-800"
                />
            </div>
            <div>
                <label className="text-neutral-500 block mb-1">Largeur</label>
                <input
                    type="number"
                    value={Math.round(element.width)}
                    onChange={(e) => updateElement(selectedId, { width: Number(e.target.value) })}
                    className="w-full p-1 border rounded bg-neutral-50 dark:bg-neutral-800"
                />
            </div>
            <div>
                <label className="text-neutral-500 block mb-1">Hauteur</label>
                <input
                    type="number"
                    value={Math.round(element.height)}
                    onChange={(e) => updateElement(selectedId, { height: Number(e.target.value) })}
                    className="w-full p-1 border rounded bg-neutral-50 dark:bg-neutral-800"
                />
            </div>
             <div>
                <label className="text-neutral-500 block mb-1">Rotation</label>
                <input
                    type="number"
                    value={Math.round(element.rotation)}
                    onChange={(e) => updateElement(selectedId, { rotation: Number(e.target.value) })}
                    className="w-full p-1 border rounded bg-neutral-50 dark:bg-neutral-800"
                />
            </div>
            <div>
                <label className="text-neutral-500 block mb-1">Opacité</label>
                <input
                    type="number"
                    min="0" max="1" step="0.1"
                    value={element.opacity}
                    onChange={(e) => updateElement(selectedId, { opacity: Number(e.target.value) })}
                    className="w-full p-1 border rounded bg-neutral-50 dark:bg-neutral-800"
                />
            </div>
        </div>

        <hr className="border-neutral-200 dark:border-neutral-800" />

        {/* Text Specific */}
        {element.type === 'text' && (
            <div className="space-y-4">
                <div>
                    <label className="text-xs text-neutral-500 block mb-1">Contenu</label>
                    <textarea
                        value={element.content}
                        onChange={(e) => updateElement(selectedId, { content: e.target.value })}
                        className="w-full p-2 border rounded bg-neutral-50 dark:bg-neutral-800 text-sm h-20 resize-none"
                    />
                </div>

                <div>
                    <label className="text-xs text-neutral-500 block mb-1">Couleur</label>
                    <div className="flex gap-2 items-center">
                        <input
                            type="color"
                            value={element.style.color || '#000000'}
                            onChange={(e) => handleStyleChange('color', e.target.value)}
                            className="w-8 h-8 p-0 border-0 rounded cursor-pointer"
                        />
                        <span className="text-xs font-mono">{element.style.color}</span>
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-2">
                     <div>
                        <label className="text-xs text-neutral-500 block mb-1">Taille (px)</label>
                        <input
                            type="number"
                            value={element.style.fontSize || 16}
                            onChange={(e) => handleStyleChange('fontSize', Number(e.target.value))}
                            className="w-full p-1 border rounded bg-neutral-50 dark:bg-neutral-800 text-sm"
                        />
                     </div>
                     <div>
                        <label className="text-xs text-neutral-500 block mb-1">Graisse</label>
                        <select
                            value={element.style.fontWeight || 'normal'}
                            onChange={(e) => handleStyleChange('fontWeight', e.target.value)}
                            className="w-full p-1 border rounded bg-neutral-50 dark:bg-neutral-800 text-sm"
                        >
                            <option value="normal">Normal</option>
                            <option value="bold">Gras</option>
                            <option value="300">Léger</option>
                            <option value="600">Semi-bold</option>
                            <option value="800">Extra-bold</option>
                        </select>
                     </div>
                </div>

                 <div>
                    <label className="text-xs text-neutral-500 block mb-1">Alignement</label>
                    <div className="flex bg-neutral-100 dark:bg-neutral-800 rounded p-1">
                        {['left', 'center', 'right'].map((align) => (
                            <button
                                key={align}
                                onClick={() => handleStyleChange('textAlign', align)}
                                className={`flex-1 p-1 rounded flex justify-center ${element.style.textAlign === align ? 'bg-white shadow text-blue-600' : 'text-neutral-500'}`}
                            >
                                {align === 'left' && <AlignLeft size={16} />}
                                {align === 'center' && <AlignCenter size={16} />}
                                {align === 'right' && <AlignRight size={16} />}
                            </button>
                        ))}
                    </div>
                 </div>
            </div>
        )}

        <hr className="border-neutral-200 dark:border-neutral-800" />

        {/* Layers */}
        <div>
            <label className="text-xs text-neutral-500 block mb-2 flex items-center gap-1">
                <Layers className="w-3 h-3" />
                Disposition
            </label>
            <div className="flex gap-2">
                <button
                    onClick={() => bringToFront(selectedId)}
                    className="flex-1 flex items-center justify-center gap-1 px-2 py-1.5 bg-neutral-100 dark:bg-neutral-800 rounded text-xs hover:bg-neutral-200"
                >
                    <ChevronUp className="w-3 h-3" /> Premier plan
                </button>
                <button
                    onClick={() => sendToBack(selectedId)}
                    className="flex-1 flex items-center justify-center gap-1 px-2 py-1.5 bg-neutral-100 dark:bg-neutral-800 rounded text-xs hover:bg-neutral-200"
                >
                    <ChevronDown className="w-3 h-3" /> Arrière plan
                </button>
            </div>
        </div>

      </div>
    </div>
  );
}
