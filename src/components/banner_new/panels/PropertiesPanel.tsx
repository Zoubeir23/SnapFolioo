import { useBannerStore } from '../store/bannerStore';
import { Trash2, Copy, Layers, ChevronUp, ChevronDown, AlignLeft, AlignCenter, AlignRight } from 'lucide-react';
import { useLanguage } from '../../../contexts/LanguageContext';

// Number('') === 0 et Number('-') === NaN : sans garde, un champ vide ou une
// saisie partielle ecrirait des valeurs invalides dans le store puis dans les
// styles inline et le payload persiste.
function toNumber(raw: string, fallback: number): number {
  const parsed = Number(raw);
  return raw === '' || Number.isNaN(parsed) ? fallback : parsed;
}

export function PropertiesPanel() {
  const { t } = useLanguage();
  const { selectedIds, elements, updateElement, removeElement, bringToFront, sendToBack, addElement } = useBannerStore();

  if (selectedIds.length === 0) return null;

  // Multi-selection not fully supported in UI yet, take first
  const selectedId = selectedIds[0];
  const element = elements.find(el => el.id === selectedId);

  if (!element) return null;

  const handleDuplicate = () => {
    const { id: _id, zIndex: _zIndex, metadata: _metadata, ...rest } = element;
    addElement({ ...rest, x: element.x + 20, y: element.y + 20 });
  };

  const handleStyleChange = (key: string, value: string | number) => {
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
          {element.type === 'text' ? t('banner.properties.text') : element.type === 'image' ? t('banner.properties.image') : t('banner.properties.element')}
        </h2>
        <div className="flex gap-1">
            <button onClick={handleDuplicate} className="p-1.5 hover:bg-neutral-100 rounded" title={t('banner.properties.duplicate')}>
                <Copy className="w-4 h-4" />
            </button>
            <button onClick={() => removeElement(selectedId)} className="p-1.5 hover:bg-red-100 text-red-500 rounded" title={t('banner.properties.delete')}>
                <Trash2 className="w-4 h-4" />
            </button>
        </div>
      </div>

      <div className="p-4 space-y-6">
        {/* Common: Position & Size */}
        <div className="grid grid-cols-2 gap-2 text-xs">
            <div>
                <label className="text-neutral-500 block mb-1">{t('banner.properties.x')}</label>
                <input
                    type="number"
                    value={Math.round(element.x)}
                    onChange={(e) => updateElement(selectedId, { x: toNumber(e.target.value, element.x) })}
                    className="w-full p-1 border rounded bg-neutral-50 dark:bg-neutral-800"
                />
            </div>
            <div>
                <label className="text-neutral-500 block mb-1">{t('banner.properties.y')}</label>
                <input
                    type="number"
                    value={Math.round(element.y)}
                    onChange={(e) => updateElement(selectedId, { y: toNumber(e.target.value, element.y) })}
                    className="w-full p-1 border rounded bg-neutral-50 dark:bg-neutral-800"
                />
            </div>
            <div>
                <label className="text-neutral-500 block mb-1">{t('banner.properties.width')}</label>
                <input
                    type="number"
                    value={Math.round(element.width)}
                    onChange={(e) => updateElement(selectedId, { width: toNumber(e.target.value, element.width) })}
                    className="w-full p-1 border rounded bg-neutral-50 dark:bg-neutral-800"
                />
            </div>
            <div>
                <label className="text-neutral-500 block mb-1">{t('banner.properties.height')}</label>
                <input
                    type="number"
                    value={Math.round(element.height)}
                    onChange={(e) => updateElement(selectedId, { height: toNumber(e.target.value, element.height) })}
                    className="w-full p-1 border rounded bg-neutral-50 dark:bg-neutral-800"
                />
            </div>
             <div>
                <label className="text-neutral-500 block mb-1">{t('banner.properties.rotation')}</label>
                <input
                    type="number"
                    value={Math.round(element.rotation)}
                    onChange={(e) => updateElement(selectedId, { rotation: toNumber(e.target.value, element.rotation) })}
                    className="w-full p-1 border rounded bg-neutral-50 dark:bg-neutral-800"
                />
            </div>
            <div>
                <label className="text-neutral-500 block mb-1">{t('banner.properties.opacity')}</label>
                <input
                    type="number"
                    min="0" max="1" step="0.1"
                    value={element.opacity}
                    onChange={(e) => updateElement(selectedId, { opacity: toNumber(e.target.value, element.opacity) })}
                    className="w-full p-1 border rounded bg-neutral-50 dark:bg-neutral-800"
                />
            </div>
        </div>

        <hr className="border-neutral-200 dark:border-neutral-800" />

        {/* Text Specific */}
        {element.type === 'text' && (
            <div className="space-y-4">
                <div>
                    <label className="text-xs text-neutral-500 block mb-1">{t('banner.properties.content')}</label>
                    <textarea
                        value={element.content}
                        onChange={(e) => updateElement(selectedId, { content: e.target.value })}
                        className="w-full p-2 border rounded bg-neutral-50 dark:bg-neutral-800 text-sm h-20 resize-none"
                    />
                </div>

                <div>
                    <label className="text-xs text-neutral-500 block mb-1">{t('banner.properties.color')}</label>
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
                        <label className="text-xs text-neutral-500 block mb-1">{t('banner.properties.fontSize')}</label>
                        <input
                            type="number"
                            value={element.style.fontSize || 16}
                            onChange={(e) => handleStyleChange('fontSize', toNumber(e.target.value, element.style.fontSize || 16))}
                            className="w-full p-1 border rounded bg-neutral-50 dark:bg-neutral-800 text-sm"
                        />
                     </div>
                     <div>
                        <label className="text-xs text-neutral-500 block mb-1">{t('banner.properties.fontWeight')}</label>
                        <select
                            value={element.style.fontWeight || 'normal'}
                            onChange={(e) => handleStyleChange('fontWeight', e.target.value)}
                            className="w-full p-1 border rounded bg-neutral-50 dark:bg-neutral-800 text-sm"
                        >
                            <option value="normal">{t('banner.properties.weightNormal')}</option>
                            <option value="bold">{t('banner.properties.weightBold')}</option>
                            <option value="300">{t('banner.properties.weightLight')}</option>
                            <option value="600">{t('banner.properties.weightSemibold')}</option>
                            <option value="800">{t('banner.properties.weightExtrabold')}</option>
                        </select>
                     </div>
                </div>

                 <div>
                    <label className="text-xs text-neutral-500 block mb-1">{t('banner.properties.alignment')}</label>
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
                {t('banner.properties.layering')}
            </label>
            <div className="flex gap-2">
                <button
                    onClick={() => bringToFront(selectedId)}
                    className="flex-1 flex items-center justify-center gap-1 px-2 py-1.5 bg-neutral-100 dark:bg-neutral-800 rounded text-xs hover:bg-neutral-200"
                >
                    <ChevronUp className="w-3 h-3" /> {t('banner.properties.bringToFront')}
                </button>
                <button
                    onClick={() => sendToBack(selectedId)}
                    className="flex-1 flex items-center justify-center gap-1 px-2 py-1.5 bg-neutral-100 dark:bg-neutral-800 rounded text-xs hover:bg-neutral-200"
                >
                    <ChevronDown className="w-3 h-3" /> {t('banner.properties.sendToBack')}
                </button>
            </div>
        </div>

      </div>
    </div>
  );
}
