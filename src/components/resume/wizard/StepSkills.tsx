
import React from 'react';
import { Resume, ResumeSkill } from '../../../lib/supabase';
import { Plus, X, Sparkles } from 'lucide-react';

export interface WizardStepProps {
  data: Resume;
  onUpdate: (updates: Partial<Resume>) => void;
  onNext: () => void;
  onPrev: () => void;
}

export function StepSkills({ data, onUpdate, onNext, onPrev }: WizardStepProps) {
  const skills = data.skills || [];

  const addSkill = () => {
    const newSkill: ResumeSkill = {
      id: crypto.randomUUID(),
      name: '',
      level: 'intermediate'
    };
    onUpdate({ skills: [...skills, newSkill] });
  };

  const updateSkill = (id: string, updates: Partial<ResumeSkill>) => {
    const updatedSkills = skills.map(skill =>
      skill.id === id ? { ...skill, ...updates } : skill
    );
    onUpdate({ skills: updatedSkills });
  };

  const removeSkill = (id: string) => {
    onUpdate({ skills: skills.filter(skill => skill.id !== id) });
  };

  const SUGGESTIONS = [
    "JavaScript", "React", "Python", "Gestion de projet", "Communication",
    "Design Thinking", "Marketing Digital", "SEO", "Anglais", "Leadership"
  ];

  return (
    <div className="max-w-2xl mx-auto space-y-6 animate-fade-in p-6">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-neutral-900 dark:text-white">Vos atouts</h2>
        <p className="text-neutral-500 dark:text-neutral-400">Listez vos compétences techniques et soft skills.</p>
      </div>

      {/* Suggestions */}
      <div className="flex flex-wrap gap-2 justify-center mb-6">
        {SUGGESTIONS.map(suggestion => (
          <button
            key={suggestion}
            onClick={() => {
                if (!skills.find(s => s.name === suggestion)) {
                    onUpdate({
                        skills: [...skills, { id: crypto.randomUUID(), name: suggestion, level: 'intermediate' }]
                    });
                }
            }}
            className="px-3 py-1.5 rounded-full bg-neutral-100 dark:bg-neutral-800 text-xs font-medium text-neutral-600 dark:text-neutral-400 hover:bg-brand-50 hover:text-brand-600 dark:hover:bg-brand-900/20 transition-colors flex items-center gap-1"
          >
            <Sparkles size={12} /> {suggestion}
          </button>
        ))}
      </div>

      <div className="space-y-3">
        {skills.map((skill) => (
          <div key={skill.id} className="flex items-center gap-3 p-3 bg-white dark:bg-neutral-800 rounded-xl border border-neutral-200 dark:border-neutral-700 shadow-sm group">
            <input
              value={skill.name}
              onChange={(e) => updateSkill(skill.id, { name: e.target.value })}
              className="flex-1 bg-transparent outline-none text-neutral-900 dark:text-white font-medium placeholder-neutral-400"
              placeholder="Ex: Photoshop"
              autoFocus={!skill.name}
            />

            <div className="flex items-center gap-2">
                <select
                    value={skill.level}
                    onChange={(e) => updateSkill(skill.id, { level: e.target.value })}
                    className="text-xs bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-700 rounded-lg py-1 px-2 outline-none"
                >
                    <option value="beginner">Débutant</option>
                    <option value="intermediate">Intermédiaire</option>
                    <option value="advanced">Avancé</option>
                    <option value="expert">Expert</option>
                </select>
                <button
                    onClick={() => removeSkill(skill.id)}
                    className="p-1.5 text-neutral-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                >
                    <X size={16} />
                </button>
            </div>
          </div>
        ))}

        <button
          onClick={addSkill}
          className="w-full py-3 border-2 border-dashed border-neutral-300 dark:border-neutral-700 rounded-xl flex items-center justify-center gap-2 text-neutral-600 dark:text-neutral-400 hover:border-brand-500 hover:text-brand-600 dark:hover:text-brand-400 hover:bg-brand-50 dark:hover:bg-brand-900/10 transition-all"
        >
          <Plus size={18} /> Ajouter une compétence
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
          Terminer : Design
        </button>
      </div>
    </div>
  );
}
