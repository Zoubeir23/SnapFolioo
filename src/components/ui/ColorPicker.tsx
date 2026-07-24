import React, { useState, useRef, useEffect } from 'react';
import { Check, X, Pipette, Palette, Sparkles, ChevronDown } from 'lucide-react';

interface ColorPickerProps {
  value: string;
  onChange: (color: string) => void;
  label?: string;
  className?: string;
  showPalettes?: boolean;
  compact?: boolean;
}

// Palettes de couleurs prédéfinies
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

// Palettes de couleurs harmonieuses professionnelles
export const COLOR_PALETTES = [
  {
    name: 'Océan Profond',
    description: 'Calme et professionnel',
    colors: {
      primary: '#0077B6',
      primaryDark: '#00B4D8',
      secondary: '#023E8A',
      secondaryDark: '#48CAE4',
      accent: '#90E0EF',
      accentDark: '#CAF0F8',
      background: '#FFFFFF',
      backgroundDark: '#03045E',
    }
  },
  {
    name: 'Forêt Mystique',
    description: 'Nature et sérénité',
    colors: {
      primary: '#2D6A4F',
      primaryDark: '#40916C',
      secondary: '#1B4332',
      secondaryDark: '#52B788',
      accent: '#74C69D',
      accentDark: '#95D5B2',
      background: '#F8FDF9',
      backgroundDark: '#081C15',
    }
  },
  {
    name: 'Coucher de Soleil',
    description: 'Chaleureux et énergique',
    colors: {
      primary: '#F94144',
      primaryDark: '#F8961E',
      secondary: '#F3722C',
      secondaryDark: '#F9C74F',
      accent: '#90BE6D',
      accentDark: '#43AA8B',
      background: '#FFFBF5',
      backgroundDark: '#1A1A2E',
    }
  },
  {
    name: 'Lavande Luxe',
    description: 'Élégant et créatif',
    colors: {
      primary: '#7209B7',
      primaryDark: '#B5179E',
      secondary: '#560BAD',
      secondaryDark: '#F72585',
      accent: '#4CC9F0',
      accentDark: '#4895EF',
      background: '#FAF8FF',
      backgroundDark: '#10002B',
    }
  },
  {
    name: 'Minuit Moderne',
    description: 'Sombre et sophistiqué',
    colors: {
      primary: '#6366F1',
      primaryDark: '#818CF8',
      secondary: '#4F46E5',
      secondaryDark: '#A5B4FC',
      accent: '#22D3EE',
      accentDark: '#67E8F9',
      background: '#F8FAFC',
      backgroundDark: '#0F172A',
    }
  },
  {
    name: 'Rose Doré',
    description: 'Luxueux et féminin',
    colors: {
      primary: '#BE185D',
      primaryDark: '#EC4899',
      secondary: '#9D174D',
      secondaryDark: '#F472B6',
      accent: '#D4AF37',
      accentDark: '#FCD34D',
      background: '#FFF5F7',
      backgroundDark: '#1F1F1F',
    }
  },
  {
    name: 'Terre & Argile',
    description: 'Naturel et authentique',
    colors: {
      primary: '#92400E',
      primaryDark: '#D97706',
      secondary: '#78350F',
      secondaryDark: '#F59E0B',
      accent: '#065F46',
      accentDark: '#10B981',
      background: '#FFFBEB',
      backgroundDark: '#1C1917',
    }
  },
  {
    name: 'Tech Futuriste',
    description: 'Moderne et innovant',
    colors: {
      primary: '#7C3AED',
      primaryDark: '#A78BFA',
      secondary: '#06B6D4',
      secondaryDark: '#22D3EE',
      accent: '#F59E0B',
      accentDark: '#FBBF24',
      background: '#FFFFFF',
      backgroundDark: '#0C0A09',
    }
  },
  {
    name: 'Corail Tropical',
    description: 'Vibrant et joyeux',
    colors: {
      primary: '#FF6B6B',
      primaryDark: '#FF8787',
      secondary: '#4ECDC4',
      secondaryDark: '#72EFD4',
      accent: '#FFE66D',
      accentDark: '#FFF3A3',
      background: '#FFFFFF',
      backgroundDark: '#2C3E50',
    }
  },
  {
    name: 'Monochrome Élégant',
    description: 'Minimaliste et chic',
    colors: {
      primary: '#1A1A1A',
      primaryDark: '#FFFFFF',
      secondary: '#404040',
      secondaryDark: '#E5E5E5',
      accent: '#737373',
      accentDark: '#A3A3A3',
      background: '#FAFAFA',
      backgroundDark: '#0A0A0A',
    }
  },
  {
    name: 'Arctic Blue',
    description: 'Frais et corporate',
    colors: {
      primary: '#1E40AF',
      primaryDark: '#3B82F6',
      secondary: '#1E3A8A',
      secondaryDark: '#60A5FA',
      accent: '#0EA5E9',
      accentDark: '#38BDF8',
      background: '#F0F9FF',
      backgroundDark: '#0C1929',
    }
  },
  {
    name: 'Menthe Fraîche',
    description: 'Rafraîchissant et moderne',
    colors: {
      primary: '#059669',
      primaryDark: '#10B981',
      secondary: '#047857',
      secondaryDark: '#34D399',
      accent: '#0891B2',
      accentDark: '#22D3EE',
      background: '#ECFDF5',
      backgroundDark: '#022C22',
    }
  },
];

