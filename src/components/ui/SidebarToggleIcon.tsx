import { memo } from 'react';

interface SidebarToggleIconProps {
  className?: string;
  size?: number;
  isCollapsed?: boolean;
}

function SidebarToggleIconComponent({
  className = '',
  size = 24,
  isCollapsed = false
}: SidebarToggleIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`transition-all duration-300 ${className}`}
    >
      {/* Icône simple de layout/panneau (comme AfyaSearch) */}
      <rect
        x="3"
        y="3"
        width="18"
        height="18"
        rx="2"
        stroke="currentColor"
        strokeWidth="2"
        fill="none"
      />
      {isCollapsed ? (
        // Mode collapsed: 3 lignes horizontales (menu hamburger simplifié)
        <>
          <line x1="8" y1="9" x2="16" y2="9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <line x1="8" y1="12" x2="16" y2="12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <line x1="8" y1="15" x2="16" y2="15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </>
      ) : (
        // Mode expanded: ligne verticale à gauche (sidebar visible)
        <line x1="9" y1="5" x2="9" y2="19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      )}
    </svg>
  );
}

export const SidebarToggleIcon = memo(SidebarToggleIconComponent);

