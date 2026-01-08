import React from 'react';
import { useLanguage } from '../../../contexts/LanguageContext';

interface ProfilePanelProps {
  title: string;
  subtitle: string;
  textColor: string;
  onChange: (field: 'title' | 'subtitle', value: string) => void;
  onTextColorChange: (color: string) => void;
}

const TEXT_COLOR_PRESETS = [
  { color: '#FFFFFF', label: 'Blanc' },
  { color: '#000000', label: 'Noir' },
  { color: '#1F2937', label: 'Gris foncé' },
  { color: '#6B7280', label: 'Gris' },
  { color: '#F59E0B', label: 'Orange' },
  { color: '#EF4444', label: 'Rouge' },
  { color: '#22C55E', label: 'Vert' },
  { color: '#3B82F6', label: 'Bleu' },
  { color: '#8B5CF6', label: 'Violet' },
  { color: '#EC4899', label: 'Rose' },
  { color: '#14B8A6', label: 'Cyan' },
  { color: '#F97316', label: 'Mandarine' },
];

export function ProfilePanel({ title, subtitle, textColor, onChange, onTextColorChange }: ProfilePanelProps) {
  const { t } = useLanguage();
  
  return (
    <div className="fixed md:relative inset-0 md:inset-auto top-14 md:top-0 bottom-16 md:bottom-0 w-full md:w-[320px] h-auto md:h-full bg-white dark:bg-neutral-900 border-r-0 md:border-r border-neutral-200 dark:border-neutral-800 flex flex-col z-40 md:z-auto md:shrink-0 overflow-hidden">
      <div className="p-4 md:p-5 border-b border-neutral-200 dark:border-neutral-800">
        <h2 className="text-base md:text-lg font-bold text-neutral-900 dark:text-white">{t('banner.text.title')}</h2>
        <p className="text-[10px] md:text-xs text-neutral-500 dark:text-neutral-400 mt-1">{t('banner.text.description')}</p>
      </div>

      <div className="p-4 md:p-5 space-y-5 md:space-y-6 flex-1 overflow-y-auto">
        {/* Title Input */}
        <div className="space-y-2">
          <label htmlFor="title-input" className="text-xs md:text-sm font-semibold text-neutral-700 dark:text-neutral-300">
            {t('banner.text.mainTitle')}
          </label>
          <input
            id="title-input"
            type="text"
            value={title}
            onChange={(e) => onChange('title', e.target.value)}
            className="w-full px-3 md:px-4 py-2.5 md:py-3 bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 rounded-lg md:rounded-xl text-sm text-neutral-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-500/20 dark:focus:ring-brand-400/20 focus:border-brand-500 dark:focus:border-brand-400 transition-all shadow-soft hover:shadow-medium"
            placeholder={t('banner.text.titlePlaceholder')}
          />
          <p className="text-[10px] text-neutral-500 dark:text-neutral-400">{t('banner.text.titleHint')}</p>
        </div>

        {/* Subtitle Input */}
        <div className="space-y-2">
          <label htmlFor="subtitle-input" className="text-xs md:text-sm font-semibold text-neutral-700 dark:text-neutral-300">
            {t('banner.text.subtitle')}
          </label>
          <textarea
            id="subtitle-input"
            value={subtitle}
            onChange={(e) => onChange('subtitle', e.target.value)}
            rows={3}
             className="w-full px-3 md:px-4 py-2.5 md:py-3 bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 rounded-lg md:rounded-xl text-sm text-neutral-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-500/20 dark:focus:ring-brand-400/20 focus:border-brand-500 dark:focus:border-brand-400 transition-all resize-none shadow-soft hover:shadow-medium"
             placeholder={t('banner.text.subtitlePlaceholder')}
          />
           <p className="text-[10px] text-neutral-500 dark:text-neutral-400">{t('banner.text.subtitleHint')}</p>
        </div>

        {/* Text Color Picker */}
        <div className="space-y-3">
          <label className="text-xs md:text-sm font-semibold text-neutral-700 dark:text-neutral-300">
            {t('banner.text.color')}
          </label>
          
          {/* Current color preview */}
          <div className="flex items-center gap-3 p-3 bg-neutral-50 dark:bg-neutral-800/50 rounded-xl">
            <div 
              className="w-10 h-10 rounded-lg border-2 border-neutral-200 dark:border-neutral-600 shadow-sm"
              style={{ backgroundColor: textColor }}
            />
            <div className="flex-1">
              <input
                type="text"
                value={textColor}
                onChange={(e) => onTextColorChange(e.target.value)}
                className="w-full px-2 py-1 bg-white dark:bg-neutral-700 border border-neutral-200 dark:border-neutral-600 rounded-md text-xs font-mono text-neutral-900 dark:text-white uppercase"
                placeholder="#FFFFFF"
              />
            </div>
            <input
              type="color"
              value={textColor}
              onChange={(e) => onTextColorChange(e.target.value)}
              className="w-8 h-8 cursor-pointer rounded border-0"
              title={t('banner.text.customColor')}
            />
          </div>

          {/* Color presets */}
          <div className="grid grid-cols-6 gap-2">
            {TEXT_COLOR_PRESETS.map((preset) => (
              <button
                key={preset.color}
                onClick={() => onTextColorChange(preset.color)}
                className={`w-full aspect-square rounded-lg border-2 transition-all hover:scale-110 ${
                  textColor.toUpperCase() === preset.color.toUpperCase()
                    ? 'border-brand-500 dark:border-brand-400 ring-2 ring-brand-500/30'
                    : 'border-neutral-200 dark:border-neutral-600 hover:border-brand-400'
                }`}
                style={{ backgroundColor: preset.color }}
                title={preset.label}
              />
            ))}
          </div>
          <p className="text-[10px] text-neutral-500 dark:text-neutral-400">{t('banner.text.colorHint')}</p>
        </div>
      </div>
    </div>
  );
}
