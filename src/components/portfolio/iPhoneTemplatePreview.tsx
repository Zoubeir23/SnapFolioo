import React from 'react';
import { Portfolio } from '../../lib/supabase';
import { PortfolioPreview } from './PortfolioPreview';
import { useDarkMode } from '../../hooks/useDarkMode';

interface iPhoneTemplatePreviewProps {
  portfolio: Portfolio;
  className?: string;
  scale?: number;
}

/**
 * Composant de preview iPhone pour les templates
 * Affiche un portfolio dans un mockup iPhone réaliste et compact
 */
export function iPhoneTemplatePreview({
  portfolio,
  className = '',
  scale = 1
}: iPhoneTemplatePreviewProps): JSX.Element {
  // eslint-disable-next-line react-hooks/rules-of-hooks
  const { isDark } = useDarkMode();
  const width = 390 * scale; // Taille iPhone standard (375-390px de largeur)
  const height = 844 * scale; // Ratio 19.5:9 similaire aux iPhones modernes

  return (
    <div 
      className={`relative mx-auto ${className}`}
      style={{ width: `${width}px`, height: `${height}px` }}
    >
      {/* Châssis externe du téléphone - Cohérent avec EditorStudio */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-800 via-slate-900 to-slate-950 dark:from-slate-900 dark:via-slate-950 dark:to-black rounded-[2.5rem] shadow-[0_20px_60px_rgba(0,0,0,0.6)] p-2.5">
        {/* Reflet métallique amélioré */}
        <div className="absolute inset-0 rounded-[2.5rem] bg-gradient-to-br from-white/15 via-white/5 to-transparent pointer-events-none"></div>
        <div className="absolute top-0 left-0 right-0 h-1/3 rounded-t-[2.5rem] bg-gradient-to-b from-white/20 to-transparent pointer-events-none"></div>

        {/* Encoche (notch) en haut - Design iPhone 14 Pro */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-28 h-5 bg-slate-900 dark:bg-black rounded-b-2xl z-20 flex items-center justify-center gap-1.5 shadow-[0_2px_4px_rgba(0,0,0,0.3)]">
          <div className="w-10 h-1 bg-slate-800 dark:bg-slate-900 rounded-full"></div>
          <div className="w-1.5 h-1.5 bg-slate-800 dark:bg-slate-900 rounded-full"></div>
        </div>

        {/* Boutons latéraux réalistes */}
        <div className="absolute -left-[1px] top-20 w-[1px] h-8 bg-slate-700 dark:bg-slate-800 rounded-l shadow-inner"></div>
        <div className="absolute -left-[1px] top-32 w-[1px] h-12 bg-slate-700 dark:bg-slate-800 rounded-l shadow-inner"></div>
        <div className="absolute -right-[1px] top-28 w-[1px] h-14 bg-slate-700 dark:bg-slate-800 rounded-r shadow-inner"></div>

        {/* Écran interne avec ombre intérieure + Container Query */}
        <div className="relative w-full h-full bg-white dark:bg-slate-800 rounded-[2rem] overflow-hidden shadow-[inset_0_2px_8px_rgba(0,0,0,0.2)] ring-1 ring-slate-300/50 dark:ring-slate-700/50 @container">
          {/* Preview du Portfolio - Scrollable */}
          <div className="overflow-y-auto overflow-x-hidden bg-white dark:bg-slate-900 h-full" style={{
            scrollbarWidth: 'none',
            msOverflowStyle: 'none',
            WebkitOverflowScrolling: 'touch',
          }}>
            <style>{`
              div::-webkit-scrollbar {
                display: none;
              }
            `}</style>
            <div className="w-full relative">
              <PortfolioPreview
                portfolio={portfolio}
                forceDarkMode={isDark}
                isMobilePreview={true}
                containerWidth={width}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Version simplifiée pour les thumbnails (image statique)
 */
interface iPhoneThumbnailProps {
  imageUrl: string;
  alt: string;
  className?: string;
  scale?: number;
}

export function iPhoneThumbnail({
  imageUrl,
  alt,
  className = '',
  scale = 1
}: iPhoneThumbnailProps) {
  const width = 390 * scale; // Taille iPhone standard
  const height = 844 * scale; // Ratio 19.5:9

  return (
    <div
      className={`relative mx-auto flex-shrink-0 ${className}`}
      style={{
        width: `${width}px`,
        height: `${height}px`
      }}
      data-testid="iphone-thumbnail"
    >
      {/* Châssis externe du téléphone - Cohérent avec EditorStudio */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-800 via-slate-900 to-slate-950 dark:from-slate-900 dark:via-slate-950 dark:to-black rounded-[2.5rem] shadow-[0_20px_60px_rgba(0,0,0,0.6)] p-2.5">
        {/* Reflet métallique amélioré */}
        <div className="absolute inset-0 rounded-[2.5rem] bg-gradient-to-br from-white/15 via-white/5 to-transparent pointer-events-none"></div>
        <div className="absolute top-0 left-0 right-0 h-1/3 rounded-t-[2.5rem] bg-gradient-to-b from-white/20 to-transparent pointer-events-none"></div>

        {/* Encoche (notch) en haut - Design iPhone 14 Pro */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-28 h-5 bg-slate-900 dark:bg-black rounded-b-2xl z-20 flex items-center justify-center gap-1.5 shadow-[0_2px_4px_rgba(0,0,0,0.3)]">
          <div className="w-10 h-1 bg-slate-800 dark:bg-slate-900 rounded-full"></div>
          <div className="w-1.5 h-1.5 bg-slate-800 dark:bg-slate-900 rounded-full"></div>
        </div>

        {/* Boutons latéraux réalistes */}
        <div className="absolute -left-[1px] top-20 w-[1px] h-8 bg-slate-700 dark:bg-slate-800 rounded-l shadow-inner"></div>
        <div className="absolute -left-[1px] top-32 w-[1px] h-12 bg-slate-700 dark:bg-slate-800 rounded-l shadow-inner"></div>
        <div className="absolute -right-[1px] top-28 w-[1px] h-14 bg-slate-700 dark:bg-slate-800 rounded-r shadow-inner"></div>

        {/* Écran interne avec image et ombre intérieure */}
        <div className="relative w-full h-full bg-white dark:bg-slate-800 rounded-[2rem] overflow-hidden shadow-[inset_0_2px_8px_rgba(0,0,0,0.2)] ring-1 ring-slate-300/50 dark:ring-slate-700/50">
          {imageUrl ? (
            <img
              src={imageUrl}
              alt={alt}
              className="w-full h-full object-cover"
              loading="lazy"
              onError={(e) => {
                (e.target as HTMLImageElement).style.display = 'none';
              }}
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-700 dark:to-slate-800">
              <span className="text-slate-400 dark:text-slate-500 text-xs">Image non disponible</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

