import React from 'react';
import {
  User,
  LayoutTemplate,
  Palette,
  Image as ImageIcon,
  Sticker,
  AtSign,
  Type,
  Layers
} from 'lucide-react';
import { useLanguage } from '../../../contexts/LanguageContext';

export type SidebarTab = 'profile' | 'templates' | 'background' | 'images' | 'icons' | 'contacts' | 'text' | 'layers';

interface SidebarProps {
  activeTab: SidebarTab;
  onTabChange: (tab: SidebarTab) => void;
}

const MENU_ITEMS: { id: SidebarTab; labelKey: string; icon: React.ElementType }[] = [
  { id: 'profile', labelKey: 'banner.panel.profile', icon: User },
  { id: 'templates', labelKey: 'banner.panel.templates', icon: LayoutTemplate },
  { id: 'text', labelKey: 'banner.panel.text', icon: Type },
  { id: 'background', labelKey: 'banner.panel.background', icon: Palette },
  { id: 'images', labelKey: 'banner.panel.images', icon: ImageIcon },
  { id: 'icons', labelKey: 'banner.panel.icons', icon: Sticker },
  { id: 'layers', labelKey: 'banner.panel.layers', icon: Layers },
  { id: 'contacts', labelKey: 'banner.panel.contacts', icon: AtSign },
];

export function Sidebar({ activeTab, onTabChange }: SidebarProps) {
  const { t } = useLanguage();
  
  return (
    <>
      {/* Desktop Sidebar */}
      <div className="hidden md:flex w-20 h-full bg-neutral-50 dark:bg-neutral-900 border-r border-neutral-200 dark:border-neutral-800 flex-col items-center py-4 shrink-0 z-20">
        {MENU_ITEMS.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onTabChange(item.id)}
              className={`
                w-16 h-16 mb-2 rounded-xl flex flex-col items-center justify-center transition-all
                ${isActive
                  ? 'bg-gradient-to-br from-brand-500 to-brand-600 shadow-lg shadow-brand-500/30 text-white scale-105'
                  : 'text-neutral-600 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-800 hover:text-brand-600 dark:hover:text-brand-400'
                }
              `}
            >
              <item.icon className="w-5 h-5 mb-1" strokeWidth={isActive ? 2 : 1.5} />
              <span className="text-[10px] font-medium leading-none">{t(item.labelKey)}</span>
            </button>
          );
        })}
      </div>

      {/* Mobile Bottom Navigation */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white dark:bg-neutral-900 border-t border-neutral-200 dark:border-neutral-800 z-50 safe-area-inset-bottom">
        <div className="flex items-center justify-around py-2 px-1">
          {MENU_ITEMS.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onTabChange(item.id)}
                className={`
                  flex-1 flex flex-col items-center justify-center py-2 px-1 rounded-lg transition-all
                  ${isActive
                    ? 'text-brand-600 dark:text-brand-400'
                    : 'text-neutral-500 dark:text-neutral-400'
                  }
                `}
              >
                <item.icon className={`w-5 h-5 ${isActive ? 'scale-110' : ''} transition-transform`} strokeWidth={isActive ? 2 : 1.5} />
                <span className="text-[9px] font-medium mt-1 truncate">{t(item.labelKey)}</span>
              </button>
            );
          })}
        </div>
      </div>
    </>
  );
}
