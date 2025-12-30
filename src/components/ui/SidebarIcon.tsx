import { memo } from 'react';

interface SidebarIconProps {
  className?: string;
  size?: number;
  strokeWidth?: number;
}

function SidebarIconComponent({ className = '', size = 20, strokeWidth = 1.5 }: SidebarIconProps) {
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
      {/* Rectangle divisé verticalement - style outline */}
      {/* Rectangle extérieur avec coins arrondis */}
      <rect x="3" y="5" width="18" height="14" rx="1" stroke="currentColor" fill="none" />
      {/* Ligne verticale de division */}
      <line x1="9" y1="5" x2="9" y2="19" stroke="currentColor" strokeWidth={strokeWidth} />
    </svg>
  );
}

export const SidebarIcon = memo(SidebarIconComponent);

