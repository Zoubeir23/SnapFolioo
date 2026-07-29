import React, { useState, useCallback } from 'react';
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
  Check
} from 'lucide-react';
import { Resume, ResumeExperience, ResumeSkill, ResumeEducation, ResumeCertification, ResumeProject, ResumeLanguage } from '../../lib/supabase';
import { ResumeService } from '../../services/resume.service';
import { useAuth } from '../../contexts/AuthContext';
import { useToast } from '../../contexts/ToastContext';
import { logger } from '../../lib/logger';
import { exportResumeToPDF, downloadResumeAsJSON, shareResumeLink } from '../../utils/resumeExport';
import { exportToPdf, exportToPng } from '../../utils/resumeExportNew';
import { resumeTemplates } from '../../data/resumeTemplates';
import { ResumeTemplateSelector } from './ResumeTemplateSelector';
import { ScoreGauge } from './ScoreGauge';

interface ResumeEditorEnhancedProps {
  resume: Resume;
  onBack: () => void;
  onUpdate: (resume: Resume) => void;
}

type Tab = 'content' | 'design' | 'settings';
type ContentSection = 'personal' | 'experience' | 'education' | 'skills' | 'languages' | 'certifications' | 'projects';

export function ResumeEditorEnhanced({ resume, onBack, onUpdate }: ResumeEditorEnhancedProps) {
  const { user } = useAuth();
  const { showToast } = useToast();
  const [activeTab, setActiveTab] = useState<Tab>('content');
  const [activeSection, setActiveSection] = useState<ContentSection>('personal');
  const [resumeData, setResumeData] = useState<Resume>(resume);
  const [saving, setSaving] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const [showTemplateSelector, setShowTemplateSelector] = useState(false);
  const [showExportMenu, setShowExportMenu] = useState(false);

  const handleUpdate = useCallback((updates: Partial<Resume>) => {
    setResumeData(prev => ({ ...prev, ...updates }));
  }, []);

  const handleSave = async () => {
    if (!user) return;

    setSaving(true);
    try {
      const result = await ResumeService.updateResume(resumeData.id, user.id, resumeData);

      if (result.error) {
        showToast('error', result.error);
        return;
      }

      if (result.data) {
        onUpdate(result.data as unknown as Resume);
        showToast('success', 'CV sauvegardé avec succès');
      }
    } catch (error) {
      logger.error('Erreur sauvegarde CV', { error });
      showToast('error', 'Erreur lors de la sauvegarde');
    } finally {
      setSaving(false);
    }
  };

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
    };
    handleUpdate({ certifications: [...(resumeData.certifications || []), newCert] });
  };

  const updateCertification = (id: string, updates: Partial<ResumeCertification>) => {
    const updatedCerts = (resumeData.certifications || []).map(cert =>
      cert.id === id ? { ...cert, ...updates } : cert
    );
    handleUpdate({ certifications: updatedCerts });
  };

  const deleteCertification = (id: string) => {
    const filtered = (resumeData.certifications || []).filter(cert => cert.id !== id);
    handleUpdate({ certifications: filtered });
  };

  // Projects Management
  const addProject = () => {
    const newProject: ResumeProject = {
      id: crypto.randomUUID(),
      name: '',
      description: '',
    };
    handleUpdate({ projects: [...(resumeData.projects || []), newProject] });
  };

  const updateProject = (id: string, updates: Partial<ResumeProject>) => {
    const updatedProjects = (resumeData.projects || []).map(project =>
      project.id === id ? { ...project, ...updates } : project
    );
    handleUpdate({ projects: updatedProjects });
  };

  const deleteProject = (id: string) => {
    const filtered = (resumeData.projects || []).filter(project => project.id !== id);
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
          <div className="flex items-center gap-2">
            <button
              onClick={onBack}
              className="p-2 hover:bg-neutral-100 dark:hover:bg-neutral-800 rounded-lg transition-colors text-neutral-600 dark:text-neutral-400"
            >
              <ArrowLeft size={20} />
            </button>
            <div className="flex flex-col">
                <input
                  value={resumeData.title}
                  onChange={(e) => handleUpdate({ title: e.target.value })}
                  className="text-sm font-bold bg-transparent border-none focus:outline-none focus:ring-0 w-32 sm:w-48 truncate text-neutral-900 dark:text-white"
                  placeholder="Nom du CV"
                />
            </div>
          </div>
          <div className="flex items-center gap-2">
              <ScoreGauge resume={resumeData} />
              <button
                onClick={handleSave}
                disabled={saving}
                className={`px-3 py-1.5 rounded-lg transition-colors font-medium text-xs ${saving ? 'bg-green-100 text-green-700' : 'bg-brand-600 hover:bg-brand-700 text-white'}`}
              >
                {saving ? '...' : 'Sauvegarder'}
              </button>
          </div>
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
            <div className="space-y-6">
              {/* Sections Menu */}
              <div className="grid grid-cols-2 gap-3 mb-6">
                <button onClick={() => setActiveSection('personal')} className={`p-3 rounded-xl border text-left flex items-center gap-2 transition-all ${activeSection === 'personal' ? 'border-brand-500 bg-brand-50 dark:bg-brand-900/20 text-brand-700 dark:text-brand-400' : 'border-neutral-200 dark:border-neutral-700 hover:border-brand-300'}`}>
                  <User size={18} /> <span className="text-sm">Infos</span>
                </button>
                <button onClick={() => setActiveSection('experience')} className={`p-3 rounded-xl border text-left flex items-center gap-2 transition-all ${activeSection === 'experience' ? 'border-brand-500 bg-brand-50 dark:bg-brand-900/20 text-brand-700 dark:text-brand-400' : 'border-neutral-200 dark:border-neutral-700 hover:border-brand-300'}`}>
                  <Briefcase size={18} /> <span className="text-sm">Expérience</span>
                </button>
                <button onClick={() => setActiveSection('education')} className={`p-3 rounded-xl border text-left flex items-center gap-2 transition-all ${activeSection === 'education' ? 'border-brand-500 bg-brand-50 dark:bg-brand-900/20 text-brand-700 dark:text-brand-400' : 'border-neutral-200 dark:border-neutral-700 hover:border-brand-300'}`}>
                  <GraduationCap size={18} /> <span className="text-sm">Formation</span>
                </button>
                <button onClick={() => setActiveSection('skills')} className={`p-3 rounded-xl border text-left flex items-center gap-2 transition-all ${activeSection === 'skills' ? 'border-brand-500 bg-brand-50 dark:bg-brand-900/20 text-brand-700 dark:text-brand-400' : 'border-neutral-200 dark:border-neutral-700 hover:border-brand-300'}`}>
                  <Sparkles size={18} /> <span className="text-sm">Compétences</span>
                </button>
                <button onClick={() => setActiveSection('languages')} className={`p-3 rounded-xl border text-left flex items-center gap-2 transition-all ${activeSection === 'languages' ? 'border-brand-500 bg-brand-50 dark:bg-brand-900/20 text-brand-700 dark:text-brand-400' : 'border-neutral-200 dark:border-neutral-700 hover:border-brand-300'}`}>
                  <Languages size={18} /> <span className="text-sm">Langues</span>
                </button>
                <button onClick={() => setActiveSection('certifications')} className={`p-3 rounded-xl border text-left flex items-center gap-2 transition-all ${activeSection === 'certifications' ? 'border-brand-500 bg-brand-50 dark:bg-brand-900/20 text-brand-700 dark:text-brand-400' : 'border-neutral-200 dark:border-neutral-700 hover:border-brand-300'}`}>
                  <Award size={18} /> <span className="text-sm">Certifications</span>
                </button>
                <button onClick={() => setActiveSection('projects')} className={`p-3 rounded-xl border text-left flex items-center gap-2 transition-all ${activeSection === 'projects' ? 'border-brand-500 bg-brand-50 dark:bg-brand-900/20 text-brand-700 dark:text-brand-400' : 'border-neutral-200 dark:border-neutral-700 hover:border-brand-300'}`}>
                  <FileText size={18} /> <span className="text-sm">Projets</span>
                </button>
              </div>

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
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-neutral-500">Résumé Professionnel</label>
                    <textarea
                      value={resumeData.professional_summary || ''}
                      onChange={(e) => handleUpdate({ professional_summary: e.target.value })}
                      className="w-full p-2 rounded-lg border border-neutral-200 dark:border-neutral-700 bg-transparent dark:text-white h-32 text-sm"
                      placeholder="Décrivez brièvement votre parcours et vos objectifs professionnels..."
                    />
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

                  <div className="grid grid-cols-1 gap-3">
                    {(resumeData.certifications || []).map((cert) => (
                      <div key={cert.id} className="p-4 border border-neutral-200 dark:border-neutral-700 rounded-lg space-y-3 bg-white dark:bg-neutral-800/50">
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-bold text-neutral-600 dark:text-neutral-400">Certification</span>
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
                                 type="text"
                                 value={cert.date}
                                 onChange={(e) => updateCertification(cert.id, { date: e.target.value })}
                                 placeholder="2023"
                                 className="w-full p-2 rounded-lg border border-neutral-200 dark:border-neutral-700 bg-transparent dark:text-white text-sm"
                               />
                             </div>
                             <div>
                               <label className="text-xs text-neutral-500 mb-1 block">ID (Optionnel)</label>
                               <input
                                 value={cert.credential_id || ''}
                                 onChange={(e) => updateCertification(cert.id, { credential_id: e.target.value })}
                                 placeholder="ID-12345"
                                 className="w-full p-2 rounded-lg border border-neutral-200 dark:border-neutral-700 bg-transparent dark:text-white text-sm"
                               />
                             </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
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
                      <FileText size={32} className="mx-auto mb-2 opacity-50" />
                      <p className="text-sm">Aucun projet ajouté</p>
                      <p className="text-xs mt-1">Cliquez sur "Ajouter" pour commencer</p>
                    </div>
                  )}

                  <div className="grid grid-cols-1 gap-3">
                    {(resumeData.projects || []).map((project) => (
                      <div key={project.id} className="p-4 border border-neutral-200 dark:border-neutral-700 rounded-lg space-y-3 bg-white dark:bg-neutral-800/50">
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-bold text-neutral-600 dark:text-neutral-400">Projet</span>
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
                          <input
                            value={project.url || ''}
                            onChange={(e) => updateProject(project.id, { url: e.target.value })}
                            placeholder="Lien (URL)"
                            className="w-full p-2 rounded-lg border border-neutral-200 dark:border-neutral-700 bg-transparent dark:text-white text-sm"
                          />
                          <input
                             value={project.date || ''}
                             onChange={(e) => updateProject(project.id, { date: e.target.value })}
                             placeholder="Date (ex: 2023)"
                             className="w-full p-2 rounded-lg border border-neutral-200 dark:border-neutral-700 bg-transparent dark:text-white text-sm"
                           />
                          <textarea
                            value={project.description}
                            onChange={(e) => updateProject(project.id, { description: e.target.value })}
                            placeholder="Description du projet..."
                            className="w-full p-2 rounded-lg border border-neutral-200 dark:border-neutral-700 bg-transparent dark:text-white text-sm h-20"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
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
                  <label className="block text-sm font-medium mb-2 dark:text-neutral-300">Couleur Principale</label>
                  <div className="flex flex-wrap gap-2">
                    {['#2563eb', '#dc2626', '#16a34a', '#d97706', '#7c3aed', '#0891b2', '#000000'].map(color => (
                      <button
                        key={color}
                        onClick={() => handleUpdate({
                          style_config: { ...resumeData.style_config, primary_color: color }
                        })}
                        className={`w-10 h-10 rounded-full border-2 transition-all ${
                          resumeData.style_config?.primary_color === color ? 'border-neutral-900 dark:border-white scale-110 shadow-lg' : 'border-transparent hover:scale-105'
                        }`}
                        style={{ backgroundColor: color }}
                      />
                    ))}
                  </div>
                </div>

                <div>
                   <label className="block text-sm font-medium mb-2 dark:text-neutral-300">Police d'écriture</label>
                   <select
                     value={resumeData.style_config?.font_body || 'Inter'}
                     onChange={(e) => handleUpdate({
                        style_config: { ...resumeData.style_config, font_body: e.target.value, font_head: e.target.value }
                     })}
                     className="w-full p-2 rounded-lg border border-neutral-200 dark:border-neutral-700 bg-transparent dark:text-white"
                   >
                     <option value="Inter">Inter (Modern)</option>
                     <option value="Roboto">Roboto</option>
                     <option value="Open Sans">Open Sans</option>
                     <option value="Lora">Lora (Serif)</option>
                     <option value="Merriweather">Merriweather (Serif)</option>
                     <option value="Poppins">Poppins</option>
                   </select>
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
                } catch (error) {
                  showToast('error', 'Erreur lors de la copie du lien');
                }
              }}
              className="p-2 bg-white dark:bg-neutral-800 rounded-lg shadow-sm hover:shadow-md transition-all text-neutral-600 dark:text-neutral-300"
              title="Partager le lien"
            >
               <Globe size={18} />
            </button>
            <div className="relative">
              <button
                onClick={() => setShowExportMenu(!showExportMenu)}
                className="flex items-center gap-2 px-4 py-2 bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 rounded-lg shadow-lg hover:shadow-xl transition-all font-medium text-sm"
              >
                 <Download size={16} /> Télécharger
              </button>

              {showExportMenu && (
                <div className="absolute top-full right-0 mt-2 w-48 bg-white dark:bg-neutral-800 rounded-xl shadow-xl border border-neutral-200 dark:border-neutral-700 overflow-hidden z-50">
                  <button
                    onClick={async () => {
                      setShowExportMenu(false);
                      try {
                        await exportToPdf(resumeData, 'resume-preview-content');
                        showToast('success', 'PDF téléchargé');
                      } catch (error) {
                        showToast('error', 'Erreur export PDF');
                      }
                    }}
                    className="w-full text-left px-4 py-3 hover:bg-neutral-50 dark:hover:bg-neutral-700 text-sm flex items-center gap-2"
                  >
                    <FileText size={16} className="text-red-500" /> PDF (Haute Qualité)
                  </button>
                  <button
                    onClick={async () => {
                      setShowExportMenu(false);
                      try {
                        await exportToPng(resumeData, 'resume-preview-content');
                        showToast('success', 'Image PNG téléchargée');
                      } catch (error) {
                        showToast('error', 'Erreur export PNG');
                      }
                    }}
                    className="w-full text-left px-4 py-3 hover:bg-neutral-50 dark:hover:bg-neutral-700 text-sm flex items-center gap-2"
                  >
                    <Sparkles size={16} className="text-blue-500" /> Image PNG
                  </button>
                  <button
                    onClick={() => {
                      setShowExportMenu(false);
                      downloadResumeAsJSON(resumeData);
                    }}
                    className="w-full text-left px-4 py-3 hover:bg-neutral-50 dark:hover:bg-neutral-700 text-sm flex items-center gap-2 border-t border-neutral-100 dark:border-neutral-700"
                  >
                    <Download size={16} className="text-neutral-500" /> JSON (Sauvegarde)
                  </button>
                </div>
              )}
            </div>
         </div>

         <div className="flex-1 overflow-auto flex items-center justify-center p-8 sm:p-12">
            {/* Dynamic Template Preview */}
            {/* Wrapper for capture ID */}
            <div id="resume-preview-content" className="relative shadow-2xl">
              {(() => {
                // Find the template component based on resume's template_id
                const templateId = resumeData.template_id || 'classic';
                const template = resumeTemplates.find(t => t.id === templateId);
                const TemplateComponent = template?.component;

                // Scale is managed via CSS transform on the container if needed for view,
                // but for export we capture 'resume-preview-content' which wraps the A4 div.
                // The templates usually return a div with fixed w/h (210mm x 297mm).
                // To fit it in the screen, we apply scale here.

                // IMPORTANT: For html2canvas to work best, we shouldn't scale the content itself using props if possible,
                // or we need to handle it. The previous code passed `scale={0.5}` prop.
                // If the TemplateComponent uses that prop to style `transform: scale(0.5)`, export will be small.
                // Better approach: Render full size, use CSS zoom/transform on parent for preview.
                // However, existing templates likely depend on `scale` prop.
                // Let's assume we render at scale=1 for export? No, we need WYSIWYG.
                // If we render with scale=1 here, it might be too big for the screen.

                // Hack: We render with scale={1} but scale it down with CSS for display.
                // html2canvas will see the full size if we configure it right, OR we render a separate hidden one.
                // For simplicity in this iteration: We rely on the user seeing a scaled preview,
                // but for export, the user expects high quality.

                // Let's keep scale={1} here and let the parent div handle the "fitting".

                const RenderedTemplate = TemplateComponent
                  ? <TemplateComponent resume={resumeData} scale={1} />
                  : resumeTemplates.find(t => t.id === 'classic')?.component
                    ? React.createElement(resumeTemplates.find(t => t.id === 'classic')!.component, { resume: resumeData, scale: 1 })
                    : <div>Template Error</div>;

                return (
                  <div style={{ transform: 'scale(0.65)', transformOrigin: 'top center' }}>
                    {RenderedTemplate}
                  </div>
                );
              })()}
            </div>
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
