
import React from 'react';
import { Resume, ResumeExperience } from '../../../lib/supabase';
import { Plus, Trash2, Calendar, Briefcase, MapPin } from 'lucide-react';

export interface WizardStepProps {
  data: Resume;
  onUpdate: (updates: Partial<Resume>) => void;
  onNext: () => void;
  onPrev: () => void;
}

export function StepExperience({ data, onUpdate, onNext, onPrev }: WizardStepProps) {
  const experiences = data.experience || [];

  const addExperience = () => {
    const newExp: ResumeExperience = {
      id: crypto.randomUUID(),
      position: '',
      company: '',
      location: '',
      start_date: '',
      end_date: '',
      current: false,
      description: ''
    };
    onUpdate({ experience: [newExp, ...experiences] });
  };

  const updateExperience = (id: string, updates: Partial<ResumeExperience>) => {
    const updatedExp = experiences.map(exp =>
      exp.id === id ? { ...exp, ...updates } : exp
    );
    onUpdate({ experience: updatedExp });
  };

  const removeExperience = (id: string) => {
    onUpdate({ experience: experiences.filter(exp => exp.id !== id) });
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6 animate-fade-in p-6">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-neutral-900 dark:text-white">Vos expériences</h2>
        <p className="text-neutral-500 dark:text-neutral-400">Détaillez votre parcours professionnel pertinent.</p>
      </div>

      <div className="space-y-6">
        {experiences.map((exp, index) => (
          <div key={exp.id} className="p-6 bg-white dark:bg-neutral-800 rounded-xl border border-neutral-200 dark:border-neutral-700 shadow-sm space-y-4 relative group">
            <button
                onClick={() => removeExperience(exp.id)}
                className="absolute top-4 right-4 p-2 text-neutral-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
            >
                <Trash2 size={18} />
            </button>

            <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                    <label className="text-xs font-semibold text-neutral-500 uppercase tracking-wider">Poste</label>
                    <div className="relative">
                        <Briefcase className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" size={16} />
                        <input
                            value={exp.position}
                            onChange={(e) => updateExperience(exp.id, { position: e.target.value })}
                            className="w-full pl-10 p-2.5 rounded-lg border border-neutral-200 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-900 text-neutral-900 dark:text-white focus:ring-2 focus:ring-brand-500 outline-none"
                            placeholder="Intitulé du poste"
                        />
                    </div>
                </div>
                <div className="space-y-1">
                    <label className="text-xs font-semibold text-neutral-500 uppercase tracking-wider">Entreprise</label>
                    <div className="relative">
                        <input
                            value={exp.company}
                            onChange={(e) => updateExperience(exp.id, { company: e.target.value })}
                            className="w-full p-2.5 rounded-lg border border-neutral-200 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-900 text-neutral-900 dark:text-white focus:ring-2 focus:ring-brand-500 outline-none"
                            placeholder="Nom de l'entreprise"
                        />
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                    <label className="text-xs font-semibold text-neutral-500 uppercase tracking-wider">Dates</label>
                    <div className="flex gap-2 items-center">
                        <input
                            type="text"
                            value={exp.start_date}
                            onChange={(e) => updateExperience(exp.id, { start_date: e.target.value })}
                            className="w-full p-2.5 rounded-lg border border-neutral-200 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-900 text-neutral-900 dark:text-white focus:ring-2 focus:ring-brand-500 outline-none"
                            placeholder="Début (ex: 2020)"
                        />
                        <span className="text-neutral-400">-</span>
                        <input
                            type="text"
                            value={exp.end_date}
                            onChange={(e) => updateExperience(exp.id, { end_date: e.target.value })}
                            disabled={exp.current}
                            className="w-full p-2.5 rounded-lg border border-neutral-200 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-900 text-neutral-900 dark:text-white focus:ring-2 focus:ring-brand-500 outline-none disabled:opacity-50"
                            placeholder={exp.current ? "Présent" : "Fin (ex: 2022)"}
                        />
                    </div>
                    <label className="flex items-center gap-2 mt-1">
                        <input
                            type="checkbox"
                            checked={exp.current}
                            onChange={(e) => updateExperience(exp.id, { current: e.target.checked })}
                            className="rounded text-brand-600 focus:ring-brand-500"
                        />
                        <span className="text-xs text-neutral-600 dark:text-neutral-400">Poste actuel</span>
                    </label>
                </div>
                <div className="space-y-1">
                    <label className="text-xs font-semibold text-neutral-500 uppercase tracking-wider">Lieu</label>
                    <div className="relative">
                        <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" size={16} />
                        <input
                            value={exp.location}
                            onChange={(e) => updateExperience(exp.id, { location: e.target.value })}
                            className="w-full pl-10 p-2.5 rounded-lg border border-neutral-200 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-900 text-neutral-900 dark:text-white focus:ring-2 focus:ring-brand-500 outline-none"
                            placeholder="Paris, France"
                        />
                    </div>
                </div>
            </div>

            <div className="space-y-1">
                <label className="text-xs font-semibold text-neutral-500 uppercase tracking-wider">Description</label>
                <textarea
                    value={exp.description}
                    onChange={(e) => updateExperience(exp.id, { description: e.target.value })}
                    className="w-full p-3 rounded-lg border border-neutral-200 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-900 text-neutral-900 dark:text-white focus:ring-2 focus:ring-brand-500 outline-none h-24 resize-none"
                    placeholder="Décrivez vos missions, réalisations et compétences acquises..."
                />
            </div>
          </div>
        ))}

        <button
          onClick={addExperience}
          className="w-full py-4 border-2 border-dashed border-neutral-300 dark:border-neutral-700 rounded-xl flex items-center justify-center gap-2 text-neutral-600 dark:text-neutral-400 hover:border-brand-500 hover:text-brand-600 dark:hover:text-brand-400 hover:bg-brand-50 dark:hover:bg-brand-900/10 transition-all group"
        >
          <div className="w-8 h-8 rounded-full bg-neutral-100 dark:bg-neutral-800 flex items-center justify-center group-hover:bg-brand-100 dark:group-hover:bg-brand-900/30">
            <Plus size={18} />
          </div>
          <span className="font-medium">Ajouter une expérience</span>
        </button>
      </div>

      <div className="flex justify-between pt-8 border-t border-neutral-200 dark:border-neutral-800 mt-8">
        <button
          onClick={onPrev}
          className="px-6 py-3 border border-neutral-200 dark:border-neutral-700 text-neutral-700 dark:text-neutral-300 rounded-xl font-medium hover:bg-neutral-50 dark:hover:bg-neutral-800 transition-colors"
        >
          Retour
        </button>
        <button
          onClick={onNext}
          className="px-6 py-3 bg-brand-600 text-white rounded-xl font-medium hover:bg-brand-700 transition-colors shadow-lg hover:shadow-xl"
        >
          Suivant : Formation
        </button>
      </div>
    </div>
  );
}
