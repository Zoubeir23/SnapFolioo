import React, { useState } from 'react';
import { SEO } from '../common/SEO';
import { Plus, List, Grid, ArrowLeft, MoreVertical, Trash2, Edit, Copy, Eye, FileDown } from 'lucide-react';
import { Resume } from '../../lib/supabase';

interface ResumeDashboardProps {
  resumes: Resume[];
  loading: boolean;
  onCreate: () => void;
  onEdit: (resume: Resume) => void;
  onDuplicate?: (id: string) => void;
  onDelete: (id: string) => void;
  onBack?: () => void;
  searchQuery?: string;
  onExport?: (resume: Resume) => void;
}

const TEMPLATE_LABELS: Record<string, string> = {
  classic: 'Classique',
  modern: 'Moderne',
  creative: 'Créatif',
  minimal: 'Minimaliste',
  executive: 'Executive',
  elegant: 'Élégant',
  professional: 'Professionnel',
};

const STATUS_STYLES = {
  draft:     'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400',
  published: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
  archived:  'bg-neutral-100 text-neutral-500 dark:bg-neutral-800 dark:text-neutral-400',
};

const STATUS_LABELS = {
  draft:     'Brouillon',
  published: 'Publié',
  archived:  'Archivé',
};

export function ResumeDashboard({
  resumes,
  loading,
  onCreate,
  onEdit,
  onDuplicate,
  onDelete,
  onBack,
  searchQuery = '',
  onExport,
}: ResumeDashboardProps) {
  const [menuOpen, setMenuOpen] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  // Filter resumes based on search
  const filteredResumes = resumes.filter(r => 
    !searchQuery || r.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="flex flex-col items-center w-full min-h-screen bg-[#F3F2EF] dark:bg-neutral-900 px-4 sm:px-8 py-8 transition-colors">
      <SEO
        title="Mes CVs — SnapFolioo"
        description="Gérez, créez et partagez vos CVs professionnels avec SnapFolioo. Templates modernes et export PDF."
        url="https://snapfolioo.com/resumes"
      />
      
      {/* HEADER SECTION from Figma */}
      <div className="w-full max-w-[1150px] mb-8">
        {/* Back Button */}
        {onBack && (
          <button
            onClick={onBack}
            className="group flex items-center gap-2 mb-6 text-neutral-600 dark:text-neutral-300 hover:text-brand-600 dark:hover:text-brand-400 transition-colors"
            aria-label="Retour au dashboard"
            title="Retour au dashboard"
          >
            <div className="p-2 rounded-full bg-white dark:bg-neutral-800 shadow-sm group-hover:shadow-md transition-all border border-neutral-200 dark:border-neutral-700">
               <ArrowLeft className="w-5 h-5 transition-transform group-hover:-translate-x-1" />
            </div>
            <span className="font-medium">Retour</span>
          </button>
        )}
        
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-6 gap-4">
          <h1 className="text-2xl font-bold text-neutral-900 dark:text-white tracking-tight" style={{ fontFamily: '"Plus Jakarta Sans", system-ui, sans-serif' }}>
            Mes CVs
          </h1>
          
          {/* Toggle View Buttons (Grid/List) */}
          <div className="flex bg-white dark:bg-neutral-800 rounded-lg border border-neutral-200 dark:border-neutral-700 p-1 overflow-hidden shadow-sm">
            <button 
              onClick={() => setViewMode('grid')}
              className={`p-2 rounded-md transition-all ${
                viewMode === 'grid' 
                  ? 'bg-brand-600 text-white shadow-sm' 
                  : 'text-neutral-500 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-700'
              }`}
              title="Vue grille"
            >
              <Grid size={20} />
            </button>
            <button 
              onClick={() => setViewMode('list')}
              className={`p-2 rounded-md transition-all ${
                viewMode === 'list' 
                  ? 'bg-brand-600 text-white shadow-sm' 
                  : 'text-neutral-500 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-700'
              }`}
              title="Vue liste"
            >
              <List size={20} />
            </button>
          </div>
        </div>

        {/* GRID SECTION */}
        <div className={`${
          viewMode === 'grid' 
            ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6' 
            : 'flex flex-col gap-4'
        } pb-20`}>
          
          {/* CREATE CARD - Exact Figma Design */}
          <div 
            onClick={onCreate}
            className="group cursor-pointer relative w-full h-[380px] bg-white dark:bg-neutral-800 rounded-xl p-5 flex flex-col items-center justify-center transition-all hover:-translate-y-1 hover:shadow-xl border border-transparent hover:border-brand-500/50"
          >
            {/* Dashed Border */}
            <div className="absolute inset-0 m-4 border-2 border-dashed border-neutral-300 dark:border-neutral-600 rounded-lg flex flex-col items-center justify-center gap-4 transition-colors group-hover:border-brand-400 group-hover:bg-brand-50/50 dark:group-hover:bg-brand-900/10">
              <div className="w-14 h-14 rounded-full bg-neutral-100 dark:bg-neutral-700 flex items-center justify-center text-neutral-400 group-hover:bg-brand-100 group-hover:text-brand-600 transition-colors">
                <Plus size={32} />
              </div>
              <p className="text-lg font-medium text-neutral-500 dark:text-neutral-400 group-hover:text-brand-600 dark:group-hover:text-brand-400">
                Créer un nouveau CV
              </p>
            </div>
          </div>

          {/* RESUME CARDS */}
          {loading ? (
             // Skeletons
             [1, 2, 3].map((i) => (
               <div key={i} className="w-full h-[380px] bg-neutral-200 dark:bg-neutral-800 rounded-xl animate-pulse" />
             ))
          ) : (
            filteredResumes.map((resume) => {
              const primaryColor = resume.style_config?.primary_color || '#2563eb';
              const font = resume.style_config?.font_body || 'Inter';
              
              return (
              <div 
                key={resume.id}
                onClick={() => onEdit(resume)}
                className="group relative w-full h-[380px] bg-white dark:bg-neutral-800 rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all cursor-pointer border border-neutral-200 dark:border-neutral-700 hover:border-brand-500/50 flex flex-col"
              >
                {/* Preview Image / Placeholder */}
                <div className="flex-1 bg-neutral-100 dark:bg-neutral-900/50 p-6 flex items-center justify-center overflow-hidden relative">
                    
                    {/* Simplified Live Preview representation */}
                    <div 
                        className="w-full h-full bg-white shadow-xl text-[5px] overflow-hidden text-neutral-400 transition-transform group-hover:scale-[1.02] origin-top p-4 flex flex-col gap-2"
                        style={{ fontFamily: font }}
                    >
                        {/* Header Mini */}
                        <div className="flex items-start gap-2 border-b pb-2 mb-1" style={{ borderColor: primaryColor }}>
                           {resume.personal_info.photo && (
                              <img src={resume.personal_info.photo} className="w-6 h-6 rounded-full object-cover" />
                           )}
                           <div className="flex-1">
                              <div className="font-bold text-[7px] uppercase" style={{ color: primaryColor }}>
                                {resume.personal_info.first_name || 'Prénom'} {resume.personal_info.last_name || 'Nom'}
                              </div>
                              <div className="text-[5px] text-neutral-500">
                                {resume.title || 'Titre du poste'}
                              </div>
                           </div>
                        </div>

                        {/* Body Mini */}
                        <div className="flex gap-2 h-full">
                           <div className="flex-1 space-y-2">
                              <div className="space-y-1">
                                <div className="font-bold text-[5px] uppercase" style={{ color: primaryColor }}>Profil</div>
                                <div className="h-1 bg-neutral-100 w-full rounded"></div>
                                <div className="h-1 bg-neutral-100 w-3/4 rounded"></div>
                              </div>
                              <div className="space-y-1">
                                <div className="font-bold text-[5px] uppercase" style={{ color: primaryColor }}>Expérience</div>
                                <div className="h-1 bg-neutral-200 w-full rounded"></div>
                                <div className="h-1 bg-neutral-100 w-full rounded"></div>
                                <div className="h-1 bg-neutral-100 w-2/3 rounded"></div>
                              </div>
                           </div>
                           <div className="w-1/3 space-y-2">
                               <div className="space-y-1">
                                <div className="font-bold text-[5px] uppercase" style={{ color: primaryColor }}>Skills</div>
                                <div className="h-1 bg-neutral-200 w-full rounded"></div>
                                <div className="h-1 bg-neutral-200 w-3/4 rounded"></div>
                              </div>
                           </div>
                        </div>
                    </div>
                </div>

                {/* Hover quick actions overlay */}
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2 z-20">
                  <button
                    onClick={(e) => { e.stopPropagation(); onEdit(resume); }}
                    className="flex items-center gap-1.5 px-3 py-2 bg-white text-neutral-900 rounded-lg text-xs font-semibold shadow-lg hover:bg-brand-50 hover:text-brand-700 transition-colors"
                  >
                    <Edit size={14} /> Éditer
                  </button>
                  {onDuplicate && (
                    <button
                      onClick={(e) => { e.stopPropagation(); onDuplicate(resume.id); }}
                      className="flex items-center gap-1.5 px-3 py-2 bg-white text-neutral-900 rounded-lg text-xs font-semibold shadow-lg hover:bg-neutral-100 transition-colors"
                    >
                      <Copy size={14} /> Dupliquer
                    </button>
                  )}
                  {onExport && (
                    <button
                      onClick={(e) => { e.stopPropagation(); onExport(resume); }}
                      className="flex items-center gap-1.5 px-3 py-2 bg-white text-neutral-900 rounded-lg text-xs font-semibold shadow-lg hover:bg-neutral-100 transition-colors"
                    >
                      <FileDown size={14} /> PDF
                    </button>
                  )}
                </div>

                {/* Footer Info */}
                <div className="h-[80px] px-4 flex items-center justify-between border-t border-neutral-100 dark:border-neutral-700 bg-white dark:bg-neutral-800 z-10 relative">
                  <div className="flex flex-col overflow-hidden mr-2 min-w-0">
                    <h3 className="font-bold text-neutral-900 dark:text-white text-sm truncate" title={resume.title}>
                      {resume.title || 'CV sans titre'}
                    </h3>
                    <div className="flex items-center gap-1.5 mt-1 flex-wrap">
                      {/* Status badge */}
                      <span className={`text-[10px] font-semibold px-1.5 py-0.5 rounded-full ${STATUS_STYLES[(resume.status as keyof typeof STATUS_STYLES) || 'draft']}`}>
                        {STATUS_LABELS[(resume.status as keyof typeof STATUS_LABELS) || 'draft']}
                      </span>
                      {/* Template badge */}
                      <span className="text-[10px] text-neutral-400 dark:text-neutral-500 bg-neutral-100 dark:bg-neutral-700/50 px-1.5 py-0.5 rounded-full truncate max-w-[80px]">
                        {TEMPLATE_LABELS[resume.template_id] || resume.template_id || 'Classique'}
                      </span>
                    </div>
                    <span className="text-[10px] text-neutral-400 dark:text-neutral-500 mt-0.5">
                      {new Date(resume.updated_at).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short', year: 'numeric' })}
                    </span>
                  </div>

                  {/* Context Menu Trigger */}
                  <div className="relative flex-shrink-0">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setMenuOpen(menuOpen === resume.id ? null : resume.id);
                      }}
                      className="p-2 text-neutral-400 hover:text-neutral-900 dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-neutral-700 rounded-full transition-colors"
                    >
                      <MoreVertical size={18} />
                    </button>

                    {menuOpen === resume.id && (
                      <>
                        <div
                          className="fixed inset-0 z-40"
                          onClick={(e) => { e.stopPropagation(); setMenuOpen(null); }}
                        />
                        <div className="absolute bottom-full right-0 mb-2 w-44 bg-white dark:bg-neutral-800 rounded-xl shadow-xl border border-neutral-100 dark:border-neutral-700 z-50 overflow-hidden py-1">
                          <button
                            onClick={(e) => { e.stopPropagation(); onEdit(resume); setMenuOpen(null); }}
                            className="w-full text-left px-4 py-2.5 text-sm flex items-center gap-2 text-neutral-700 dark:text-neutral-300 hover:bg-neutral-50 dark:hover:bg-neutral-700/50"
                          >
                            <Edit size={15} /> Éditer
                          </button>
                          {onDuplicate && (
                            <button
                              onClick={(e) => { e.stopPropagation(); onDuplicate(resume.id); setMenuOpen(null); }}
                              className="w-full text-left px-4 py-2.5 text-sm flex items-center gap-2 text-neutral-700 dark:text-neutral-300 hover:bg-neutral-50 dark:hover:bg-neutral-700/50"
                            >
                              <Copy size={15} /> Dupliquer
                            </button>
                          )}
                          <div className="h-px bg-neutral-100 dark:bg-neutral-700 my-1" />
                          <button
                            onClick={(e) => { e.stopPropagation(); onDelete(resume.id); setMenuOpen(null); }}
                            className="w-full text-left px-4 py-2.5 text-sm flex items-center gap-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20"
                          >
                            <Trash2 size={15} /> Supprimer
                          </button>
                        </div>
                      </>
                    )}
                  </div>
                </div>
              </div>
            )})
          )}
        </div>
      </div>
    </div>
  );
}
