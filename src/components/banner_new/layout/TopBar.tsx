import {
  Eye,
  Edit3,
  Download,
  ArrowLeft,
  Smartphone,
  Monitor,
  Loader2,
  Save,
  Undo2,
  Redo2,
  Check,
  CloudOff
} from 'lucide-react';
import { useState, useCallback } from 'react';
import { useStore } from 'zustand';
import { useLanguage } from '../../../contexts/LanguageContext';
import { useBannerStore } from '../store/bannerStore';

interface TopBarProps {
  onBack?: () => void;
  viewMode: 'edit' | 'preview';
  onViewModeChange: (mode: 'edit' | 'preview') => void;
  device: 'desktop' | 'mobile';
  onDeviceChange: (device: 'desktop' | 'mobile') => void;
  onExport?: () => Promise<void>;
  onSave?: () => Promise<void>;
  isSaving?: boolean;
  hasUnsavedChanges?: boolean; // ✅ nouvel indicateur
}

export function TopBar({ onBack, viewMode, onViewModeChange, device, onDeviceChange, onExport, onSave, isSaving, hasUnsavedChanges }: TopBarProps) {
  const [isExporting, setIsExporting] = useState(false);
  const { t } = useLanguage();

  // Access Temporal Store for Undo/Redo
  const pastStatesLength = useStore(useBannerStore.temporal, (state) => state.pastStates.length);
  const futureStatesLength = useStore(useBannerStore.temporal, (state) => state.futureStates.length);
  const canUndo = pastStatesLength > 0;
  const canRedo = futureStatesLength > 0;
  const handleUndo = useCallback(() => useBannerStore.temporal.getState().undo(), []);
  const handleRedo = useCallback(() => useBannerStore.temporal.getState().redo(), []);

  const handleExport = useCallback(async () => {
    if (isExporting || !onExport) return;
    setIsExporting(true);
    try {
      await onExport();
    } finally {
      setIsExporting(false);
    }
  }, [isExporting, onExport]);

  return (
    <div className="h-14 bg-white dark:bg-neutral-900 border-b border-neutral-200 dark:border-neutral-800 flex items-center justify-between px-2 md:px-4 w-full shrink-0 z-30 shadow-soft relative">
      {/* Left: Title, Undo/Redo & auto-save indicator */}
      <div className="flex items-center gap-2 md:gap-4">
        <button
          onClick={onBack}
          className="p-2 hover:bg-neutral-100 dark:hover:bg-neutral-800 rounded-lg transition-colors text-neutral-600 dark:text-neutral-400"
          title={t('banner.editor.backToDashboard')}
        >
          <ArrowLeft className="w-5 h-5" />
        </button>

        {/* Undo / Redo Controls */}
        <div className="flex items-center gap-1 border-l border-r border-neutral-200 dark:border-neutral-800 px-2 h-8">
            <button
                onClick={handleUndo}
                disabled={!canUndo}
                className="p-1.5 hover:bg-neutral-100 dark:hover:bg-neutral-800 disabled:opacity-30 disabled:hover:bg-transparent rounded transition-colors text-neutral-600 dark:text-neutral-400"
                title={t('banner.editor.undo')}
            >
                <Undo2 className="w-4 h-4" />
            </button>
            <button
                onClick={handleRedo}
                disabled={!canRedo}
                className="p-1.5 hover:bg-neutral-100 dark:hover:bg-neutral-800 disabled:opacity-30 disabled:hover:bg-transparent rounded transition-colors text-neutral-600 dark:text-neutral-400"
                title={t('banner.editor.redo')}
            >
                <Redo2 className="w-4 h-4" />
            </button>
        </div>

        <div className="hidden sm:flex flex-col">
          <h1 className="text-neutral-900 dark:text-white font-bold text-sm leading-none">{t('banner.editor.title')}</h1>
          {/* Indicateur de statut de sauvegarde */}
          <div className="flex items-center gap-1 mt-0.5">
            {isSaving ? (
              <span className="flex items-center gap-1 text-[10px] text-blue-500">
                <Loader2 className="w-2.5 h-2.5 animate-spin" /> Sauvegarde...
              </span>
            ) : hasUnsavedChanges ? (
              <span className="flex items-center gap-1 text-[10px] text-amber-500">
                <CloudOff className="w-2.5 h-2.5" /> Modifications non sauvegardées
              </span>
            ) : (
              <span className="flex items-center gap-1 text-[10px] text-green-500">
                <Check className="w-2.5 h-2.5" /> {t('banner.editor.autoDraft')}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Center: View Mode Toggles */}
      <div className="flex bg-neutral-100 dark:bg-neutral-800 p-1 rounded-xl border border-neutral-200 dark:border-neutral-700">
        <button
          onClick={() => onViewModeChange('edit')}
          className={`flex items-center gap-1 md:gap-2 px-2 md:px-4 py-1.5 md:py-2 rounded-lg text-xs md:text-sm font-medium transition-all ${
            viewMode === 'edit'
              ? 'bg-white dark:bg-neutral-700 text-brand-600 dark:text-brand-400 shadow-soft'
              : 'text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white'
          }`}
        >
          <Edit3 className="w-4 h-4" />
          <span>{t('banner.editor.edit')}</span>
        </button>
        <button
          onClick={() => onViewModeChange('preview')}
          className={`flex items-center gap-1 md:gap-2 px-2 md:px-4 py-1.5 md:py-2 rounded-lg text-xs md:text-sm font-medium transition-all ${
            viewMode === 'preview'
              ? 'bg-white dark:bg-neutral-700 text-brand-600 dark:text-brand-400 shadow-soft'
              : 'text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white'
          }`}
        >
          <Eye className="w-4 h-4" />
          <span className="hidden md:inline">{t('banner.editor.previewLinkedin')}</span>
          <span className="md:hidden">{t('banner.editor.preview')}</span>
        </button>
      </div>

      {/* Right: Actions */}
      <div className="flex items-center gap-2 md:gap-3">

        {/* Device Toggle (Only in Preview) */}
        {viewMode === 'preview' && (
          <div className="hidden md:flex items-center border-r border-neutral-200 dark:border-neutral-700 pr-3 mr-1 gap-2">
            <button
              onClick={() => onDeviceChange('desktop')}
              className={`p-2 rounded-lg transition-all ${device === 'desktop' ? 'bg-brand-50 dark:bg-brand-900/20 text-brand-600 dark:text-brand-400' : 'text-neutral-400 dark:text-neutral-500 hover:text-neutral-600 dark:hover:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800'}`}
            >
              <Monitor className="w-5 h-5" />
            </button>
            <button
              onClick={() => onDeviceChange('mobile')}
              className={`p-2 rounded-lg transition-all ${device === 'mobile' ? 'bg-brand-50 dark:bg-brand-900/20 text-brand-600 dark:text-brand-400' : 'text-neutral-400 dark:text-neutral-500 hover:text-neutral-600 dark:hover:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800'}`}
            >
              <Smartphone className="w-5 h-5" />
            </button>
          </div>
        )}

        {/* Save Button — désactivé si déjà sauvegardé ou en cours */}
        <button
          onClick={onSave}
          disabled={isSaving || !hasUnsavedChanges}
          title="Sauvegarder (Ctrl+S)"
          className={`flex items-center gap-1 md:gap-2 px-3 md:px-4 py-2 md:py-2.5 rounded-xl font-semibold text-xs md:text-sm transition-all hover:-translate-y-0.5 disabled:cursor-not-allowed ${
            isSaving
              ? 'bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 opacity-80'
              : hasUnsavedChanges
              ? 'bg-amber-500 hover:bg-amber-600 text-white shadow-lg shadow-amber-500/30'
              : 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 opacity-70'
          }`}
        >
          {isSaving
            ? <><Loader2 className="w-4 h-4 animate-spin" /><span className="hidden sm:inline">{t('banner.editor.saving')}</span></>
            : hasUnsavedChanges
            ? <><Save className="w-4 h-4" /><span className="hidden sm:inline">{t('banner.editor.save')}</span></>
            : <><Check className="w-4 h-4" /><span className="hidden sm:inline">Sauvegardé</span></>
          }
        </button>

        {/* Export Button */}
        <button
          onClick={handleExport}
          disabled={isExporting}
          className="flex items-center gap-1 md:gap-2 px-3 md:px-5 py-2 md:py-2.5 bg-gradient-to-r from-brand-500 via-brand-600 to-brand-700 hover:from-brand-600 hover:via-brand-700 hover:to-brand-800 text-white rounded-xl font-semibold text-xs md:text-sm transition-all shadow-lg shadow-brand-500/30 hover:shadow-xl hover:shadow-brand-500/40 hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isExporting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Download className="w-4 h-4" />}
          <span className="hidden sm:inline">{isExporting ? t('banner.editor.exporting') : t('banner.editor.export')}</span>
        </button>
      </div>
    </div>
  );
}