// Nuances pour une couleur donnée
const generateShades = (hex: string): string[] => {
  const result: string[] = [];
  const rgb = hexToRgb(hex);
  if (!rgb) return [hex];

  // Générer 5 nuances plus claires et 4 plus foncées
  for (let i = 4; i >= 1; i--) {
    const factor = 1 + (i * 0.15);
    result.push(rgbToHex(
      Math.min(255, Math.round(rgb.r * factor)),
      Math.min(255, Math.round(rgb.g * factor)),
      Math.min(255, Math.round(rgb.b * factor))
    ));
  }
  result.push(hex);
  for (let i = 1; i <= 4; i++) {
    const factor = 1 - (i * 0.15);
    result.push(rgbToHex(
      Math.max(0, Math.round(rgb.r * factor)),
      Math.max(0, Math.round(rgb.g * factor)),
      Math.max(0, Math.round(rgb.b * factor))
    ));
  }
  return result;
};

// Utilitaires de conversion de couleurs
const hexToRgb = (hex: string): { r: number; g: number; b: number } | null => {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result ? {
    r: parseInt(result[1], 16),
    g: parseInt(result[2], 16),
    b: parseInt(result[3], 16)
  } : null;
};

const rgbToHex = (r: number, g: number, b: number): string => {
  return '#' + [r, g, b].map(x => {
    const hex = x.toString(16);
    return hex.length === 1 ? '0' + hex : hex;
  }).join('');
};

// Obtenir une couleur de texte contrastée
export const getContrastColor = (hex: string): string => {
  const rgb = hexToRgb(hex);
  if (!rgb) return '#000000';
  const luminance = (0.299 * rgb.r + 0.587 * rgb.g + 0.114 * rgb.b) / 255;
  return luminance > 0.5 ? '#000000' : '#FFFFFF';
};

