
import React from 'react';
import { Resume, ResumeEducation } from '../../../lib/supabase';
import { Plus, Trash2, GraduationCap, MapPin } from 'lucide-react';

export interface WizardStepProps {
  data: Resume;
  onUpdate: (updates: Partial<Resume>) => void;
  onNext: () => void;
  onPrev: () => void;
}

export function StepEducation({ data, onUpdate, onNext, onPrev }: WizardStepProps) {
  const education = data.education || [];

  const addEducation = () => {
    const newEdu: ResumeEducation = {
      id: crypto.randomUUID(),
      degree: '',
      institution: '',
      location: '',
      start_date: '',
      end_date: '',
      description: ''
    };
    onUpdate({ education: [newEdu, ...education] });
  };

  const updateEducation = (id: string, updates: Partial<ResumeEducation>) => {
    const updatedEdu = education.map(edu =>
      edu.id === id ? { ...edu, ...updates } : edu
    );
    onUpdate({ education: updatedEdu });
  };

  const removeEducation = (id: string) => {
    onUpdate({ education: education.filter(edu => edu.id !== id) });
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6 animate-fade-in p-6">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-neutral-900 dark:text-white">Votre parcours académique</h2>
        <p className="text-neutral-500 dark:text-neutral-400">Diplômes, formations et certifications.</p>
      </div>

      <div className="space-y-6">
        {education.map((edu, index) => (
          <div key={edu.id} className="p-6 bg-white dark:bg-neutral-800 rounded-xl border border-neutral-200 dark:border-neutral-700 shadow-sm space-y-4 relative group">
            <button
                onClick={() => removeEducation(edu.id)}
                className="absolute top-4 right-4 p-2 text-neutral-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
            >
                <Trash2 size={18} />
            </button>

            <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                    <label className="text-xs font-semibold text-neutral-500 uppercase tracking-wider">Diplôme</label>
                    <div className="relative">
                        <GraduationCap className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" size={16} />
                        <input
                            value={edu.degree}
                            onChange={(e) => updateEducation(edu.id, { degree: e.target.value })}
                            className="w-full pl-10 p-2.5 rounded-lg border border-neutral-200 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-900 text-neutral-900 dark:text-white focus:ring-2 focus:ring-brand-500 outline-none"
                            placeholder="Master, Licence..."
                        />
                    </div>
                </div>
                <div className="space-y-1">
                    <label className="text-xs font-semibold text-neutral-500 uppercase tracking-wider">École / Université</label>
                    <div className="relative">
                        <input
                            value={edu.institution}
                            onChange={(e) => updateEducation(edu.id, { institution: e.target.value })}
                            className="w-full p-2.5 rounded-lg border border-neutral-200 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-900 text-neutral-900 dark:text-white focus:ring-2 focus:ring-brand-500 outline-none"
                            placeholder="Nom de l'établissement"
                        />
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                    <label className="text-xs font-semibold text-neutral-500 uppercase tracking-wider">Années</label>
                    <div className="flex gap-2 items-center">
                        <input
                            type="text"
                            value={edu.start_date}
                            onChange={(e) => updateEducation(edu.id, { start_date: e.target.value })}
                            className="w-full p-2.5 rounded-lg border border-neutral-200 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-900 text-neutral-900 dark:text-white focus:ring-2 focus:ring-brand-500 outline-none"
                            placeholder="Début (2018)"
                        />
                        <span className="text-neutral-400">-</span>
                        <input
                            type="text"
                            value={edu.end_date}
                            onChange={(e) => updateEducation(edu.id, { end_date: e.target.value })}
                            className="w-full p-2.5 rounded-lg border border-neutral-200 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-900 text-neutral-900 dark:text-white focus:ring-2 focus:ring-brand-500 outline-none"
                            placeholder="Fin (2020)"
                        />
                    </div>
                </div>
                <div className="space-y-1">
                    <label className="text-xs font-semibold text-neutral-500 uppercase tracking-wider">Lieu</label>
                    <div className="relative">
                        <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" size={16} />
                        <input
                            value={edu.location || ''}
                            onChange={(e) => updateEducation(edu.id, { location: e.target.value })}
                            className="w-full pl-10 p-2.5 rounded-lg border border-neutral-200 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-900 text-neutral-900 dark:text-white focus:ring-2 focus:ring-brand-500 outline-none"
                            placeholder="Ville, Pays"
                        />
                    </div>
                </div>
            </div>

            <div className="space-y-1">
                <label className="text-xs font-semibold text-neutral-500 uppercase tracking-wider">Détails (Optionnel)</label>
                <textarea
                    value={edu.description || ''}
                    onChange={(e) => updateEducation(edu.id, { description: e.target.value })}
                    className="w-full p-3 rounded-lg border border-neutral-200 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-900 text-neutral-900 dark:text-white focus:ring-2 focus:ring-brand-500 outline-none h-20 resize-none"
                    placeholder="Mention, spécialisation, projets académiques..."
                />
            </div>
          </div>
        ))}

        <button
          onClick={addEducation}
          className="w-full py-4 border-2 border-dashed border-neutral-300 dark:border-neutral-700 rounded-xl flex items-center justify-center gap-2 text-neutral-600 dark:text-neutral-400 hover:border-brand-500 hover:text-brand-600 dark:hover:text-brand-400 hover:bg-brand-50 dark:hover:bg-brand-900/10 transition-all group"
        >
          <div className="w-8 h-8 rounded-full bg-neutral-100 dark:bg-neutral-800 flex items-center justify-center group-hover:bg-brand-100 dark:group-hover:bg-brand-900/30">
            <Plus size={18} />
          </div>
          <span className="font-medium">Ajouter une formation</span>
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
          Suivant : Compétences
        </button>
      </div>
    </div>
  );
}
