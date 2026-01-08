import React, { memo } from 'react';

interface SidebarIconProps {
  className?: string;
  size?: number;
  strokeWidth?: number;
  isOpen?: boolean;
}

function SidebarIconComponent({
  className = '',
  size = 24,
  strokeWidth = 2,
  isOpen = false
}: SidebarIconProps) {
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
      className={`transition-all duration-300 ease-out ${isOpen ? 'rotate-90' : 'rotate-0'} ${className}`}
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Menu hamburger à 3 lignes - Style moderne */}
      <path
        d="M3 6h18"
        className="transition-all duration-300"
        style={{
          transformOrigin: 'center',
          transform: isOpen ? 'rotate(45deg) translateY(6px)' : 'rotate(0)',
        }}
      />
      <path
        d="M3 12h18"
        className="transition-all duration-300"
        style={{
          opacity: isOpen ? 0 : 1,
        }}
      />
      <path
        d="M3 18h18"
        className="transition-all duration-300"
        style={{
          transformOrigin: 'center',
          transform: isOpen ? 'rotate(-45deg) translateY(-6px)' : 'rotate(0)',
        }}
      />
    </svg>
  );
}

export const SidebarIcon = memo(SidebarIconComponent);

// Composant bouton Toggle Sidebar avec style circulaire
interface SidebarToggleButtonProps {
  isOpen: boolean;
  onClick: () => void;
  className?: string;
  position?: 'fixed' | 'absolute' | 'relative';
}

export function SidebarToggleButton({
  isOpen,
  onClick,
  className = '',
  position = 'fixed'
}: SidebarToggleButtonProps) {
  return (
    <button
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        onClick();
      }}
      className={`
        ${position === 'fixed' ? 'fixed top-4 left-4' : position === 'absolute' ? 'absolute' : 'relative'}
        z-[1000]
        w-12
        h-12
        flex
        items-center
        justify-center
        rounded-full
        bg-white
        dark:bg-neutral-900
        text-neutral-900
        dark:text-white
        border-2
        border-neutral-200
        dark:border-neutral-800
        shadow-lg
        hover:shadow-xl
        hover:scale-110
        active:scale-95
        transition-all
        duration-300
        hover:border-brand-500
        dark:hover:border-brand-400
        group
        cursor-pointer
        focus:outline-none
        focus:ring-2
        focus:ring-brand-500
        focus:ring-offset-2
        ${className}
      `}
      aria-label={isOpen ? "Fermer le menu" : "Ouvrir le menu"}
      type="button"
      style={{ pointerEvents: 'auto' }}
    >
      {/* Icône avec animation */}
      <div className="relative w-6 h-6 flex items-center justify-center">
        <SidebarIcon
          size={24}
          strokeWidth={2.5}
          isOpen={isOpen}
          className="text-neutral-900 dark:text-white group-hover:text-brand-500 dark:group-hover:text-brand-400 transition-colors duration-300"
        />
      </div>

      {/* Ring animation au hover */}
      <span className="absolute inset-0 rounded-full border-2 border-brand-500 opacity-0 group-hover:opacity-100 group-hover:scale-110 transition-all duration-300 pointer-events-none" />
    </button>
  );
}
