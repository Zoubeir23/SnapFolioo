import React, { memo } from 'react';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg';
  showText?: boolean;
  className?: string;
  noBackground?: boolean;
}

function LogoComponent({ size = 'md', showText = true, className = '', noBackground = false }: LogoProps) {

  const sizeClasses = {
    sm: 'w-8 h-8',
    md: 'w-10 h-10 sm:w-12 sm:h-12',
    lg: 'w-14 h-14 sm:w-16 sm:h-16',
  };

  const textSizeClasses = {
    sm: 'text-base sm:text-lg font-semibold',
    md: 'text-lg sm:text-xl font-bold',
    lg: 'text-2xl sm:text-3xl font-bold',
  };

  return (
    <div className={`flex items-center gap-2 sm:gap-3 ${className}`}>
      <div className={`${sizeClasses[size]} rounded-xl flex items-center justify-center ${noBackground ? 'bg-transparent shadow-none' : 'bg-gradient-to-br from-blue-500 to-blue-700 shadow-lg'} relative overflow-hidden flex-shrink-0`}>
        <svg
          viewBox="0 0 100 100"
          className="w-full h-full relative z-10 p-2"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="logoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" style={{ stopColor: '#FFFFFF', stopOpacity: 1 }} />
              <stop offset="100%" style={{ stopColor: '#FFFFFF', stopOpacity: 0.95 }} />
            </linearGradient>
          </defs>

          <g transform="translate(50, 50)">
            {/* Document principal (devant) */}
            <rect x="-18" y="-20" width="36" height="40" rx="3" fill="url(#logoGrad)" opacity="1" />

            {/* Barre de titre du document */}
            <rect x="-15" y="-17" width="12" height="3" rx="1.5" fill="#3b82f6" opacity="0.8" />

            {/* Lignes de contenu */}
            <line x1="-15" y1="-10" x2="15" y2="-10" stroke="#3b82f6" strokeWidth="2" opacity="0.6" strokeLinecap="round" />
            <line x1="-15" y1="-5" x2="10" y2="-5" stroke="#3b82f6" strokeWidth="2" opacity="0.6" strokeLinecap="round" />
            <line x1="-15" y1="0" x2="15" y2="0" stroke="#3b82f6" strokeWidth="2" opacity="0.6" strokeLinecap="round" />
            <line x1="-15" y1="5" x2="12" y2="5" stroke="#3b82f6" strokeWidth="2" opacity="0.6" strokeLinecap="round" />

            {/* Icône + en bas pour créer */}
            <circle cx="10" cy="13" r="5" fill="#3b82f6" opacity="0.9" />
            <line x1="10" y1="10" x2="10" y2="16" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
            <line x1="7" y1="13" x2="13" y2="13" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
          </g>
        </svg>
      </div>

      {showText && (
        <span className={`${textSizeClasses[size]} text-neutral-900 dark:text-white font-bold tracking-tight whitespace-nowrap`}>
          SnapFolioo
        </span>
      )}
    </div>
  );
}

export const Logo = memo(LogoComponent);
