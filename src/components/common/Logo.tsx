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
    md: 'w-10 h-10',
    lg: 'w-14 h-14',
  };

  const textSizeClasses = {
    sm: 'text-base font-bold',
    md: 'text-lg font-bold',
    lg: 'text-2xl font-bold',
  };

  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <div className={`${sizeClasses[size]} rounded-xl flex items-center justify-center ${noBackground ? 'bg-transparent shadow-none' : 'bg-brand-600 shadow-[0_4px_12px_rgba(79,70,229,0.4),inset_0_1px_0_rgba(255,255,255,0.15)]'} relative overflow-hidden flex-shrink-0`}>
        <svg
          viewBox="0 0 100 100"
          className="w-full h-full relative z-10 p-2"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="logoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" style={{ stopColor: '#FFFFFF', stopOpacity: 1 }} />
              <stop offset="100%" style={{ stopColor: '#FFFFFF', stopOpacity: 0.9 }} />
            </linearGradient>
            <linearGradient id="logoAccent" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" style={{ stopColor: '#a5b4fc', stopOpacity: 1 }} />
              <stop offset="100%" style={{ stopColor: '#818cf8', stopOpacity: 1 }} />
            </linearGradient>
          </defs>

          {/* Document shape */}
          <rect x="22" y="15" width="46" height="58" rx="5" fill="url(#logoGrad)" opacity="0.95" />

          {/* Corner fold */}
          <path d="M54 15 L68 29 L54 29 Z" fill="url(#logoAccent)" opacity="0.8" />

          {/* Content lines */}
          <rect x="30" y="36" width="30" height="2.5" rx="1.25" fill="#4338ca" opacity="0.5" />
          <rect x="30" y="42" width="22" height="2.5" rx="1.25" fill="#4338ca" opacity="0.4" />
          <rect x="30" y="48" width="28" height="2.5" rx="1.25" fill="#4338ca" opacity="0.4" />
          <rect x="30" y="54" width="18" height="2.5" rx="1.25" fill="#4338ca" opacity="0.3" />

          {/* Snap accent dot */}
          <circle cx="68" cy="70" r="8" fill="url(#logoAccent)" opacity="0.95" />
          <path d="M65 70 L67.5 72.5 L72 67" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </svg>
      </div>

      {showText && (
        <span className={`${textSizeClasses[size]} text-neutral-900 dark:text-white tracking-tight whitespace-nowrap font-display`}
          style={{ fontFamily: '"Plus Jakarta Sans", system-ui, sans-serif' }}>
          SnapFolioo
        </span>
      )}
    </div>
  );
}

export const Logo = memo(LogoComponent);
