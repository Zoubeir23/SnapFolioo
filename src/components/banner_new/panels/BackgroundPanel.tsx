import React from 'react';
import { useLanguage } from '../../../contexts/LanguageContext';
import { useBannerStore } from '../store/bannerStore';

// Couleurs premium - Palette étendue
const PRESET_COLORS = [
  // Neutrals
  { name: 'White', value: '#FFFFFF' },
  { name: 'Light Gray', value: '#f5f5f5' },
  { name: 'Neutral Gray', value: '#737373' },
  { name: 'Dark Gray', value: '#404040' },
  { name: 'Deep Black', value: '#171717' },
  { name: 'Carbon', value: '#0a0a0a' },
  // Blues
  { name: 'LinkedIn Blue', value: '#0A66C2' },
  { name: 'Royal Blue', value: '#1e40af' },
  { name: 'Sky Blue', value: '#0ea5e9' },
  { name: 'Indigo', value: '#6366F1' },
  { name: 'Indigo Deep', value: '#4338CA' },
  // Cyans & Teals
  { name: 'Cyan', value: '#06B6D4' },
  { name: 'Cyan Electric', value: '#22D3EE' },
  { name: 'Teal', value: '#14b8a6' },
  // Greens
  { name: 'Emerald', value: '#10b981' },
  { name: 'Green', value: '#22C55E' },
  { name: 'Forest', value: '#166534' },
  // Purples & Pinks
  { name: 'Violet', value: '#7c3aed' },
  { name: 'Purple', value: '#a855f7' },
  { name: 'Fuchsia', value: '#d946ef' },
  { name: 'Pink', value: '#ec4899' },
  { name: 'Rose', value: '#f43f5e' },
  // Warm Colors
  { name: 'Red', value: '#ef4444' },
  { name: 'Orange', value: '#f97316' },
  { name: 'Amber', value: '#f59e0b' },
  { name: 'Yellow', value: '#eab308' },
];

