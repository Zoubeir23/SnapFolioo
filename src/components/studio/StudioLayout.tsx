import React, { ReactNode } from 'react';

interface StudioLayoutProps {
  children: ReactNode;
}

/**
 * Layout principal du Studio - Architecture "Canvas First"
 * Fournit la structure de base pour l'interface type Webflow/Framer
 */
export function StudioLayout({ children }: StudioLayoutProps) {
  return (
    <div className="h-screen flex overflow-hidden bg-slate-900 text-white selection:bg-indigo-500 selection:text-white font-sans">
      {children}
    </div>
  );
}
