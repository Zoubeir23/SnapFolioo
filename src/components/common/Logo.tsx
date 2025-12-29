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
      <div className={`${sizeClasses[size]} rounded-xl flex items-center justify-center bg-gradient-to-br from-brand-500 via-brand-600 to-accent-500 shadow-medium shadow-brand-500/30 dark:shadow-brand-500/50 relative overflow-hidden group transition-all duration-300 hover:scale-105 hover:shadow-large hover:shadow-brand-500/40`}>
        {/* Effet de brillance animé */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out"></div>
        
        {/* Logo SVG moderne - Design portfolio professionnel */}
        <svg
          viewBox="0 0 100 100"
          className="w-full h-full relative z-10 p-2.5"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="logoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" style={{ stopColor: '#FFFFFF', stopOpacity: 1 }} />
              <stop offset="100%" style={{ stopColor: '#CFFAFE', stopOpacity: 1 }} />
            </linearGradient>
          </defs>
          
          {/* Dossier/Portfolio - Design moderne et reconnaissable */}
          {/* Fond du dossier */}
          <rect 
            x="25" 
            y="30" 
            width="50" 
            height="55" 
            rx="4" 
            fill="url(#logoGrad)" 
            opacity="0.95"
            className="transition-all duration-300 group-hover:opacity-100"
          />
          
          {/* Onglet du dossier */}
          <path 
            d="M 30 30 Q 35 25 40 30 L 50 30 Q 55 25 60 30 L 60 30 L 60 35 L 30 35 Z" 
            fill="url(#logoGrad)" 
            opacity="0.9"
          />
          
          {/* Lignes de contenu (pages) */}
          <line x1="35" y1="45" x2="65" y2="45" stroke="url(#logoGrad)" strokeWidth="2.5" opacity="0.7" />
          <line x1="35" y1="55" x2="60" y2="55" stroke="url(#logoGrad)" strokeWidth="2.5" opacity="0.7" />
          <line x1="35" y1="65" x2="65" y2="65" stroke="url(#logoGrad)" strokeWidth="2.5" opacity="0.7" />
          
          {/* Point d'accent moderne */}
          <circle cx="70" cy="40" r="4" fill="url(#logoGrad)" opacity="0.9" />
        </svg>
      </div>
      
      {showText && (
        <span className={`${textSizeClasses[size]} bg-gradient-to-r from-brand-600 via-brand-500 to-accent-500 bg-clip-text text-transparent transition-all duration-300 hover:from-brand-500 hover:via-accent-500 hover:to-brand-600 dark:from-brand-400 dark:via-accent-400 dark:to-brand-500 tracking-tight font-bold`}>
          SnapFolio
        </span>
      )}
    </div>
  );
}

// Mémorisation pour éviter les re-renders inutiles
export const Logo = memo(LogoComponent);
