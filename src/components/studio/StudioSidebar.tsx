import React from 'react';
import { Home, User, Briefcase, Image as ImageIcon, Settings } from 'lucide-react';
import { Logo } from '../common/Logo';

type Section = 'hero' | 'profile' | 'services' | 'projects' | 'experience' | 'testimonials' | 'blog' | 'style';

interface StudioSidebarProps {
  activeSection: Section;
  onSectionChange: (section: Section) => void;
}

interface NavItem {
  id: Section;
  icon: typeof Home;
  label: string;
}

const navItems: NavItem[] = [
  { id: 'hero', icon: Home, label: 'Accueil & Hero' },
  { id: 'profile', icon: User, label: 'Profil & Bio' },
  { id: 'services', icon: Briefcase, label: 'Services' },
  { id: 'projects', icon: ImageIcon, label: 'Portfolio' },
];

/**
 * Micro-Sidebar - Navigation principale par icônes
 * Design minimaliste inspiré de Figma/Webflow
 */
export function StudioSidebar({ activeSection, onSectionChange }: StudioSidebarProps) {
  return (
    <nav className="w-14 xs:w-16 flex flex-col items-center py-4 xs:py-5 sm:py-6 border-r border-white/10 bg-neutral-900 z-20">
      {/* Logo avec gradient - Responsive */}
      <div className="mb-6 xs:mb-8 p-1.5 xs:p-2 bg-gradient-to-br from-brand-500 to-accent-500 rounded-xl shadow-medium shadow-brand-500/30 flex-shrink-0">
        <Logo size="sm" showText={false} className="text-white" />
      </div>

      {/* Navigation principale - Responsive */}
      <div className="flex-1 flex flex-col gap-2 xs:gap-3 sm:gap-4 w-full px-1 xs:px-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeSection === item.id;

          return (
            <button
              key={item.id}
              onClick={() => onSectionChange(item.id)}
              className={`
                group relative flex justify-center items-center w-full aspect-square rounded-lg xs:rounded-xl transition-all
                ${isActive
                  ? 'bg-white/10 text-white shadow-inner ring-1 ring-white/20'
                  : 'text-neutral-400 hover:bg-white/5 hover:text-white'
                }
              `}
              aria-label={item.label}
            >
              <Icon size={16} className="xs:w-[18px] xs:h-[18px]" />

              {/* Tooltip au survol - Responsive */}
              <span className="absolute left-12 xs:left-14 bg-neutral-800 text-[10px] xs:text-xs px-2 py-1 rounded-xl opacity-0 group-hover:opacity-100 transition whitespace-nowrap border border-white/10 pointer-events-none z-50 shadow-medium">
                {item.label}
              </span>
            </button>
          );
        })}
      </div>

      {/* Bouton Settings en bas - Responsive */}
      <button
        onClick={() => onSectionChange('style')}
        className="flex justify-center items-center w-8 h-8 xs:w-10 xs:h-10 rounded-full hover:bg-white/5 text-neutral-400 transition flex-shrink-0"
        aria-label="Paramètres"
      >
        <Settings size={16} className="xs:w-[18px] xs:h-[18px]" />
      </button>
    </nav>
  );
}