const GRADIENTS = [
  // Classic Gradients
  { name: 'Indigo Dream', value: 'linear-gradient(135deg, #6366F1 0%, #4338CA 100%)' },
  { name: 'Cyber Wave', value: 'linear-gradient(135deg, #06B6D4 0%, #22D3EE 100%)' },
  { name: 'Purple Haze', value: 'linear-gradient(135deg, #4338CA 0%, #06B6D4 100%)' },
  { name: 'Night Sky', value: 'linear-gradient(135deg, #171717 0%, #4338CA 100%)' },
  // Aurora & Cosmic
  { name: 'Aurora', value: 'linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)' },
  { name: 'Ocean', value: 'linear-gradient(135deg, #0c3483 0%, #a2b6df 50%, #6b8cce 100%)' },
  { name: 'Sunset', value: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)' },
  { name: 'Midnight', value: 'linear-gradient(135deg, #0f0c29 0%, #302b63 50%, #24243e 100%)' },
  // Nature
  { name: 'Forest', value: 'linear-gradient(135deg, #134e5e 0%, #71b280 100%)' },
  { name: 'Cosmic', value: 'linear-gradient(135deg, #7f00ff 0%, #e100ff 100%)' },
  { name: 'Fire', value: 'linear-gradient(135deg, #f12711 0%, #f5af19 100%)' },
  { name: 'Arctic', value: 'linear-gradient(135deg, #74ebd5 0%, #9face6 100%)' },
  // Dual Tone (LinkRefine style)
  { name: 'Pink Purple', value: 'linear-gradient(90deg, #ec4899 0%, #8b5cf6 100%)' },
  { name: 'Blue Teal', value: 'linear-gradient(90deg, #3b82f6 0%, #14b8a6 100%)' },
  { name: 'Orange Red', value: 'linear-gradient(90deg, #f97316 0%, #ef4444 100%)' },
  { name: 'Green Yellow', value: 'linear-gradient(90deg, #22c55e 0%, #eab308 100%)' },
  // Mesh style
  { name: 'Rainbow', value: 'linear-gradient(135deg, #ff6b6b 0%, #feca57 25%, #48dbfb 50%, #ff9ff3 75%, #54a0ff 100%)' },
  { name: 'Nebula', value: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 25%, #0f3460 50%, #533483 75%, #e94560 100%)' },
  { name: 'Candy', value: 'linear-gradient(135deg, #f472b6 0%, #c084fc 50%, #60a5fa 100%)' },
  { name: 'Earth', value: 'linear-gradient(135deg, #78350f 0%, #a16207 50%, #65a30d 100%)' },
];

export function BackgroundPanel() {
  const { t } = useLanguage();
  const { canvasConfig, setCanvasConfig } = useBannerStore();
  const currentColor = canvasConfig.backgroundColor;

  const handleChange = (color: string) => {
    setCanvasConfig({ backgroundColor: color });
  };
  
  return (
    <div className="fixed md:relative inset-0 md:inset-auto top-14 md:top-0 bottom-16 md:bottom-0 w-full md:w-[320px] h-auto md:h-full bg-white dark:bg-neutral-900 border-r-0 md:border-r border-neutral-200 dark:border-neutral-800 flex flex-col z-40 md:z-auto md:shrink-0 overflow-hidden">
      <div className="p-4 md:p-5 border-b border-neutral-200 dark:border-neutral-800">
        <h2 className="text-base md:text-lg font-bold text-neutral-900 dark:text-white">{t('banner.background.title')}</h2>
        <p className="text-[10px] md:text-xs text-neutral-500 dark:text-neutral-400 mt-1">{t('banner.background.description')}</p>
      </div>

      <div className="p-4 md:p-5 overflow-y-auto flex-1 space-y-6 md:space-y-8 custom-scrollbar">
        {/* Solid Colors */}
        <section>
          <h3 className="text-xs font-bold uppercase tracking-wider text-neutral-600 dark:text-neutral-400 mb-3 md:mb-4">{t('banner.background.solidColors')}</h3>
          <div className="grid grid-cols-6 md:grid-cols-4 gap-2 md:gap-3">
            {PRESET_COLORS.map((color) => (
              <button
                key={color.value}
                onClick={() => handleChange(color.value)}
                className={`
                  w-12 h-12 rounded-xl border-2 shadow-soft transition-all hover:scale-110 hover:shadow-lg focus:outline-none
                  ${currentColor === color.value ? 'ring-2 ring-offset-2 ring-brand-500 dark:ring-brand-400 scale-110' : 'border-neutral-200 dark:border-neutral-700'}
                `}
                style={{ backgroundColor: color.value }}
                title={color.name}
              />
            ))}
          </div>
        </section>

        {/* Custom Color */}
        <section>
           <h3 className="text-xs font-bold uppercase tracking-wider text-neutral-600 dark:text-neutral-400 mb-4">{t('banner.background.custom')}</h3>
           <div className="flex items-center gap-4">
             <div className="w-12 h-12 rounded-xl border-2 border-neutral-200 dark:border-neutral-700 overflow-hidden relative shadow-soft">
                <input
                  type="color"
                  value={currentColor.startsWith('#') ? currentColor : '#000000'}
                  onChange={(e) => handleChange(e.target.value)}
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150%] h-[150%] p-0 m-0 cursor-pointer border-0"
                />
             </div>
             <span className="text-sm font-mono font-semibold text-neutral-900 dark:text-white uppercase bg-neutral-100 dark:bg-neutral-800 px-3 py-2 rounded-lg border border-neutral-200 dark:border-neutral-700 shadow-soft">
               {currentColor}
             </span>
           </div>
        </section>

        {/* Gradients */}
        <section>
          <h3 className="text-xs font-bold uppercase tracking-wider text-neutral-600 dark:text-neutral-400 mb-3 md:mb-4">{t('banner.background.gradients')}</h3>
          <div className="grid grid-cols-2 md:grid-cols-1 gap-2 md:gap-3">
            {GRADIENTS.map((grad) => (
              <button
                key={grad.name}
                onClick={() => handleChange(grad.value)}
                className="w-full h-12 md:h-14 rounded-xl border-2 border-neutral-200 dark:border-neutral-700 shadow-soft hover:shadow-lg hover:scale-105 transition-all relative overflow-hidden group"
                style={{ background: grad.value }}
              >
                <span className="absolute inset-0 flex items-center justify-center text-white font-semibold text-[10px] md:text-xs opacity-100 md:opacity-0 group-hover:opacity-100 bg-black/20 transition-opacity">
                  {grad.name}
                </span>
              </button>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
