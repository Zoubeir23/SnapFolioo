import React, { memo } from 'react';

interface HomeLayoutIconProps {
  className?: string;
  size?: number;
  strokeWidth?: number;
}

function HomeLayoutIconComponent({ className = '', size = 20, strokeWidth = 2 }: HomeLayoutIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Icône Home en arrière-plan (semi-transparente, grise) - Positionnée légèrement en dessous */}
      <g opacity="0.35">
        <path
          d="M3 10l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"
          stroke="currentColor"
          fill="none"
        />
        <polyline points="9 22 9 12 15 12 15 22" stroke="currentColor" fill="none" />
      </g>
      
      {/* Carré arrondi extérieur (blanc, proéminent) */}
      <rect x="5" y="5" width="14" height="14" rx="2.5" stroke="currentColor" fill="none" strokeWidth={strokeWidth} />
      
      {/* Rectangle divisé verticalement (Layout) à l'intérieur du carré */}
      <rect x="7.5" y="7.5" width="9" height="9" rx="1" stroke="currentColor" fill="none" strokeWidth={strokeWidth} />
      <line x1="11" y1="7.5" x2="11" y2="16.5" stroke="currentColor" strokeWidth={strokeWidth} />
    </svg>
  );
}

export const HomeLayoutIcon = memo(HomeLayoutIconComponent);

