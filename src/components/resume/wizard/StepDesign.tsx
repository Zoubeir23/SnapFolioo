
import React, { useState } from 'react';
import { Resume } from '../../../lib/supabase';
import { resumeTemplates } from '../../../data/resumeTemplates';
import { Layout, Palette, Check, ArrowRight } from 'lucide-react';

export interface WizardStepProps {
  data: Resume;
  onUpdate: (updates: Partial<Resume>) => void;
  onNext: () => void;
  onPrev: () => void;
}

export function StepDesign({ data, onUpdate, onNext, onPrev }: WizardStepProps) {
  const [activeTab, setActiveTab] = useState<'template' | 'color'>('template');

  const COLORS = ['#2563eb', '#dc2626', '#16a34a', '#d97706', '#7c3aed', '#0891b2', '#000000'];

  return (
    <div className="h-full flex flex-col">
        <div className="flex-1 overflow-y-auto p-6 max-w-5xl mx-auto w-full">
            <div className="text-center mb-8">
                <h2 className="text-2xl font-bold text-neutral-900 dark:text-white">Le look final</h2>
                <p className="text-neutral-500 dark:text-neutral-400">Choisissez un modèle et personnalisez-le.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* Controls */}
                <div className="lg:col-span-4 space-y-6">
                    <div className="flex p-1 bg-neutral-100 dark:bg-neutral-800 rounded-xl">
                        <button
                            onClick={() => setActiveTab('template')}
                            className={`flex-1 py-2 text-sm font-medium rounded-lg transition-all ${activeTab === 'template' ? 'bg-white dark:bg-neutral-700 shadow-sm text-neutral-900 dark:text-white' : 'text-neutral-500'}`}
                        >
                            Modèles
                        </button>
                        <button
                            onClick={() => setActiveTab('color')}
                            className={`flex-1 py-2 text-sm font-medium rounded-lg transition-all ${activeTab === 'color' ? 'bg-white dark:bg-neutral-700 shadow-sm text-neutral-900 dark:text-white' : 'text-neutral-500'}`}
                        >
                            Couleurs
                        </button>
                    </div>

                    {activeTab === 'template' && (
                        <div className="space-y-3 max-h-[500px] overflow-y-auto pr-2 custom-scrollbar">
                            {resumeTemplates.map(template => (
                                <button
                                    key={template.id}
                                    onClick={() => onUpdate({ template_id: template.id })}
                                    className={`w-full text-left p-3 rounded-xl border-2 transition-all group relative overflow-hidden ${data.template_id === template.id ? 'border-brand-500 bg-brand-50 dark:bg-brand-900/20' : 'border-neutral-200 dark:border-neutral-800 hover:border-brand-300'}`}
                                >
                                    <div className="flex items-center justify-between">
                                        <span className="font-semibold text-neutral-900 dark:text-white">{template.name}</span>
                                        {data.template_id === template.id && <Check size={16} className="text-brand-600" />}
                                    </div>
                                    <p className="text-xs text-neutral-500 mt-1">{template.description}</p>
                                </button>
                            ))}
                        </div>
                    )}

                    {activeTab === 'color' && (
                        <div className="space-y-6">
                            <div>
                                <label className="text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-3 block">Couleur Principale</label>
                                <div className="flex flex-wrap gap-3">
                                    {COLORS.map(color => (
                                        <button
                                            key={color}
                                            onClick={() => onUpdate({ style_config: { ...data.style_config, primary_color: color } })}
                                            className={`w-12 h-12 rounded-full border-2 transition-all ${data.style_config?.primary_color === color ? 'border-neutral-900 dark:border-white scale-110 shadow-lg' : 'border-transparent hover:scale-105'}`}
                                            style={{ backgroundColor: color }}
                                        />
                                    ))}
                                </div>
                            </div>

                            <div>
                                <label className="text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-3 block">Police</label>
                                <select
                                    value={data.style_config?.font_body}
                                    onChange={(e) => onUpdate({ style_config: { ...data.style_config, font_body: e.target.value, font_head: e.target.value } })}
                                    className="w-full p-3 rounded-xl border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 outline-none"
                                >
                                    <option value="Inter">Inter (Moderne)</option>
                                    <option value="Roboto">Roboto (Classique)</option>
                                    <option value="Merriweather">Merriweather (Sérieux)</option>
                                    <option value="Poppins">Poppins (Créatif)</option>
                                </select>
                            </div>
                        </div>
                    )}
                </div>

                {/* Live Preview */}
                <div className="lg:col-span-8 bg-neutral-100 dark:bg-neutral-900/50 rounded-2xl border border-neutral-200 dark:border-neutral-800 overflow-hidden flex items-center justify-center p-8 relative shadow-inner">
                    <div className="absolute top-4 right-4 bg-white/80 dark:bg-black/50 backdrop-blur px-3 py-1 rounded-full text-xs font-medium border border-neutral-200 dark:border-neutral-700">
                        Aperçu en direct
                    </div>

                    {/* Render current template scaled down */}
                    <div style={{ transform: 'scale(0.6)', transformOrigin: 'center' }} className="shadow-2xl">
                        {(() => {
                            const templateId = data.template_id || 'classic';
                            const template = resumeTemplates.find(t => t.id === templateId) || resumeTemplates[0];
                            const TemplateComponent = template.component;
                            return <TemplateComponent resume={data} scale={1} />;
                        })()}
                    </div>
                </div>
            </div>
        </div>

        <div className="p-6 border-t border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 flex justify-between items-center sticky bottom-0 z-10">
            <button
                onClick={onPrev}
                className="px-6 py-3 border border-neutral-200 dark:border-neutral-700 text-neutral-700 dark:text-neutral-300 rounded-xl font-medium hover:bg-neutral-50 dark:hover:bg-neutral-800 transition-colors"
            >
                Retour
            </button>
            <button
                onClick={onNext}
                className="group px-8 py-3 bg-gradient-to-r from-brand-600 to-brand-500 text-white rounded-xl font-bold hover:shadow-lg hover:shadow-brand-500/30 transition-all flex items-center gap-2"
            >
                Voir le résultat final <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
        </div>
    </div>
  );
}
