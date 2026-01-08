import React, { useState, useRef, useEffect } from 'react';
import { Check, X } from 'lucide-react';

interface ColorPickerProps {
  value: string;
  onChange: (color: string) => void;
  label?: string;
  className?: string;
}

// Palette de couleurs prédéfinies
const PRESET_COLORS = [
  { name: 'Bleu', color: '#2563eb' },
  { name: 'Rouge', color: '#dc2626' },
  { name: 'Vert', color: '#16a34a' },
  { name: 'Violet', color: '#9333ea' },
  { name: 'Rose', color: '#e11d48' },
  { name: 'Orange', color: '#ea580c' },
  { name: 'Ambre', color: '#f59e0b' },
  { name: 'Émeraude', color: '#10b981' },
  { name: 'Cyan', color: '#06b6d4' },
  { name: 'Indigo', color: '#6366f1' },
  { name: 'Noir', color: '#0f172a' },
  { name: 'Gris', color: '#64748b' },
];

export function ColorPicker({ value, onChange, label, className = '' }: ColorPickerProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [customColor, setCustomColor] = useState(value);
  const [isValidColor, setIsValidColor] = useState(true);
  const pickerRef = useRef<HTMLDivElement>(null);

  // Validation de la couleur hexadécimale
  const validateHexColor = (color: string): boolean => {
    return /^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/.test(color);
  };

  // Normaliser la couleur (ajouter # si manquant)
  const normalizeColor = (color: string): string => {
    if (!color) return '#000000';
    if (color.startsWith('#')) return color;
    return `#${color}`;
  };

  useEffect(() => {
    const normalized = normalizeColor(value);
    setCustomColor(normalized);
    setIsValidColor(validateHexColor(normalized));
  }, [value]);

  // Fermer le picker si on clique en dehors
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (pickerRef.current && !pickerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }
  }, [isOpen]);

  const handleColorChange = (color: string) => {
    const normalized = normalizeColor(color);
    if (validateHexColor(normalized)) {
      onChange(normalized);
      setIsValidColor(true);
    } else {
      setIsValidColor(false);
    }
  };

  const handlePresetClick = (color: string) => {
    handleColorChange(color);
    setIsOpen(false);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newColor = e.target.value;
    setCustomColor(newColor);
    handleColorChange(newColor);
  };

  return (
    <div className={`space-y-3 ${className}`}>
      {label && (
        <label className="text-xs font-bold text-neutral-600 dark:text-neutral-400 uppercase tracking-wider block">
          {label}
        </label>
      )}
      
      <div className="flex gap-3 items-center">
        {/* Bouton de couleur avec aperçu */}
        <div className="relative" ref={pickerRef}>
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className={`w-14 h-14 lg:w-12 lg:h-12 rounded-xl border-2 transition-all cursor-pointer active:scale-95 ${
              isValidColor
                ? 'border-neutral-200 dark:border-white/10 hover:border-brand-500 dark:hover:border-brand-400'
                : 'border-red-500 dark:border-red-400'
            }`}
            style={{ backgroundColor: isValidColor ? normalizeColor(customColor) : '#dc2626' }}
            aria-label="Ouvrir le sélecteur de couleur"
          >
            {!isValidColor && (
              <X className="w-6 h-6 text-white mx-auto" strokeWidth={2.5} />
            )}
          </button>

          {/* Palette déroulante */}
          {isOpen && (
            <div className="absolute top-full left-0 mt-2 z-50 bg-white dark:bg-neutral-800 rounded-xl shadow-2xl border-2 border-neutral-200 dark:border-neutral-700 p-4 min-w-[280px]">
              {/* Couleurs prédéfinies */}
              <div className="mb-4">
                <p className="text-xs font-semibold text-neutral-600 dark:text-neutral-400 mb-2 uppercase tracking-wider">
                  Couleurs prédéfinies
                </p>
                <div className="grid grid-cols-6 gap-2">
                  {PRESET_COLORS.map((preset) => (
                    <button
                      key={preset.color}
                      type="button"
                      onClick={() => handlePresetClick(preset.color)}
                      className={`w-10 h-10 rounded-lg transition-all hover:scale-110 active:scale-95 border-2 ${
                        normalizeColor(value) === preset.color
                          ? 'border-brand-500 dark:border-brand-400 ring-2 ring-brand-500/30'
                          : 'border-neutral-200 dark:border-neutral-600'
                      }`}
                      style={{ backgroundColor: preset.color }}
                      title={preset.name}
                      aria-label={preset.name}
                    >
                      {normalizeColor(value) === preset.color && (
                        <Check className="w-5 h-5 text-white mx-auto drop-shadow-lg" strokeWidth={3} />
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* Sélecteur de couleur personnalisé */}
              <div className="mb-4">
                <p className="text-xs font-semibold text-neutral-600 dark:text-neutral-400 mb-2 uppercase tracking-wider">
                  Couleur personnalisée
                </p>
                <div className="flex gap-2 items-center">
                  <input
                    type="color"
                    value={normalizeColor(customColor)}
                    onChange={(e) => handleColorChange(e.target.value)}
                    className="w-12 h-12 rounded-lg border-2 border-neutral-200 dark:border-neutral-600 cursor-pointer"
                  />
                  <input
                    type="text"
                    value={customColor}
                    onChange={handleInputChange}
                    placeholder="#000000"
                    maxLength={7}
                    className={`flex-1 bg-neutral-50 dark:bg-neutral-700 text-neutral-900 dark:text-white text-sm rounded-lg p-2 border-2 transition ${
                      isValidColor
                        ? 'border-neutral-200 dark:border-neutral-600 focus:border-brand-500'
                        : 'border-red-500 dark:border-red-400 focus:border-red-500'
                    } focus:ring-2 focus:ring-brand-500/20 outline-none font-mono`}
                  />
                </div>
                {!isValidColor && (
                  <p className="text-xs text-red-600 dark:text-red-400 mt-1">
                    Format invalide. Utilisez #RRGGBB (ex: #2563eb)
                  </p>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Input texte pour la valeur hex */}
        <input
          type="text"
          value={customColor}
          onChange={handleInputChange}
          placeholder="#000000"
          maxLength={7}
          className={`flex-1 bg-neutral-50 dark:bg-neutral-700 text-neutral-900 dark:text-white text-base lg:text-sm rounded-xl p-4 lg:p-3 border-2 transition min-h-[48px] font-mono ${
            isValidColor
              ? 'border-neutral-200 dark:border-transparent focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20'
              : 'border-red-500 dark:border-red-400 focus:border-red-500 focus:ring-2 focus:ring-red-500/20'
          } outline-none`}
        />
      </div>
    </div>
  );
}

