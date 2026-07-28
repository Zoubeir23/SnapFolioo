import { useState, useCallback, useEffect, useRef } from 'react';
import { SEO } from '../common/SEO';
import {
  ArrowLeft,
  Save,
  Layout,
  Palette,
  Download,
  Eye,
  User,
  Briefcase,
  GraduationCap,
  Sparkles,
  Edit,
  Plus,
  Trash2,
  Languages,
  Award,
  FileText,
  Globe,
  Check,
  Cloud,
  CloudOff,
  Loader2
} from 'lucide-react';
import { Resume, ResumeExperience, ResumeSkill, ResumeEducation, ResumeCertification, ResumeProject, ResumeLanguage } from '../../lib/supabase';
import { ResumeService } from '../../services/resume.service';
import { useAuth } from '../../contexts/AuthContext';
import { useToast } from '../../contexts/ToastContext';
import { logger } from '../../lib/logger';
import { exportResumeToPDF, shareResumeLink } from '../../utils/resumeExport';
import { resumeTemplates } from '../../data/resumeTemplates';
import { ResumeTemplateSelector } from './ResumeTemplateSelector';
import { ResumeCompletenessBar } from './ResumeCompletenessBar';
import { useDebounce } from '../../hooks/useDebounce';

interface ResumeEditorEnhancedProps {
  resume: Resume;
  onBack: () => void;
  onUpdate: (resume: Resume) => void;
}

type Tab = 'content' | 'design' | 'settings';
type ContentSection = 'personal' | 'summary' | 'experience' | 'education' | 'skills' | 'languages' | 'certifications' | 'projects';

