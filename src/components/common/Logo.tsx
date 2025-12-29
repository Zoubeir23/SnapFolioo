import { memo } from 'react';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg';
  showText?: boolean;
  className?: string;
}

function LogoComponent({ size = 'md', showText = true, className = '' }: LogoProps) {
  const sizeClasses = {
    sm: 'w-8 h-8',
    md: 'w-12 h-12',
    lg: 'w-16 h-16',
  };

  const textSizeClasses = {
    sm: 'text-lg font-semibold',
    md: 'text-xl font-bold',
    lg: 'text-3xl font-bold',
  };

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {/* Logo moderne avec design premium */}
      <div className={`${sizeClasses[size]} rounded-xl flex items-center justify-center bg-gradient-to-br from-brand-500 via-brand-600 to-brand-700 shadow-lg shadow-brand-500/30 dark:shadow-brand-500/50 relative overflow-hidden group transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-brand-500/40`}>
        {/* Effet de brillance animé */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out"></div>
        
        {/* Logo SVG moderne - Design unique et mémorable */}
        <svg
          viewBox="0 0 100 100"
          className="w-full h-full relative z-10 p-2"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="logoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" style={{ stopColor: '#FFFFFF', stopOpacity: 1 }} />
              <stop offset="100%" style={{ stopColor: '#E0E7FF', stopOpacity: 1 }} />
            </linearGradient>
          </defs>
          
          {/* Forme principale - Portfolio moderne */}
          <path 
            d="M20 25 L80 25 L80 45 L60 45 L60 75 L40 75 L40 45 L20 45 Z" 
            fill="url(#logoGrad)" 
            opacity="0.95"
            className="transition-all duration-300 group-hover:opacity-100"
          />
          
          {/* Accent dynamique */}
          <circle cx="50" cy="50" r="12" fill="none" stroke="url(#logoGrad)" strokeWidth="3" opacity="0.8" />
          <circle cx="50" cy="50" r="6" fill="url(#logoGrad)" opacity="0.9" />
        </svg>
      </div>
      
      {showText && (
        <span className={`${textSizeClasses[size]} bg-gradient-to-r from-brand-600 via-brand-500 to-accent-500 bg-clip-text text-transparent transition-all duration-300 hover:from-brand-500 hover:via-accent-500 hover:to-brand-600 dark:from-brand-400 dark:via-accent-400 dark:to-brand-500 tracking-tight`}>
          SnapFolio
        </span>
      )}
    </div>
  );
}

// Mémorisation pour éviter les re-renders inutiles
export const Logo = memo(LogoComponent);
