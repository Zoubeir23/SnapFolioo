import React from 'react';
import { AlertCircle, CheckCircle2 } from 'lucide-react';
import { Resume } from '../../lib/supabase';

interface CompletenessItem {
  label: string;
  done: boolean;
  section: string;
}

interface ResumeCompletenessBarProps {
  resume: Resume;
  onNavigateTo: (section: string) => void;
}

function calculateCompleteness(resume: Resume): { score: number; items: CompletenessItem[] } {
  const items: CompletenessItem[] = [
    {
      label: 'Photo de profil',
      done: !!resume.personal_info?.photo,
      section: 'personal',
    },
    {
      label: 'Prénom et nom',
      done: !!(resume.personal_info?.first_name?.trim() && resume.personal_info?.last_name?.trim()),
      section: 'personal',
    },
    {
      label: 'Email et téléphone',
      done: !!(resume.personal_info?.email?.trim() && resume.personal_info?.phone?.trim()),
      section: 'personal',
    },
    {
      label: 'Titre / Poste visé',
      done: !!(resume.title?.trim()),
      section: 'personal',
    },
    {
      label: 'Résumé professionnel',
      done: !!(resume.professional_summary && resume.professional_summary.trim().length > 30),
      section: 'summary',
    },
    {
      label: 'Au moins 1 expérience',
      done: (resume.experience?.length || 0) > 0,
      section: 'experience',
    },
    {
      label: 'Au moins 1 formation',
      done: (resume.education?.length || 0) > 0,
      section: 'education',
    },
    {
      label: 'Au moins 3 compétences',
      done: (resume.skills?.length || 0) >= 3,
      section: 'skills',
    },
    {
      label: 'Au moins 1 langue',
      done: (resume.languages?.length || 0) > 0,
      section: 'languages',
    },
    {
      label: 'LinkedIn ou site web',
      done: !!(resume.personal_info?.linkedin?.trim() || resume.personal_info?.website?.trim()),
      section: 'personal',
    },
  ];

  const score = Math.round((items.filter(i => i.done).length / items.length) * 100);
  return { score, items };
}

export function ResumeCompletenessBar({ resume, onNavigateTo }: ResumeCompletenessBarProps) {
  const { score, items } = calculateCompleteness(resume);
  const missing = items.filter(i => !i.done);

  const barColor =
    score >= 80 ? 'bg-green-500' :
    score >= 50 ? 'bg-amber-500' :
    'bg-red-500';

  const textColor =
    score >= 80 ? 'text-green-600 dark:text-green-400' :
    score >= 50 ? 'text-amber-600 dark:text-amber-400' :
    'text-red-500 dark:text-red-400';

  return (
    <div className="bg-neutral-50 dark:bg-neutral-800/50 rounded-xl p-4 border border-neutral-100 dark:border-neutral-700/50 mb-4">
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs font-bold text-neutral-600 dark:text-neutral-300 uppercase tracking-wide">
          Complétude du CV
        </span>
        <span className={`text-sm font-bold ${textColor}`}>{score}%</span>
      </div>

      {/* Progress bar */}
      <div className="h-2 bg-neutral-200 dark:bg-neutral-700 rounded-full overflow-hidden mb-3">
        <div
          className={`h-full rounded-full transition-all duration-700 ease-out ${barColor}`}
          style={{ width: `${score}%` }}
        />
      </div>

      {score === 100 ? (
        <div className="flex items-center gap-2 text-xs text-green-600 dark:text-green-400 font-medium">
          <CheckCircle2 size={14} />
          <span>CV complet — Prêt pour l'export !</span>
        </div>
      ) : (
        <div className="space-y-1">
          {missing.slice(0, 3).map((item) => (
            <button
              key={item.label}
              onClick={() => onNavigateTo(item.section)}
              className="w-full flex items-center gap-2 text-xs text-neutral-500 dark:text-neutral-400 hover:text-brand-600 dark:hover:text-brand-400 transition-colors text-left py-0.5"
            >
              <AlertCircle size={11} className="text-amber-500 flex-shrink-0" />
              <span>{item.label}</span>
            </button>
          ))}
          {missing.length > 3 && (
            <p className="text-[10px] text-neutral-400 pl-4">+ {missing.length - 3} autre{missing.length - 3 > 1 ? 's' : ''}</p>
          )}
        </div>
      )}
    </div>
  );
}
