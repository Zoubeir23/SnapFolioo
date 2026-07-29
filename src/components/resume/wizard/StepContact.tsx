
import React from 'react';
import { Resume } from '../../../lib/supabase';

export interface WizardStepProps {
  data: Resume;
  onUpdate: (updates: Partial<Resume>) => void;
  onNext: () => void;
  onPrev: () => void;
}

export function StepContact({ data, onUpdate, onNext, onPrev }: WizardStepProps) {
  const { personal_info } = data;

  const handleChange = (field: string, value: string) => {
    onUpdate({
      personal_info: { ...personal_info, [field]: value }
    });
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6 animate-fade-in p-6">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-neutral-900 dark:text-white">Commençons par les présentations</h2>
        <p className="text-neutral-500 dark:text-neutral-400">Ces informations apparaîtront en tête de votre CV.</p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <label className="text-sm font-medium text-neutral-700 dark:text-neutral-300">Prénom</label>
          <input
            value={personal_info.first_name}
            onChange={(e) => handleChange('first_name', e.target.value)}
            className="w-full p-3 rounded-xl border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white focus:ring-2 focus:ring-brand-500 outline-none"
            placeholder="Jean"
          />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium text-neutral-700 dark:text-neutral-300">Nom</label>
          <input
            value={personal_info.last_name}
            onChange={(e) => handleChange('last_name', e.target.value)}
            className="w-full p-3 rounded-xl border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white focus:ring-2 focus:ring-brand-500 outline-none"
            placeholder="Dupont"
          />
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium text-neutral-700 dark:text-neutral-300">Titre du poste visé</label>
        <input
          value={data.title}
          onChange={(e) => onUpdate({ title: e.target.value })}
          className="w-full p-3 rounded-xl border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white focus:ring-2 focus:ring-brand-500 outline-none"
          placeholder="Ex: Développeur Full Stack"
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <label className="text-sm font-medium text-neutral-700 dark:text-neutral-300">Email</label>
          <input
            type="email"
            value={personal_info.email}
            onChange={(e) => handleChange('email', e.target.value)}
            className="w-full p-3 rounded-xl border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white focus:ring-2 focus:ring-brand-500 outline-none"
            placeholder="jean.dupont@email.com"
          />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium text-neutral-700 dark:text-neutral-300">Téléphone</label>
          <input
            type="tel"
            value={personal_info.phone}
            onChange={(e) => handleChange('phone', e.target.value)}
            className="w-full p-3 rounded-xl border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white focus:ring-2 focus:ring-brand-500 outline-none"
            placeholder="06 12 34 56 78"
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <label className="text-sm font-medium text-neutral-700 dark:text-neutral-300">Ville</label>
          <input
            value={personal_info.city || ''}
            onChange={(e) => handleChange('city', e.target.value)}
            className="w-full p-3 rounded-xl border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white focus:ring-2 focus:ring-brand-500 outline-none"
            placeholder="Paris"
          />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium text-neutral-700 dark:text-neutral-300">Pays</label>
          <input
            value={personal_info.country || ''}
            onChange={(e) => handleChange('country', e.target.value)}
            className="w-full p-3 rounded-xl border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white focus:ring-2 focus:ring-brand-500 outline-none"
            placeholder="France"
          />
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium text-neutral-700 dark:text-neutral-300">Résumé professionnel</label>
        <textarea
          value={data.professional_summary || ''}
          onChange={(e) => onUpdate({ professional_summary: e.target.value })}
          className="w-full p-3 rounded-xl border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white focus:ring-2 focus:ring-brand-500 outline-none h-32 resize-none"
          placeholder="Une courte description de votre profil et vos objectifs..."
        />
      </div>

      <div className="flex justify-end pt-6">
        <button
          onClick={onNext}
          className="px-6 py-3 bg-brand-600 text-white rounded-xl font-medium hover:bg-brand-700 transition-colors shadow-lg hover:shadow-xl"
        >
          Suivant : Expérience
        </button>
      </div>
    </div>
  );
}
