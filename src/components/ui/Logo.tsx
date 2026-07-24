import React, { memo } from 'react';

interface LogoProps {
  className?: string;
  size?: number;
  showText?: boolean;
  withBackground?: boolean;
}

function LogoComponent({
  className = '',
  size = 40,
  showText = false,
  withBackground = false
}: LogoProps) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="transition-transform duration-300 hover:scale-105"
      >
        <defs>
          <linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#3b82f6" stopOpacity="1" />
            <stop offset="100%" stopColor="#1d4ed8" stopOpacity="1" />
          </linearGradient>

          {/* Glow effect pour le logo */}
          <filter id="logoGlow">
            <feGaussianBlur stdDeviation="1.5" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>

        {/* Fond carré arrondi bleu avec dégradé */}
        {withBackground && (
          <rect
            x="5"
            y="5"
            width="90"
            height="90"
            rx="20"
            fill="url(#bgGrad)"
          />
        )}

        {/* Groupe centré pour l'icône de portfolio/document */}
        <g transform="translate(50, 50)">
          {/* Document principal blanc */}
          <rect
            x="-18"
            y="-20"
            width="36"
            height="40"
            rx="3"
            fill="#FFFFFF"
            opacity="1"
            className="dark:fill-white"
            filter="url(#logoGlow)"
          />

          {/* Barre de titre du document (bleu) */}
          <rect
            x="-15"
            y="-17"
            width="12"
            height="3"
            rx="1.5"
            fill="#3b82f6"
            opacity="0.8"
          />

          {/* Lignes de contenu bleues horizontales */}
          <line
            x1="-15"
            y1="-10"
            x2="15"
            y2="-10"
            stroke="#3b82f6"
            strokeWidth="2"
            opacity="0.6"
            strokeLinecap="round"
          />
          <line
            x1="-15"
            y1="-5"
            x2="10"
            y2="-5"
            stroke="#3b82f6"
            strokeWidth="2"
            opacity="0.6"
            strokeLinecap="round"
          />
          <line
            x1="-15"
            y1="0"
            x2="15"
            y2="0"
            stroke="#3b82f6"
            strokeWidth="2"
            opacity="0.6"
            strokeLinecap="round"
          />
          <line
            x1="-15"
            y1="5"
            x2="12"
            y2="5"
            stroke="#3b82f6"
            strokeWidth="2"
            opacity="0.6"
            strokeLinecap="round"
          />

          {/* Icône "+" en bas à droite du document (bouton créer) */}
          <circle
            cx="10"
            cy="13"
            r="5"
            fill="#3b82f6"
            opacity="0.9"
            className="transition-all duration-300 hover:opacity-100"
          />
          <line
            x1="10"
            y1="10"
            x2="10"
            y2="16"
            stroke="#FFFFFF"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <line
            x1="7"
            y1="13"
            x2="13"
            y2="13"
            stroke="#FFFFFF"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </g>
      </svg>

      {showText && (
        <div className="flex flex-col leading-none">
          <span className="text-lg font-bold bg-gradient-to-r from-brand-500 via-accent-500 to-brand-600 bg-clip-text text-transparent">
            SnapFolioo
          </span>
          <span className="text-[10px] text-neutral-500 dark:text-neutral-400 font-medium tracking-wider uppercase">
            Portfolio Studio
          </span>
        </div>
      )}
    </div>
  );
}

export const Logo = memo(LogoComponent);
