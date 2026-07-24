import React from 'react';
// AccountPanel.tsx
import { User, Settings, LogOut, Crown } from 'lucide-react';

export function AccountPanel() {
  return (
    <div className="w-[288px] border-r border-[#ddd6d1] bg-[#fbf8f5] flex flex-col h-full shrink-0 transition-all">
      <div className="p-6 border-b border-[#e6e6e6]">
        <h2 className="text-xl font-bold text-[#191919]">Mon Compte</h2>
        <p className="text-sm text-[#5d6b76] mt-1">Gérez vos préférences</p>
      </div>

      <div className="p-4 flex-1 overflow-y-auto">
        {/* Profile Card */}
        <div className="bg-white rounded-xl border border-[#e6e6e6] p-4 mb-6 text-center">
          <div className="w-20 h-20 bg-[#0A66C2] rounded-full mx-auto mb-3 flex items-center justify-center text-white text-2xl font-bold shadow-lg shadow-[#0A66C2]/20">
            JD
          </div>
          <h3 className="font-bold text-[#191919]">John Doe</h3>
          <p className="text-xs text-[#5d6b76] mb-3">john.doe@example.com</p>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-50 text-amber-700 text-xs font-medium rounded-full border border-amber-200">
            <Crown className="w-3 h-3" />
            <span>Membre Pro</span>
          </div>
        </div>

        {/* Settings List */}
        <div className="space-y-1">
          <button className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-slate-200/50 text-left transition-colors">
            <User className="w-4 h-4 text-[#5d6b76]" />
            <span className="text-sm font-medium text-[#191919]">Informations personnelles</span>
          </button>
          
          <button className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-slate-200/50 text-left transition-colors">
            <Settings className="w-4 h-4 text-[#5d6b76]" />
            <span className="text-sm font-medium text-[#191919]">Préférences de l'application</span>
          </button>

          <div className="h-px bg-[#e6e6e6] my-2" />

          <button className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-red-50 text-left transition-colors group">
            <LogOut className="w-4 h-4 text-[#5d6b76] group-hover:text-red-600" />
            <span className="text-sm font-medium text-[#191919] group-hover:text-red-600">Se déconnecter</span>
          </button>
        </div>
      </div>
      
      <div className="p-4 border-t border-[#e6e6e6]">
        <p className="text-[10px] text-center text-[#94a3b8]">
          Snapfolio v2.0.0 • Build 2024
        </p>
      </div>
    </div>
  );
}
