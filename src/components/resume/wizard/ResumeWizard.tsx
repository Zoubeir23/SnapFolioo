
import React, { useState } from 'react';
import { Resume } from '../../../lib/supabase';
import { StepContact } from './StepContact';
import { StepExperience } from './StepExperience';
import { StepEducation } from './StepEducation';
import { StepSkills } from './StepSkills';
import { StepDesign } from './StepDesign';
import { Check, ChevronRight } from 'lucide-react';

interface ResumeWizardProps {
  initialData: Resume;
  onComplete: (data: Resume) => void;
  onCancel: () => void;
}

const STEPS = [
  { id: 'contact', label: 'Contact', component: StepContact },
  { id: 'experience', label: 'Expérience', component: StepExperience },
  { id: 'education', label: 'Formation', component: StepEducation },
  { id: 'skills', label: 'Compétences', component: StepSkills },
  { id: 'design', label: 'Design', component: StepDesign },
];

export function ResumeWizard({ initialData, onComplete, onCancel }: ResumeWizardProps) {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [resumeData, setResumeData] = useState<Resume>(initialData);

  const handleUpdate = (updates: Partial<Resume>) => {
    setResumeData(prev => ({ ...prev, ...updates }));
  };

  const nextStep = () => {
    if (currentStepIndex < STEPS.length - 1) {
      setCurrentStepIndex(prev => prev + 1);
    } else {
      onComplete(resumeData);
    }
  };

  const prevStep = () => {
    if (currentStepIndex > 0) {
      setCurrentStepIndex(prev => prev - 1);
    } else {
      onCancel();
    }
  };

  const CurrentStepComponent = STEPS[currentStepIndex].component;

  return (
    <div className="flex flex-col h-screen bg-neutral-50 dark:bg-black">
      {/* Header Wizard */}
      <div className="h-16 bg-white dark:bg-neutral-900 border-b border-neutral-200 dark:border-neutral-800 flex items-center justify-between px-6 z-20">
        <div className="flex items-center gap-2">
            <button onClick={onCancel} className="text-sm text-neutral-500 hover:text-neutral-900 dark:hover:text-white font-medium">
                Quitter
            </button>
        </div>

        {/* Progress Bar */}
        <div className="flex items-center gap-2 md:gap-4">
            {STEPS.map((step, index) => (
                <div key={step.id} className="flex items-center">
                    <div className={`flex items-center gap-2 ${index === currentStepIndex ? 'text-brand-600 dark:text-brand-400 font-bold' : index < currentStepIndex ? 'text-green-600 dark:text-green-400' : 'text-neutral-400'}`}>
                        <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs border-2 ${
                            index === currentStepIndex ? 'border-brand-600 text-brand-600' :
                            index < currentStepIndex ? 'bg-green-600 border-green-600 text-white' :
                            'border-neutral-300 text-neutral-400'
                        }`}>
                            {index < currentStepIndex ? <Check size={12} /> : index + 1}
                        </div>
                        <span className="hidden md:inline text-sm">{step.label}</span>
                    </div>
                    {index < STEPS.length - 1 && (
                        <div className={`w-8 h-0.5 mx-2 ${index < currentStepIndex ? 'bg-green-600' : 'bg-neutral-200 dark:bg-neutral-800'}`} />
                    )}
                </div>
            ))}
        </div>

        <div>{/* Placeholder for symmetry */}</div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-hidden">
        <CurrentStepComponent
            data={resumeData}
            onUpdate={handleUpdate}
            onNext={nextStep}
            onPrev={prevStep}
        />
      </div>
    </div>
  );
}
