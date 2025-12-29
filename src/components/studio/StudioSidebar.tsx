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
    <nav className="w-16 flex flex-col items-center py-6 border-r border-white/10 bg-neutral-900 z-20">
      {/* Logo avec gradient */}
      <div className="mb-8 p-2 bg-gradient-to-br from-brand-500 to-accent-500 rounded-xl shadow-medium shadow-brand-500/30">
        <Logo size="sm" className="text-white" />
      </div>

      {/* Navigation principale */}
      <div className="flex-1 flex flex-col gap-4 w-full px-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeSection === item.id;

          return (
            <button
              key={item.id}
              onClick={() => onSectionChange(item.id)}
              className={`
                group relative flex justify-center items-center w-full aspect-square rounded-xl transition-all
                ${isActive
                  ? 'bg-white/10 text-white shadow-inner ring-1 ring-white/20'
                  : 'text-neutral-400 hover:bg-white/5 hover:text-white'
                }
              `}
              aria-label={item.label}
            >
              <Icon size={18} />

              {/* Tooltip au survol */}
              <span className="absolute left-14 bg-neutral-800 text-xs px-2 py-1 rounded-xl opacity-0 group-hover:opacity-100 transition whitespace-nowrap border border-white/10 pointer-events-none z-50 shadow-medium">
                {item.label}
              </span>
            </button>
          );
        })}
      </div>

      {/* Bouton Settings en bas */}
      <button
        onClick={() => onSectionChange('style')}
        className="flex justify-center items-center w-10 h-10 rounded-full hover:bg-white/5 text-neutral-400 transition"
        aria-label="Paramètres"
      >
        <Settings size={18} />
      </button>
    </nav>
  );
}