export function ColorPicker({
  value,
  onChange,
  label,
  className = '',
  showPalettes = true,
  compact = false
}: ColorPickerProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [customColor, setCustomColor] = useState(value);
  const [isValidColor, setIsValidColor] = useState(true);
  const [activeTab, setActiveTab] = useState<'colors' | 'palettes' | 'shades'>('colors');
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
      setCustomColor(normalized);
      setIsValidColor(true);
    } else {
      setCustomColor(color);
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

  const shades = generateShades(normalizeColor(value));

  if (compact) {
    return (
      <div className={`${className}`}>
        {label && (
          <label className="text-xs font-bold text-neutral-600 dark:text-neutral-400 uppercase tracking-wider block mb-2">
            {label}
          </label>
        )}
        <div className="relative" ref={pickerRef}>
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="w-10 h-10 rounded-lg border-2 border-neutral-200 dark:border-neutral-600 hover:border-brand-500 transition-all cursor-pointer"
            style={{ backgroundColor: normalizeColor(customColor) }}
            aria-label="Ouvrir le sélecteur de couleur"
          />
          {isOpen && (
            <div className="absolute top-full left-0 mt-2 z-50 bg-white dark:bg-neutral-800 rounded-xl shadow-2xl border-2 border-neutral-200 dark:border-neutral-700 p-3 min-w-[200px]">
              <div className="grid grid-cols-6 gap-1.5 mb-3">
                {PRESET_COLORS.map((preset) => (
                  <button
                    key={preset.color}
                    type="button"
                    onClick={() => handlePresetClick(preset.color)}
                    className="w-7 h-7 rounded-md transition-all hover:scale-110 active:scale-95 border border-neutral-200 dark:border-neutral-600"
                    style={{ backgroundColor: preset.color }}
                    title={preset.name}
                  />
                ))}
              </div>
              <input
                type="color"
                value={normalizeColor(customColor)}
                onChange={(e) => handleColorChange(e.target.value)}
                className="w-full h-8 rounded-lg cursor-pointer"
              />
            </div>
          )}
        </div>
      </div>
    );
  }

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

          {/* Palette déroulante améliorée */}
          {isOpen && (
            <div className="absolute top-full left-0 mt-2 z-50 bg-white dark:bg-neutral-800 rounded-xl shadow-2xl border-2 border-neutral-200 dark:border-neutral-700 p-4 min-w-[320px] max-h-[400px] overflow-y-auto">

              {/* Onglets */}
              {showPalettes && (
                <div className="flex gap-1 mb-4 bg-neutral-100 dark:bg-neutral-700 rounded-lg p-1">
                  <button
                    type="button"
                    onClick={() => setActiveTab('colors')}
                    className={`flex-1 flex items-center justify-center gap-1.5 px-3 py-2 rounded-md text-xs font-semibold transition-all ${
                      activeTab === 'colors'
                        ? 'bg-white dark:bg-neutral-600 text-neutral-900 dark:text-white shadow-sm'
                        : 'text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white'
                    }`}
                  >
                    <Pipette className="w-3.5 h-3.5" />
                    Couleurs
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('palettes')}
                    className={`flex-1 flex items-center justify-center gap-1.5 px-3 py-2 rounded-md text-xs font-semibold transition-all ${
                      activeTab === 'palettes'
                        ? 'bg-white dark:bg-neutral-600 text-neutral-900 dark:text-white shadow-sm'
                        : 'text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white'
                    }`}
                  >
                    <Palette className="w-3.5 h-3.5" />
                    Palettes
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('shades')}
                    className={`flex-1 flex items-center justify-center gap-1.5 px-3 py-2 rounded-md text-xs font-semibold transition-all ${
                      activeTab === 'shades'
                        ? 'bg-white dark:bg-neutral-600 text-neutral-900 dark:text-white shadow-sm'
                        : 'text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white'
                    }`}
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    Nuances
                  </button>
                </div>
              )}

              {/* Contenu des onglets */}
              {activeTab === 'colors' && (
                <>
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
                  <div>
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
                </>
              )}

              {activeTab === 'palettes' && showPalettes && (
                <div className="space-y-3">
                  <p className="text-xs font-semibold text-neutral-600 dark:text-neutral-400 uppercase tracking-wider">
                    Choisir une couleur d'une palette
                  </p>
                  {COLOR_PALETTES.slice(0, 6).map((palette) => (
                    <div key={palette.name} className="group">
                      <p className="text-xs font-medium text-neutral-700 dark:text-neutral-300 mb-1">
                        {palette.name}
                      </p>
                      <div className="flex gap-1">
                        {Object.entries(palette.colors).slice(0, 4).map(([key, color]) => (
                          <button
                            key={key}
                            type="button"
                            onClick={() => handlePresetClick(color)}
                            className={`flex-1 h-8 rounded-md transition-all hover:scale-105 active:scale-95 border ${
                              normalizeColor(value) === color
                                ? 'border-brand-500 ring-2 ring-brand-500/30'
                                : 'border-transparent'
                            }`}
                            style={{ backgroundColor: color }}
                            title={`${palette.name} - ${key}`}
                          />
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === 'shades' && (
                <div>
                  <p className="text-xs font-semibold text-neutral-600 dark:text-neutral-400 mb-2 uppercase tracking-wider">
                    Nuances de la couleur actuelle
                  </p>
                  <div className="flex rounded-lg overflow-hidden">
                    {shades.map((shade, index) => (
                      <button
                        key={index}
                        type="button"
                        onClick={() => handlePresetClick(shade)}
                        className={`flex-1 h-10 transition-all hover:scale-y-125 ${
                          normalizeColor(value) === shade ? 'ring-2 ring-brand-500 ring-inset' : ''
                        }`}
                        style={{ backgroundColor: shade }}
                        title={shade}
                      />
                    ))}
                  </div>
                  <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-2 text-center">
                    Cliquez pour sélectionner une nuance
                  </p>
                </div>
              )}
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

// Composant pour sélectionner une palette complète
interface PaletteSelectorProps {
  onSelect: (palette: typeof COLOR_PALETTES[0]['colors']) => void;
  className?: string;
}

export function PaletteSelector({ onSelect, className = '' }: PaletteSelectorProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedPalette, setSelectedPalette] = useState<string | null>(null);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }
  }, [isOpen]);

  const handleSelectPalette = (palette: typeof COLOR_PALETTES[0]) => {
    setSelectedPalette(palette.name);
    onSelect(palette.colors);
    setIsOpen(false);
  };

  return (
    <div className={`relative ${className}`} ref={ref}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between gap-3 px-4 py-3 bg-gradient-to-r from-brand-500/10 to-purple-500/10 dark:from-brand-500/20 dark:to-purple-500/20 border-2 border-brand-200 dark:border-brand-800 rounded-xl hover:border-brand-400 dark:hover:border-brand-600 transition-all group"
      >
        <div className="flex items-center gap-3">
          <div className="p-2 bg-gradient-to-br from-brand-500 to-purple-500 rounded-lg">
            <Palette className="w-5 h-5 text-white" />
          </div>
          <div className="text-left">
            <p className="font-semibold text-neutral-900 dark:text-white text-sm">
              {selectedPalette || 'Choisir une palette'}
            </p>
            <p className="text-xs text-neutral-500 dark:text-neutral-400">
              Appliquer des couleurs harmonieuses
            </p>
          </div>
        </div>
        <ChevronDown className={`w-5 h-5 text-neutral-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <div className="absolute top-full left-0 right-0 mt-2 z-50 bg-white dark:bg-neutral-800 rounded-xl shadow-2xl border-2 border-neutral-200 dark:border-neutral-700 p-4 max-h-[400px] overflow-y-auto">
          <p className="text-xs font-bold text-neutral-600 dark:text-neutral-400 uppercase tracking-wider mb-3">
            Palettes de couleurs professionnelles
          </p>
          <div className="space-y-2">
            {COLOR_PALETTES.map((palette) => (
              <button
                key={palette.name}
                type="button"
                onClick={() => handleSelectPalette(palette)}
                className={`w-full p-3 rounded-lg border-2 transition-all hover:border-brand-400 dark:hover:border-brand-500 text-left ${
                  selectedPalette === palette.name
                    ? 'border-brand-500 bg-brand-50 dark:bg-brand-900/20'
                    : 'border-neutral-200 dark:border-neutral-700 hover:bg-neutral-50 dark:hover:bg-neutral-700/50'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <p className="font-semibold text-neutral-900 dark:text-white text-sm">{palette.name}</p>
                    <p className="text-xs text-neutral-500 dark:text-neutral-400">{palette.description}</p>
                  </div>
                  {selectedPalette === palette.name && (
                    <Check className="w-5 h-5 text-brand-500" />
                  )}
                </div>
                <div className="flex gap-1 rounded-lg overflow-hidden">
                  <div className="flex-1 h-6" style={{ backgroundColor: palette.colors.primary }} />
                  <div className="flex-1 h-6" style={{ backgroundColor: palette.colors.secondary }} />
                  <div className="flex-1 h-6" style={{ backgroundColor: palette.colors.accent }} />
                  <div className="flex-1 h-6 border-r border-neutral-300 dark:border-neutral-600" style={{ backgroundColor: palette.colors.background }} />
                  <div className="flex-1 h-6" style={{ backgroundColor: palette.colors.backgroundDark }} />
                </div>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