export function ResumeEditorEnhanced({ resume, onBack, onUpdate }: ResumeEditorEnhancedProps) {
  const { user } = useAuth();
  const { showToast } = useToast();
  const [activeTab, setActiveTab] = useState<Tab>('content');
  const [activeSection, setActiveSection] = useState<ContentSection>('personal');
  const [resumeData, setResumeData] = useState<Resume>(resume);
  const [saving, setSaving] = useState(false);
  const [autoSaveStatus, setAutoSaveStatus] = useState<'saved' | 'unsaved' | 'saving'>('saved');
  const [showPreview, setShowPreview] = useState(false);
  const [showTemplateSelector, setShowTemplateSelector] = useState(false);

  // Auto-save : debounce 2s après chaque modification
  const debouncedResumeData = useDebounce(resumeData, 2000);
  const isFirstRender = useRef(true);
  const lastSavedData = useRef<string>(JSON.stringify(resume));

  const handleUpdate = useCallback((updates: Partial<Resume>) => {
    setResumeData(prev => ({ ...prev, ...updates }));
    setAutoSaveStatus('unsaved');
  }, []);

  const handleSave = useCallback(async (silent = false) => {
    if (!user || saving) return;

    setSaving(true);
    setAutoSaveStatus('saving');
    try {
      const result = await ResumeService.updateResume(resumeData.id, user.id, resumeData);

      if (result.error) {
        setAutoSaveStatus('unsaved');
        if (!silent) showToast('error', result.error);
        return;
      }

      if (result.data) {
        onUpdate(result.data as unknown as Resume);
        lastSavedData.current = JSON.stringify(resumeData);
        setAutoSaveStatus('saved');
        if (!silent) showToast('success', 'CV sauvegardé !');
      }
    } catch (error) {
      logger.error('Erreur sauvegarde CV', { error });
      setAutoSaveStatus('unsaved');
      if (!silent) showToast('error', 'Erreur lors de la sauvegarde');
    } finally {
      setSaving(false);
    }
  }, [user, saving, resumeData, onUpdate, showToast]);

  // Auto-save déclenché par le debounce
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    const currentData = JSON.stringify(debouncedResumeData);
    if (currentData !== lastSavedData.current) {
      handleSave(true); // silent = pas de toast pour l'auto-save
    }
  }, [debouncedResumeData]); // eslint-disable-line react-hooks/exhaustive-deps

  // Raccourci clavier Ctrl+S / Cmd+S
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 's') {
        e.preventDefault();
        handleSave(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleSave]);

  // Avertissement si modifications non sauvegardées avant de quitter
  useEffect(() => {
    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      if (autoSaveStatus === 'unsaved') {
        e.preventDefault();
        e.returnValue = 'Vous avez des modifications non sauvegardées. Quitter quand même ?';
      }
    };
    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, [autoSaveStatus]);

  // Bouton retour avec confirmation si non sauvegardé
  const handleBack = useCallback(() => {
    if (autoSaveStatus === 'unsaved') {
      if (window.confirm('Vous avez des modifications non sauvegardées. Quitter sans sauvegarder ?')) {
        onBack();
      }
    } else {
      onBack();
    }
  }, [autoSaveStatus, onBack]);

  // Experience Management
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
    handleUpdate({ experience: [...(resumeData.experience || []), newExp] });
  };

  const updateExperience = (id: string, updates: Partial<ResumeExperience>) => {
    const updatedExp = (resumeData.experience || []).map(exp =>
      exp.id === id ? { ...exp, ...updates } : exp
    );
    handleUpdate({ experience: updatedExp });
  };

  const deleteExperience = (id: string) => {
    const filtered = (resumeData.experience || []).filter(exp => exp.id !== id);
    handleUpdate({ experience: filtered });
  };

  // Education Management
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
    handleUpdate({ education: [...(resumeData.education || []), newEdu] });
  };

  const updateEducation = (id: string, updates: Partial<ResumeEducation>) => {
    const updatedEdu = (resumeData.education || []).map(edu =>
      edu.id === id ? { ...edu, ...updates } : edu
    );
    handleUpdate({ education: updatedEdu });
  };

  const deleteEducation = (id: string) => {
    const filtered = (resumeData.education || []).filter(edu => edu.id !== id);
    handleUpdate({ education: filtered });
  };

  // Skills Management
  const addSkill = () => {
    const newSkill: ResumeSkill = {
      id: crypto.randomUUID(),
      name: '',
      level: 'intermediate'
    };
    handleUpdate({ skills: [...(resumeData.skills || []), newSkill] });
  };

  const updateSkill = (id: string, updates: Partial<ResumeSkill>) => {
    const updatedSkills = (resumeData.skills || []).map(skill =>
      skill.id === id ? { ...skill, ...updates } : skill
    );
    handleUpdate({ skills: updatedSkills });
  };

  const deleteSkill = (id: string) => {
    const filtered = (resumeData.skills || []).filter(skill => skill.id !== id);
    handleUpdate({ skills: filtered });
  };

  // Language Management
  const addLanguage = () => {
    const newLang = {
      id: crypto.randomUUID(),
      name: '',
      level: 'intermediate'
    };
    handleUpdate({ languages: [...(resumeData.languages || []), newLang] });
  };

  const updateLanguage = (id: string, updates: Partial<ResumeLanguage>) => {
    const updatedLangs = (resumeData.languages || []).map((lang: ResumeLanguage) =>
      lang.id === id ? { ...lang, ...updates } : lang
    );
    handleUpdate({ languages: updatedLangs });
  };

  const deleteLanguage = (id: string) => {
    const filtered = (resumeData.languages || []).filter((lang: ResumeLanguage) => lang.id !== id);
    handleUpdate({ languages: filtered });
  };

  // Certifications Management
  const addCertification = () => {
    const newCert: ResumeCertification = {
      id: crypto.randomUUID(),
      name: '',
      issuer: '',
      date: '',
      expiry_date: '',
      credential_id: ''
    };
    handleUpdate({ certifications: [...(resumeData.certifications || []), newCert] });
  };

  const updateCertification = (id: string, updates: Partial<ResumeCertification>) => {
    const updatedCerts = (resumeData.certifications || []).map((cert: ResumeCertification) =>
      cert.id === id ? { ...cert, ...updates } : cert
    );
    handleUpdate({ certifications: updatedCerts });
  };

  const deleteCertification = (id: string) => {
    const filtered = (resumeData.certifications || []).filter((cert: ResumeCertification) => cert.id !== id);
    handleUpdate({ certifications: filtered });
  };

  // Projects Management
  const addProject = () => {
    const newProject: ResumeProject = {
      id: crypto.randomUUID(),
      name: '',
      description: '',
      technologies: [],
      url: '',
      date: '',
    };
    handleUpdate({ projects: [...(resumeData.projects || []), newProject] });
  };

  const updateProject = (id: string, updates: Partial<ResumeProject>) => {
    const updated = (resumeData.projects || []).map((p: ResumeProject) =>
      p.id === id ? { ...p, ...updates } : p
    );
    handleUpdate({ projects: updated });
  };

  const deleteProject = (id: string) => {
    const filtered = (resumeData.projects || []).filter((p: ResumeProject) => p.id !== id);
    handleUpdate({ projects: filtered });
  };

  return (
    <div className="flex flex-col md:flex-row h-screen bg-neutral-100 dark:bg-black overflow-hidden relative">
      <SEO
        title="Créer / Éditer un CV — SnapFolioo"
        description="Éditez votre CV avec des modèles professionnels et exportez-le en PDF ou JSON."
        url="https://snapfolioo.com/resume/create"
      />
      {/* Mobile Toggle Button */}
      <button
        onClick={() => setShowPreview(!showPreview)}
        className="md:hidden fixed bottom-6 right-6 z-50 p-4 rounded-full bg-brand-600 text-white shadow-xl hover:bg-brand-700 transition-all hover:scale-105 active:scale-95"
      >
        {showPreview ? <Edit size={24} /> : <Eye size={24} />}
      </button>

      {/* Left Sidebar - Configuration */}
      <div className={`w-full md:w-[400px] flex flex-col bg-white dark:bg-neutral-900 border-r border-neutral-200 dark:border-neutral-800 shadow-xl z-10 transition-all ${showPreview ? 'hidden md:flex' : 'flex'}`}>

        {/* Header */}
        <div className="h-16 flex items-center justify-between px-4 border-b border-neutral-200 dark:border-neutral-800">
          <div className="flex items-center gap-3">
            <button
              onClick={handleBack}
              className="p-2 hover:bg-neutral-100 dark:hover:bg-neutral-800 rounded-lg transition-colors text-neutral-600 dark:text-neutral-400"
              title="Retour (modifications sauvegardées automatiquement)"
            >
              <ArrowLeft size={20} />
            </button>
            <div className="flex flex-col">
              <input
                value={resumeData.title}
                onChange={(e) => handleUpdate({ title: e.target.value })}
                className="text-base font-bold bg-transparent border-none focus:outline-none focus:ring-0 w-44 truncate text-neutral-900 dark:text-white"
                placeholder="Nom du CV"
              />
              {/* Indicateur auto-save */}
              <div className="flex items-center gap-1">
                {autoSaveStatus === 'saving' && (
                  <span className="flex items-center gap-1 text-xs text-blue-500">
                    <Loader2 size={10} className="animate-spin" /> Sauvegarde...
                  </span>
                )}
                {autoSaveStatus === 'saved' && (
                  <span className="flex items-center gap-1 text-xs text-green-500">
                    <Cloud size={10} /> Sauvegardé
                  </span>
                )}
                {autoSaveStatus === 'unsaved' && (
                  <span className="flex items-center gap-1 text-xs text-amber-500">
                    <CloudOff size={10} /> Non sauvegardé
                  </span>
                )}
              </div>
            </div>
          </div>
          <button
            onClick={() => handleSave(false)}
            disabled={saving || autoSaveStatus === 'saved'}
            title="Sauvegarder (Ctrl+S)"
            className={`px-4 py-2 rounded-lg transition-all font-medium text-sm flex items-center gap-2 ${
              saving
                ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300 cursor-not-allowed'
                : autoSaveStatus === 'saved'
                ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300 cursor-default'
                : 'bg-brand-600 hover:bg-brand-700 text-white cursor-pointer'
            }`}
          >
            {saving ? (
              <><Loader2 size={14} className="animate-spin" /> Sauvegarde...</>
            ) : autoSaveStatus === 'saved' ? (
              <><Check size={14} /> Sauvegardé</>
            ) : (
              <><Save size={14} /> Sauvegarder</>
            )}
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="flex border-b border-neutral-200 dark:border-neutral-800">
          <button
            onClick={() => setActiveTab('content')}
            className={`flex-1 py-3 px-4 text-sm font-medium border-b-2 transition-colors flex items-center justify-center gap-2 ${
              activeTab === 'content'
                ? 'border-brand-600 text-brand-600 dark:text-brand-400'
                : 'border-transparent text-neutral-500 hover:text-neutral-700 dark:hover:text-neutral-300'
            }`}
          >
            <Layout size={16} /> Contenu
          </button>
          <button
            onClick={() => setActiveTab('design')}
            className={`flex-1 py-3 px-4 text-sm font-medium border-b-2 transition-colors flex items-center justify-center gap-2 ${
              activeTab === 'design'
                ? 'border-brand-600 text-brand-600 dark:text-brand-400'
                : 'border-transparent text-neutral-500 hover:text-neutral-700 dark:hover:text-neutral-300'
            }`}
          >
            <Palette size={16} /> Design
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-6">
          {activeTab === 'content' && (
            <div className="space-y-4">
              {/* Completeness bar */}
              <ResumeCompletenessBar
                resume={resumeData}
                onNavigateTo={(section) => setActiveSection(section as ContentSection)}
              />

              {/* Sections Menu — compact list */}
              <div className="flex flex-col gap-1 mb-4">
                {([
                  { id: 'personal',       icon: <User size={15} />,          label: 'Infos personnelles',     count: null },
                  { id: 'summary',        icon: <FileText size={15} />,       label: 'Résumé professionnel',   count: resumeData.professional_summary ? '✓' : null },
                  { id: 'experience',     icon: <Briefcase size={15} />,      label: 'Expériences',            count: resumeData.experience?.length || null },
                  { id: 'education',      icon: <GraduationCap size={15} />,  label: 'Formation',              count: resumeData.education?.length || null },
                  { id: 'skills',         icon: <Sparkles size={15} />,       label: 'Compétences',            count: resumeData.skills?.length || null },
                  { id: 'languages',      icon: <Languages size={15} />,      label: 'Langues',                count: resumeData.languages?.length || null },
                  { id: 'certifications', icon: <Award size={15} />,          label: 'Certifications',         count: resumeData.certifications?.length || null },
                  { id: 'projects',       icon: <Globe size={15} />,          label: 'Projets',                count: resumeData.projects?.length || null },
                ] as const).map(({ id, icon, label, count }) => (
                  <button
                    key={id}
                    onClick={() => setActiveSection(id as ContentSection)}
                    className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-left ${
                      activeSection === id
                        ? 'bg-brand-50 dark:bg-brand-900/30 text-brand-700 dark:text-brand-400 border border-brand-200 dark:border-brand-800'
                        : 'text-neutral-600 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-800/50 border border-transparent'
                    }`}
                  >
                    <span className={activeSection === id ? 'text-brand-600 dark:text-brand-400' : 'text-neutral-400'}>{icon}</span>
                    <span className="flex-1">{label}</span>
                    {count !== null && (
                      <span className={`text-xs px-1.5 py-0.5 rounded-full font-medium ${
                        activeSection === id
                          ? 'bg-brand-100 dark:bg-brand-800/50 text-brand-600 dark:text-brand-400'
                          : 'bg-neutral-100 dark:bg-neutral-800 text-neutral-500'
                      }`}>{count}</span>
                    )}
                  </button>
                ))}
              </div>

              {/* Summary Section */}
              {activeSection === 'summary' && (
                <div className="space-y-4 animate-fade-in">
                  <div className="flex items-start gap-3 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-xl border border-blue-100 dark:border-blue-800/50 mb-2">
                    <FileText size={18} className="text-blue-500 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="text-sm font-semibold text-blue-800 dark:text-blue-300">Résumé professionnel</p>
                      <p className="text-xs text-blue-600 dark:text-blue-400 mt-0.5">
                        2–4 phrases qui résument votre profil et vos objectifs. C'est la première chose que lit le recruteur.
                      </p>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <label className="text-xs font-semibold text-neutral-500 uppercase tracking-wide">Votre résumé</label>
                      <span className="text-xs text-neutral-400">
                        {(resumeData.professional_summary || '').length} caractères
                      </span>
                    </div>
                    <textarea
                      value={resumeData.professional_summary || ''}
                      onChange={(e) => handleUpdate({ professional_summary: e.target.value })}
                      className="w-full p-3 rounded-xl border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-900 dark:text-white text-sm h-40 resize-none focus:outline-none focus:ring-2 focus:ring-brand-500/30 focus:border-brand-400 transition-all"
                      placeholder="Ex : Développeur Full Stack avec 5 ans d'expérience en React et Node.js. Passionné par la création de produits performants et accessibles. En recherche d'un poste dans une équipe innovante."
                    />
                  </div>
                  <div className="space-y-2">
                    <p className="text-xs font-semibold text-neutral-500 uppercase tracking-wide">Exemples de formulations efficaces :</p>
                    {[
                      'Chef de projet avec 8 ans d\'expérience en gestion d\'équipes internationales...',
                      'Designer UX/UI passionné par les interfaces accessibles et les expériences intuitives...',
                      'Comptable certifié spécialisé en fiscalité des PME et optimisation financière...',
                    ].map((example) => (
                      <button
                        key={example}
                        onClick={() => handleUpdate({ professional_summary: example })}
                        className="w-full text-left text-xs p-3 bg-neutral-50 dark:bg-neutral-800/50 rounded-lg border border-neutral-100 dark:border-neutral-700 text-neutral-600 dark:text-neutral-400 hover:border-brand-300 hover:text-brand-600 dark:hover:text-brand-400 transition-all"
                      >
                        {example}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Personal Info Section */}
              {activeSection === 'personal' && (
                <div className="space-y-4 animate-fade-in">
                  <h3 className="text-lg font-bold mb-4 dark:text-white">Informations Personnelles</h3>

                  {/* Photo Upload */}
                  <div className="flex items-center gap-4 mb-6 p-4 bg-neutral-50 dark:bg-neutral-800/50 rounded-xl border border-neutral-100 dark:border-neutral-800">
                    <div className="relative w-16 h-16 rounded-full overflow-hidden bg-white dark:bg-neutral-700 border-2 border-dashed border-neutral-300 dark:border-neutral-600 flex items-center justify-center group cursor-pointer shadow-sm">
                      {resumeData.personal_info.photo ? (
                        <img
                          src={resumeData.personal_info.photo}
                          alt="Profile"
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <User className="text-neutral-400" size={24} />
                      )}
                      <input
                        type="file"
                        accept="image/*"
                        className="absolute inset-0 opacity-0 cursor-pointer z-10"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) {
                            const reader = new FileReader();
                            reader.onloadend = () => {
                              handleUpdate({
                                personal_info: { ...resumeData.personal_info, photo: reader.result as string }
                              });
                            };
                            reader.readAsDataURL(file);
                          }
                        }}
                      />
                      <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity text-white text-[10px] font-bold z-20 pointer-events-none">
                        MODIFIER
                      </div>
                    </div>
                    <div className="flex-1">
                      <label className="text-xs font-bold text-neutral-700 dark:text-neutral-300 mb-1 block">Photo de profil</label>
                      <p className="text-[10px] text-neutral-500 dark:text-neutral-400 mb-2">Cliquez sur le cercle pour ajouter une photo.</p>
                      {resumeData.personal_info.photo && (
                        <button
                          onClick={() => handleUpdate({ personal_info: { ...resumeData.personal_info, photo: '' } })}
                          className="text-xs text-red-500 hover:text-red-600 font-medium bg-red-50 dark:bg-red-900/20 px-2 py-1 rounded"
                        >
                          Supprimer
                        </button>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-neutral-500">Prénom</label>
                      <input
                        value={resumeData.personal_info.first_name}
                        onChange={(e) => handleUpdate({
                          personal_info: { ...resumeData.personal_info, first_name: e.target.value }
                        })}
                        className="w-full p-2 rounded-lg border border-neutral-200 dark:border-neutral-700 bg-transparent dark:text-white"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-neutral-500">Nom</label>
                      <input
                        value={resumeData.personal_info.last_name}
                        onChange={(e) => handleUpdate({
                          personal_info: { ...resumeData.personal_info, last_name: e.target.value }
                        })}
                        className="w-full p-2 rounded-lg border border-neutral-200 dark:border-neutral-700 bg-transparent dark:text-white"
                      />
                    </div>
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-neutral-500">Email</label>
                    <input
                      type="email"
                      value={resumeData.personal_info.email}
                      onChange={(e) => handleUpdate({
                        personal_info: { ...resumeData.personal_info, email: e.target.value }
                      })}
                      className="w-full p-2 rounded-lg border border-neutral-200 dark:border-neutral-700 bg-transparent dark:text-white"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-neutral-500">Téléphone</label>
                    <input
                      type="tel"
                      value={resumeData.personal_info.phone}
                      onChange={(e) => handleUpdate({
                        personal_info: { ...resumeData.personal_info, phone: e.target.value }
                      })}
                      className="w-full p-2 rounded-lg border border-neutral-200 dark:border-neutral-700 bg-transparent dark:text-white"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-neutral-500">Ville</label>
                      <input
                        value={resumeData.personal_info.city || ''}
                        onChange={(e) => handleUpdate({
                          personal_info: { ...resumeData.personal_info, city: e.target.value }
                        })}
                        className="w-full p-2 rounded-lg border border-neutral-200 dark:border-neutral-700 bg-transparent dark:text-white"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-neutral-500">Pays</label>
                      <input
                        value={resumeData.personal_info.country || ''}
                        onChange={(e) => handleUpdate({
                          personal_info: { ...resumeData.personal_info, country: e.target.value }
                        })}
                        className="w-full p-2 rounded-lg border border-neutral-200 dark:border-neutral-700 bg-transparent dark:text-white"
                      />
                    </div>
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-neutral-500">Titre / Poste visé</label>
                    <input
                      value={resumeData.title}
                      onChange={(e) => handleUpdate({ title: e.target.value })}
                      className="w-full p-2 rounded-lg border border-neutral-200 dark:border-neutral-700 bg-transparent dark:text-white"
                      placeholder="Ex: Développeur Full Stack"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-neutral-500">LinkedIn</label>
                    <input
                      type="url"
                      value={resumeData.personal_info.linkedin || ''}
                      onChange={(e) => handleUpdate({
                        personal_info: { ...resumeData.personal_info, linkedin: e.target.value }
                      })}
                      className="w-full p-2 rounded-lg border border-neutral-200 dark:border-neutral-700 bg-transparent dark:text-white"
                      placeholder="https://linkedin.com/in/..."
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-neutral-500">Site Web / Portfolio</label>
                    <input
                      type="url"
                      value={resumeData.personal_info.website || ''}
                      onChange={(e) => handleUpdate({
                        personal_info: { ...resumeData.personal_info, website: e.target.value }
                      })}
                      className="w-full p-2 rounded-lg border border-neutral-200 dark:border-neutral-700 bg-transparent dark:text-white"
                      placeholder="https://..."
                    />
                  </div>
                  <div
                    className="flex items-center gap-3 p-3 bg-brand-50 dark:bg-brand-900/20 rounded-xl border border-brand-100 dark:border-brand-800/30 cursor-pointer hover:bg-brand-100 dark:hover:bg-brand-900/30 transition-colors"
                    onClick={() => setActiveSection('summary')}
                  >
                    <FileText size={16} className="text-brand-500 flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-semibold text-brand-700 dark:text-brand-400">Résumé professionnel</p>
                      <p className="text-xs text-brand-600/70 dark:text-brand-500/70 truncate">
                        {resumeData.professional_summary ? resumeData.professional_summary.slice(0, 60) + '...' : 'Cliquez pour rédiger votre accroche →'}
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* Experience Section */}
              {activeSection === 'experience' && (
                <div className="space-y-4 animate-fade-in">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-bold dark:text-white">Expériences Professionnelles</h3>
                    <button
                      onClick={addExperience}
                      className="flex items-center gap-2 px-3 py-2 bg-brand-600 text-white rounded-lg hover:bg-brand-700 transition-colors text-sm font-medium"
                    >
                      <Plus size={16} /> Ajouter
                    </button>
                  </div>

                  {(resumeData.experience || []).length === 0 && (
                    <div className="text-center py-8 text-neutral-500 dark:text-neutral-400 border-2 border-dashed border-neutral-200 dark:border-neutral-700 rounded-lg">
                      <Briefcase size={32} className="mx-auto mb-2 opacity-50" />
                      <p className="text-sm">Aucune expérience ajoutée</p>
                      <p className="text-xs mt-1">Cliquez sur "Ajouter" pour commencer</p>
                    </div>
                  )}

                  {(resumeData.experience || []).map((exp, index) => (
                    <div key={exp.id} className="p-4 border border-neutral-200 dark:border-neutral-700 rounded-lg space-y-3 bg-white dark:bg-neutral-800/50">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-bold text-neutral-600 dark:text-neutral-400">Expérience #{index + 1}</span>
                        <button
                          onClick={() => deleteExperience(exp.id)}
                          className="text-red-500 hover:text-red-600 p-1"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>

                      <div className="space-y-3">
                        <input
                          value={exp.position}
                          onChange={(e) => updateExperience(exp.id, { position: e.target.value })}
                          placeholder="Poste"
                          className="w-full p-2 rounded-lg border border-neutral-200 dark:border-neutral-700 bg-transparent dark:text-white text-sm"
                        />
                        <input
                          value={exp.company}
                          onChange={(e) => updateExperience(exp.id, { company: e.target.value })}
                          placeholder="Entreprise"
                          className="w-full p-2 rounded-lg border border-neutral-200 dark:border-neutral-700 bg-transparent dark:text-white text-sm"
                        />
                        <input
                          value={exp.location}
                          onChange={(e) => updateExperience(exp.id, { location: e.target.value })}
                          placeholder="Lieu"
                          className="w-full p-2 rounded-lg border border-neutral-200 dark:border-neutral-700 bg-transparent dark:text-white text-sm"
                        />

                        <div className="grid grid-cols-2 gap-2">
                          <div>
                            <label className="text-xs text-neutral-500 mb-1 block">Date de début</label>
                            <input
                              type="month"
                              value={exp.start_date}
                              onChange={(e) => updateExperience(exp.id, { start_date: e.target.value })}
                              className="w-full p-2 rounded-lg border border-neutral-200 dark:border-neutral-700 bg-transparent dark:text-white text-sm"
                            />
                          </div>
                          <div>
                            <label className="text-xs text-neutral-500 mb-1 block">Date de fin</label>
                            <input
                              type="month"
                              value={exp.end_date}
                              onChange={(e) => updateExperience(exp.id, { end_date: e.target.value })}
                              disabled={exp.current}
                              className="w-full p-2 rounded-lg border border-neutral-200 dark:border-neutral-700 bg-transparent dark:text-white text-sm disabled:opacity-50"
                            />
                          </div>
                        </div>

                        <label className="flex items-center gap-2 text-sm">
                          <input
                            type="checkbox"
                            checked={exp.current}
                            onChange={(e) => updateExperience(exp.id, { current: e.target.checked, end_date: e.target.checked ? '' : exp.end_date })}
                            className="rounded"
                          />
                          <span className="text-neutral-700 dark:text-neutral-300">Poste actuel</span>
                        </label>

                        <textarea
                          value={exp.description}
                          onChange={(e) => updateExperience(exp.id, { description: e.target.value })}
                          placeholder="Description de vos responsabilités et réalisations..."
                          className="w-full p-2 rounded-lg border border-neutral-200 dark:border-neutral-700 bg-transparent dark:text-white text-sm h-24"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Education Section */}
              {activeSection === 'education' && (
                <div className="space-y-4 animate-fade-in">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-bold dark:text-white">Formation</h3>
                    <button
                      onClick={addEducation}
                      className="flex items-center gap-2 px-3 py-2 bg-brand-600 text-white rounded-lg hover:bg-brand-700 transition-colors text-sm font-medium"
                    >
                      <Plus size={16} /> Ajouter
                    </button>
                  </div>

                  {(resumeData.education || []).length === 0 && (
                    <div className="text-center py-8 text-neutral-500 dark:text-neutral-400 border-2 border-dashed border-neutral-200 dark:border-neutral-700 rounded-lg">
                      <GraduationCap size={32} className="mx-auto mb-2 opacity-50" />
                      <p className="text-sm">Aucune formation ajoutée</p>
                      <p className="text-xs mt-1">Cliquez sur "Ajouter" pour commencer</p>
                    </div>
                  )}

                  {(resumeData.education || []).map((edu, index) => (
                    <div key={edu.id} className="p-4 border border-neutral-200 dark:border-neutral-700 rounded-lg space-y-3 bg-white dark:bg-neutral-800/50">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-bold text-neutral-600 dark:text-neutral-400">Formation #{index + 1}</span>
                        <button
                          onClick={() => deleteEducation(edu.id)}
                          className="text-red-500 hover:text-red-600 p-1"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>

                      <div className="space-y-3">
                        <input
                          value={edu.degree}
                          onChange={(e) => updateEducation(edu.id, { degree: e.target.value })}
                          placeholder="Diplôme / Certification"
                          className="w-full p-2 rounded-lg border border-neutral-200 dark:border-neutral-700 bg-transparent dark:text-white text-sm"
                        />
                        <input
                          value={edu.institution}
                          onChange={(e) => updateEducation(edu.id, { institution: e.target.value })}
                          placeholder="Établissement"
                          className="w-full p-2 rounded-lg border border-neutral-200 dark:border-neutral-700 bg-transparent dark:text-white text-sm"
                        />
                        <input
                          value={edu.location || ''}
                          onChange={(e) => updateEducation(edu.id, { location: e.target.value })}
                          placeholder="Lieu"
                          className="w-full p-2 rounded-lg border border-neutral-200 dark:border-neutral-700 bg-transparent dark:text-white text-sm"
                        />

                        <div className="grid grid-cols-2 gap-2">
                          <div>
                            <label className="text-xs text-neutral-500 mb-1 block">Année de début</label>
                            <input
                              type="text"
                              value={edu.start_date}
                              onChange={(e) => updateEducation(edu.id, { start_date: e.target.value })}
                              placeholder="2020"
                              className="w-full p-2 rounded-lg border border-neutral-200 dark:border-neutral-700 bg-transparent dark:text-white text-sm"
                            />
                          </div>
                          <div>
                            <label className="text-xs text-neutral-500 mb-1 block">Année de fin</label>
                            <input
                              type="text"
                              value={edu.end_date}
                              onChange={(e) => updateEducation(edu.id, { end_date: e.target.value })}
                              placeholder="2024"
                              className="w-full p-2 rounded-lg border border-neutral-200 dark:border-neutral-700 bg-transparent dark:text-white text-sm"
                            />
                          </div>
                        </div>

                        <textarea
                          value={edu.description || ''}
                          onChange={(e) => updateEducation(edu.id, { description: e.target.value })}
                          placeholder="Description, mentions, projets..."
                          className="w-full p-2 rounded-lg border border-neutral-200 dark:border-neutral-700 bg-transparent dark:text-white text-sm h-20"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Skills Section */}
              {activeSection === 'skills' && (
                <div className="space-y-4 animate-fade-in">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-bold dark:text-white">Compétences</h3>
                    <button
                      onClick={addSkill}
                      className="flex items-center gap-2 px-3 py-2 bg-brand-600 text-white rounded-lg hover:bg-brand-700 transition-colors text-sm font-medium"
                    >
                      <Plus size={16} /> Ajouter
                    </button>
                  </div>

                  {(resumeData.skills || []).length === 0 && (
                    <div className="text-center py-8 text-neutral-500 dark:text-neutral-400 border-2 border-dashed border-neutral-200 dark:border-neutral-700 rounded-lg">
                      <Sparkles size={32} className="mx-auto mb-2 opacity-50" />
                      <p className="text-sm">Aucune compétence ajoutée</p>
                      <p className="text-xs mt-1">Cliquez sur "Ajouter" pour commencer</p>
                    </div>
                  )}

                  <div className="grid grid-cols-1 gap-3">
                    {(resumeData.skills || []).map((skill) => (
                      <div key={skill.id} className="flex items-center gap-2 p-3 border border-neutral-200 dark:border-neutral-700 rounded-lg bg-white dark:bg-neutral-800/50">
                        <input
                          value={skill.name}
                          onChange={(e) => updateSkill(skill.id, { name: e.target.value })}
                          placeholder="Ex: JavaScript, Design UI/UX..."
                          className="flex-1 p-2 rounded-lg border border-neutral-200 dark:border-neutral-700 bg-transparent dark:text-white text-sm"
                        />
                        <select
                          value={skill.level}
                          onChange={(e) => updateSkill(skill.id, { level: e.target.value })}
                          className="p-2 rounded-lg border border-neutral-200 dark:border-neutral-700 bg-transparent dark:text-white text-sm"
                        >
                          <option value="beginner">Débutant</option>
                          <option value="intermediate">Intermédiaire</option>
                          <option value="advanced">Avancé</option>
                          <option value="expert">Expert</option>
                        </select>
                        <button
                          onClick={() => deleteSkill(skill.id)}
                          className="text-red-500 hover:text-red-600 p-2"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Languages Section */}
              {activeSection === 'languages' && (
                <div className="space-y-4 animate-fade-in">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-bold dark:text-white">Langues</h3>
                    <button
                      onClick={addLanguage}
                      className="flex items-center gap-2 px-3 py-2 bg-brand-600 text-white rounded-lg hover:bg-brand-700 transition-colors text-sm font-medium"
                    >
                      <Plus size={16} /> Ajouter
                    </button>
                  </div>

                  {(resumeData.languages || []).length === 0 && (
                    <div className="text-center py-8 text-neutral-500 dark:text-neutral-400 border-2 border-dashed border-neutral-200 dark:border-neutral-700 rounded-lg">
                      <Languages size={32} className="mx-auto mb-2 opacity-50" />
                      <p className="text-sm">Aucune langue ajoutée</p>
                      <p className="text-xs mt-1">Cliquez sur "Ajouter" pour commencer</p>
                    </div>
                  )}

                  <div className="grid grid-cols-1 gap-3">
                    {(resumeData.languages || []).map((lang: ResumeLanguage) => (
                      <div key={lang.id} className="flex items-center gap-2 p-3 border border-neutral-200 dark:border-neutral-700 rounded-lg bg-white dark:bg-neutral-800/50">
                        <input
                          value={lang.name}
                          onChange={(e) => updateLanguage(lang.id, { name: e.target.value })}
                          placeholder="Ex: Français, Anglais..."
                          className="flex-1 p-2 rounded-lg border border-neutral-200 dark:border-neutral-700 bg-transparent dark:text-white text-sm"
                        />
                        <select
                          value={lang.level}
                          onChange={(e) => updateLanguage(lang.id, { level: e.target.value })}
                          className="p-2 rounded-lg border border-neutral-200 dark:border-neutral-700 bg-transparent dark:text-white text-sm"
                        >
                          <option value="basic">Notions</option>
                          <option value="intermediate">Intermédiaire</option>
                          <option value="fluent">Courant</option>
                          <option value="native">Natif</option>
                        </select>
                        <button
                          onClick={() => deleteLanguage(lang.id)}
                          className="text-red-500 hover:text-red-600 p-2"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Certifications Section */}
              {activeSection === 'certifications' && (
                <div className="space-y-4 animate-fade-in">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-bold dark:text-white">Certifications</h3>
                    <button
                      onClick={addCertification}
                      className="flex items-center gap-2 px-3 py-2 bg-brand-600 text-white rounded-lg hover:bg-brand-700 transition-colors text-sm font-medium"
                    >
                      <Plus size={16} /> Ajouter
                    </button>
                  </div>

                  {(resumeData.certifications || []).length === 0 && (
                    <div className="text-center py-8 text-neutral-500 dark:text-neutral-400 border-2 border-dashed border-neutral-200 dark:border-neutral-700 rounded-lg">
                      <Award size={32} className="mx-auto mb-2 opacity-50" />
                      <p className="text-sm">Aucune certification ajoutée</p>
                      <p className="text-xs mt-1">Cliquez sur "Ajouter" pour commencer</p>
                    </div>
                  )}

                  {(resumeData.certifications || []).map((cert: ResumeCertification, index) => (
                    <div key={cert.id} className="p-4 border border-neutral-200 dark:border-neutral-700 rounded-lg space-y-3 bg-white dark:bg-neutral-800/50">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-bold text-neutral-600 dark:text-neutral-400">Certification #{index + 1}</span>
                        <button
                          onClick={() => deleteCertification(cert.id)}
                          className="text-red-500 hover:text-red-600 p-1"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>

                      <div className="space-y-3">
                        <input
                          value={cert.name}
                          onChange={(e) => updateCertification(cert.id, { name: e.target.value })}
                          placeholder="Nom de la certification"
                          className="w-full p-2 rounded-lg border border-neutral-200 dark:border-neutral-700 bg-transparent dark:text-white text-sm"
                        />
                        <input
                          value={cert.issuer}
                          onChange={(e) => updateCertification(cert.id, { issuer: e.target.value })}
                          placeholder="Organisme émetteur"
                          className="w-full p-2 rounded-lg border border-neutral-200 dark:border-neutral-700 bg-transparent dark:text-white text-sm"
                        />

                        <div className="grid grid-cols-2 gap-2">
                          <div>
                            <label className="text-xs text-neutral-500 mb-1 block">Date d'obtention</label>
                            <input
                              type="month"
                              value={cert.date}
                              onChange={(e) => updateCertification(cert.id, { date: e.target.value })}
                              className="w-full p-2 rounded-lg border border-neutral-200 dark:border-neutral-700 bg-transparent dark:text-white text-sm"
                            />
                          </div>
                          <div>
                            <label className="text-xs text-neutral-500 mb-1 block">Date d'expiration (optionnel)</label>
                            <input
                              type="month"
                              value={cert.expiry_date || ''}
                              onChange={(e) => updateCertification(cert.id, { expiry_date: e.target.value })}
                              className="w-full p-2 rounded-lg border border-neutral-200 dark:border-neutral-700 bg-transparent dark:text-white text-sm"
                            />
                          </div>
                        </div>

                        <input
                          value={cert.credential_id || ''}
                          onChange={(e) => updateCertification(cert.id, { credential_id: e.target.value })}
                          placeholder="ID de certification (optionnel)"
                          className="w-full p-2 rounded-lg border border-neutral-200 dark:border-neutral-700 bg-transparent dark:text-white text-sm"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              )}
              {/* Projects Section */}
              {activeSection === 'projects' && (
                <div className="space-y-4 animate-fade-in">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-bold dark:text-white">Projets</h3>
                    <button
                      onClick={addProject}
                      className="flex items-center gap-2 px-3 py-2 bg-brand-600 text-white rounded-lg hover:bg-brand-700 transition-colors text-sm font-medium"
                    >
                      <Plus size={16} /> Ajouter
                    </button>
                  </div>

                  {(resumeData.projects || []).length === 0 && (
                    <div className="text-center py-8 text-neutral-500 dark:text-neutral-400 border-2 border-dashed border-neutral-200 dark:border-neutral-700 rounded-lg">
                      <Globe size={32} className="mx-auto mb-2 opacity-50" />
                      <p className="text-sm">Aucun projet ajouté</p>
                      <p className="text-xs mt-1">Ajoutez vos projets personnels ou professionnels</p>
                    </div>
                  )}

                  {(resumeData.projects || []).map((project: ResumeProject, index) => (
                    <div key={project.id} className="p-4 border border-neutral-200 dark:border-neutral-700 rounded-lg space-y-3 bg-white dark:bg-neutral-800/50">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-bold text-neutral-600 dark:text-neutral-400">Projet #{index + 1}</span>
                        <button
                          onClick={() => deleteProject(project.id)}
                          className="text-red-500 hover:text-red-600 p-1"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>

                      <div className="space-y-3">
                        <input
                          value={project.name}
                          onChange={(e) => updateProject(project.id, { name: e.target.value })}
                          placeholder="Nom du projet"
                          className="w-full p-2 rounded-lg border border-neutral-200 dark:border-neutral-700 bg-transparent dark:text-white text-sm"
                        />
                        <textarea
                          value={project.description}
                          onChange={(e) => updateProject(project.id, { description: e.target.value })}
                          placeholder="Description du projet, votre rôle, les résultats..."
                          className="w-full p-2 rounded-lg border border-neutral-200 dark:border-neutral-700 bg-transparent dark:text-white text-sm h-20 resize-none"
                        />
                        <input
                          value={project.technologies?.join(', ') || ''}
                          onChange={(e) => updateProject(project.id, {
                            technologies: e.target.value.split(',').map(t => t.trim()).filter(Boolean)
                          })}
                          placeholder="Technologies utilisées (séparées par des virgules)"
                          className="w-full p-2 rounded-lg border border-neutral-200 dark:border-neutral-700 bg-transparent dark:text-white text-sm"
                        />
                        <div className="grid grid-cols-2 gap-2">
                          <input
                            value={project.url || ''}
                            onChange={(e) => updateProject(project.id, { url: e.target.value })}
                            placeholder="Lien (GitHub, site...)"
                            className="w-full p-2 rounded-lg border border-neutral-200 dark:border-neutral-700 bg-transparent dark:text-white text-sm"
                          />
                          <input
                            type="month"
                            value={project.date || ''}
                            onChange={(e) => updateProject(project.id, { date: e.target.value })}
                            className="w-full p-2 rounded-lg border border-neutral-200 dark:border-neutral-700 bg-transparent dark:text-white text-sm"
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === 'design' && (
            <div className="space-y-6">
              <h3 className="text-lg font-bold mb-4 dark:text-white">Personnalisation</h3>

              <div className="space-y-4">
                {/* Template Selector */}
                <div>
                  <label className="block text-sm font-medium mb-2 dark:text-neutral-300">Modèle de CV</label>
                  <button
                    onClick={() => setShowTemplateSelector(true)}
                    className="w-full p-4 rounded-xl border-2 border-dashed border-neutral-300 dark:border-neutral-600 hover:border-brand-500 dark:hover:border-brand-500 transition-all flex items-center justify-between group"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-lg bg-brand-50 dark:bg-brand-900/20 flex items-center justify-center group-hover:bg-brand-100 dark:group-hover:bg-brand-900/30 transition-colors">
                        <Layout className="w-6 h-6 text-brand-600 dark:text-brand-400" />
                      </div>
                      <div className="text-left">
                        <div className="font-medium text-neutral-900 dark:text-white text-sm">
                          {resumeTemplates.find(t => t.id === resumeData.template_id)?.name || 'Modèle Classique'}
                        </div>
                        <div className="text-xs text-neutral-500 dark:text-neutral-400">
                          Cliquer pour changer de modèle
                        </div>
                      </div>
                    </div>
                    <Edit className="w-5 h-5 text-neutral-400 group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors" />
                  </button>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-3 dark:text-neutral-300">Couleur Principale</label>
                  <div className="flex flex-wrap gap-2 mb-2">
                    {[
                      { color: '#2563eb', name: 'Bleu' },
                      { color: '#7c3aed', name: 'Violet' },
                      { color: '#0891b2', name: 'Cyan' },
                      { color: '#16a34a', name: 'Vert' },
                      { color: '#dc2626', name: 'Rouge' },
                      { color: '#d97706', name: 'Ambre' },
                      { color: '#db2777', name: 'Rose' },
                      { color: '#0f172a', name: 'Noir' },
                      { color: '#64748b', name: 'Gris' },
                      { color: '#0d9488', name: 'Teal' },
                    ].map(({ color, name }) => (
                      <button
                        key={color}
                        onClick={() => handleUpdate({
                          style_config: { ...resumeData.style_config, primary_color: color }
                        })}
                        title={name}
                        className={`w-9 h-9 rounded-full border-2 transition-all ${
                          resumeData.style_config?.primary_color === color
                            ? 'border-neutral-900 dark:border-white scale-110 shadow-lg ring-2 ring-offset-2 ring-brand-400/50'
                            : 'border-white dark:border-neutral-700 hover:scale-110 shadow-sm'
                        }`}
                        style={{ backgroundColor: color }}
                      />
                    ))}
                  </div>
                  {/* Custom color input */}
                  <div className="flex items-center gap-2 mt-2">
                    <input
                      type="color"
                      value={resumeData.style_config?.primary_color || '#2563eb'}
                      onChange={(e) => handleUpdate({
                        style_config: { ...resumeData.style_config, primary_color: e.target.value }
                      })}
                      className="w-9 h-9 rounded-lg border border-neutral-200 dark:border-neutral-700 cursor-pointer p-0.5"
                    />
                    <span className="text-xs text-neutral-500 dark:text-neutral-400">Couleur personnalisée</span>
                    <code className="text-xs font-mono bg-neutral-100 dark:bg-neutral-800 px-2 py-1 rounded text-neutral-600 dark:text-neutral-400 ml-auto">
                      {resumeData.style_config?.primary_color || '#2563eb'}
                    </code>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2 dark:text-neutral-300">Police d'écriture</label>
                  <div className="grid grid-cols-1 gap-2">
                    {[
                      { value: 'Inter', label: 'Inter', style: { fontFamily: 'Inter, sans-serif' }, tag: 'Moderne' },
                      { value: 'Poppins', label: 'Poppins', style: { fontFamily: 'Poppins, sans-serif' }, tag: 'Arrondi' },
                      { value: 'Roboto', label: 'Roboto', style: { fontFamily: 'Roboto, sans-serif' }, tag: 'Classique' },
                      { value: 'Open Sans', label: 'Open Sans', style: { fontFamily: 'Open Sans, sans-serif' }, tag: 'Lisible' },
                      { value: 'Lora', label: 'Lora', style: { fontFamily: 'Lora, Georgia, serif' }, tag: 'Serif' },
                      { value: 'Merriweather', label: 'Merriweather', style: { fontFamily: 'Merriweather, Georgia, serif' }, tag: 'Élégant' },
                    ].map(({ value, label, style, tag }) => (
                      <button
                        key={value}
                        onClick={() => handleUpdate({
                          style_config: { ...resumeData.style_config, font_body: value, font_head: value }
                        })}
                        className={`flex items-center justify-between px-3 py-2.5 rounded-lg border text-sm transition-all ${
                          (resumeData.style_config?.font_body || 'Inter') === value
                            ? 'border-brand-500 bg-brand-50 dark:bg-brand-900/20 text-brand-700 dark:text-brand-400'
                            : 'border-neutral-200 dark:border-neutral-700 text-neutral-700 dark:text-neutral-300 hover:border-brand-300'
                        }`}
                      >
                        <span style={style} className="font-medium">{label}</span>
                        <span className="text-xs text-neutral-400 bg-neutral-100 dark:bg-neutral-800 px-2 py-0.5 rounded-full">{tag}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                   <label className="block text-sm font-medium mb-2 dark:text-neutral-300">Espacement</label>
                   <div className="flex gap-2">
                     {(['compact', 'normal', 'spacious'] as const).map(spacing => (
                        <button
                          key={spacing}
                          onClick={() => handleUpdate({
                             style_config: { ...resumeData.style_config, spacing }
                          })}
                          className={`flex-1 py-2 rounded-lg border text-xs font-medium capitalize transition-all ${
                            resumeData.style_config?.spacing === spacing
                             ? 'bg-brand-50 border-brand-500 text-brand-700 dark:bg-brand-900/20 dark:text-brand-400 shadow-sm'
                             : 'border-neutral-200 dark:border-neutral-700 text-neutral-600 dark:text-neutral-400 hover:border-brand-300'
                          }`}
                        >
                          {spacing}
                        </button>
                     ))}
                   </div>
                </div>

                <div>
                   <label className="block text-sm font-medium mb-2 dark:text-neutral-300">Mise en page</label>
                   <button
                     onClick={() => handleUpdate({
                        style_config: { ...resumeData.style_config, one_page_mode: !resumeData.style_config?.one_page_mode }
                     })}
                     className={`w-full p-3 rounded-lg border text-sm font-medium transition-all flex items-center justify-between ${
                       resumeData.style_config?.one_page_mode
                        ? 'bg-brand-50 border-brand-500 text-brand-700 dark:bg-brand-900/20 dark:text-brand-400'
                        : 'border-neutral-200 dark:border-neutral-700 text-neutral-600 dark:text-neutral-400 hover:border-brand-300'
                     }`}
                   >
                     <span>Mode Une Page (Compact)</span>
                     {resumeData.style_config?.one_page_mode && <Check size={16} />}
                   </button>
                   <p className="text-xs text-neutral-500 mt-1">Force le contenu à tenir sur une seule page A4.</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Right Preview */}
      <div className={`flex-1 bg-neutral-100 dark:bg-neutral-900/50 flex flex-col relative overflow-hidden transition-all ${showPreview ? 'flex' : 'hidden md:flex'}`}>
         {/* Toolbar */}
         <div className="absolute top-4 right-4 flex gap-2 z-20">
            <button
              onClick={async () => {
                try {
                  await shareResumeLink(resumeData.id);
                  showToast('success', 'Lien copié dans le presse-papier');
                } catch {
                  showToast('error', 'Erreur lors de la copie du lien');
                }
              }}
              className="p-2 bg-white dark:bg-neutral-800 rounded-lg shadow-sm hover:shadow-md transition-all text-neutral-600 dark:text-neutral-300"
              title="Partager le lien"
            >
               <Globe size={18} />
            </button>
            <button
              onClick={async () => {
                try {
                  await exportResumeToPDF(resumeData);
                  showToast('success', 'Export PDF lancé');
                } catch {
                  showToast('error', 'Erreur lors de l\'export PDF');
                }
              }}
              className="flex items-center gap-2 px-4 py-2 bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 rounded-lg shadow-lg hover:shadow-xl transition-all font-medium text-sm"
            >
               <Download size={16} /> Exporter PDF
            </button>
         </div>

         <div className="flex-1 overflow-auto flex items-center justify-center p-8 sm:p-12">
            {/* Dynamic Template Preview */}
            {(() => {
              // Find the template component based on resume's template_id
              const templateId = resumeData.template_id || 'classic';
              const template = resumeTemplates.find(t => t.id === templateId);
              const TemplateComponent = template?.component;

              if (TemplateComponent) {
                return (
                  <div className="transform-gpu" style={{ transformOrigin: 'top center' }}>
                    <TemplateComponent resume={resumeData} scale={0.5} />
                  </div>
                );
              }

              // Fallback to Classic template if not found
              const classicTemplate = resumeTemplates.find(t => t.id === 'classic');
              const ClassicComponent = classicTemplate?.component;

              if (ClassicComponent) {
                return (
                  <div className="transform-gpu" style={{ transformOrigin: 'top center' }}>
                    <ClassicComponent resume={resumeData} scale={0.5} />
                  </div>
                );
              }

              // Ultimate fallback - error message
              return (
                <div className="bg-white p-12 rounded-xl shadow-xl text-center">
                  <p className="text-neutral-600">Template non trouvé</p>
                  <p className="text-sm text-neutral-400 mt-2">Template ID: {templateId}</p>
                </div>
              );
            })()}
         </div>
      </div>

      {/* Template Selector Modal */}
      {showTemplateSelector && (
        <ResumeTemplateSelector
          onSelect={(template) => {
            handleUpdate({
              template_id: template.id,
              style_config: {
                ...resumeData.style_config,
                ...template.data.style_config
              }
            });
            setShowTemplateSelector(false);
            showToast('success', `Modèle "${template.name}" appliqué`);
          }}
          onClose={() => setShowTemplateSelector(false)}
        />
      )}
    </div>
  );
}
