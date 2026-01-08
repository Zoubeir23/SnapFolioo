import React, { useState } from 'react';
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
  Edit
} from 'lucide-react';
import { Resume, ResumeExperience, ResumeSkill, ResumeEducation } from '../../lib/supabase';

interface ResumeEditorProps {
  resume: Resume;
  onBack: () => void;
  onUpdate: (resume: Resume) => void;
}

type Tab = 'content' | 'design' | 'settings';
type ContentSection = 'personal' | 'experience' | 'education' | 'skills' | 'languages';

export function ResumeEditor({ resume, onBack, onUpdate }: ResumeEditorProps) {
  const [activeTab, setActiveTab] = useState<Tab>('content');
  const [activeSection, setActiveSection] = useState<ContentSection>('personal');
  const [resumeData, setResumeData] = useState<Resume>(resume);
  const [saving, setSaving] = useState(false);
  const [showPreview, setShowPreview] = useState(false);

  const handleUpdate = (updates: Partial<Resume>) => {
    const updated = { ...resumeData, ...updates };
    setResumeData(updated);
  };

  const handleSave = () => {
    setSaving(true);
    setTimeout(() => {
      onUpdate(resumeData);
      setSaving(false);
    }, 500);
  };

  return (
    <div className="flex flex-col md:flex-row h-screen bg-neutral-100 dark:bg-black overflow-hidden relative">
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
              onClick={onBack}
              className="p-2 hover:bg-neutral-100 dark:hover:bg-neutral-800 rounded-lg transition-colors text-neutral-600 dark:text-neutral-400"
            >
              <ArrowLeft size={20} />
            </button>
            <input 
              value={resumeData.title}
              onChange={(e) => handleUpdate({ title: e.target.value })}
              className="text-lg font-bold bg-transparent border-none focus:outline-none focus:ring-0 w-48 truncate text-neutral-900 dark:text-white"
              placeholder="Nom du CV"
            />
          </div>
          <button 
            onClick={handleSave}
            disabled={saving}
            className={`p-2 rounded-lg transition-colors ${saving ? 'bg-green-100 text-green-700' : 'bg-brand-600 hover:bg-brand-700 text-white'}`}
          >
            <Save size={20} />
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
            <div className="space-y-6">
              {/* Sections Menu */}
              <div className="grid grid-cols-2 gap-3 mb-6">
                <button onClick={() => setActiveSection('personal')} className={`p-3 rounded-xl border text-left flex items-center gap-2 transition-all ${activeSection === 'personal' ? 'border-brand-500 bg-brand-50 dark:bg-brand-900/20 text-brand-700' : 'border-neutral-200 dark:border-neutral-700 hover:border-brand-300'}`}>
                  <User size={18} /> <span>Infos</span>
                </button>
                <button onClick={() => setActiveSection('experience')} className={`p-3 rounded-xl border text-left flex items-center gap-2 transition-all ${activeSection === 'experience' ? 'border-brand-500 bg-brand-50 dark:bg-brand-900/20 text-brand-700' : 'border-neutral-200 dark:border-neutral-700 hover:border-brand-300'}`}>
                  <Briefcase size={18} /> <span>Expérience</span>
                </button>
                <button onClick={() => setActiveSection('education')} className={`p-3 rounded-xl border text-left flex items-center gap-2 transition-all ${activeSection === 'education' ? 'border-brand-500 bg-brand-50 dark:bg-brand-900/20 text-brand-700' : 'border-neutral-200 dark:border-neutral-700 hover:border-brand-300'}`}>
                  <GraduationCap size={18} /> <span>Formation</span>
                </button>
                <button onClick={() => setActiveSection('skills')} className={`p-3 rounded-xl border text-left flex items-center gap-2 transition-all ${activeSection === 'skills' ? 'border-brand-500 bg-brand-50 dark:bg-brand-900/20 text-brand-700' : 'border-neutral-200 dark:border-neutral-700 hover:border-brand-300'}`}>
                  <Sparkles size={18} /> <span>Compétences</span>
                </button>
              </div>

              {/* Form Forms */}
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
                      value={resumeData.personal_info.phone}
                      onChange={(e) => handleUpdate({ 
                        personal_info: { ...resumeData.personal_info, phone: e.target.value } 
                      })}
                      className="w-full p-2 rounded-lg border border-neutral-200 dark:border-neutral-700 bg-transparent dark:text-white"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-neutral-500">Titre / Poste visé</label>
                    <input 
                      value={resumeData.title} // Often mapped to header tagline
                      onChange={(e) => handleUpdate({ title: e.target.value })}
                      className="w-full p-2 rounded-lg border border-neutral-200 dark:border-neutral-700 bg-transparent dark:text-white"
                      placeholder="Ex: Développeur Full Stack"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-neutral-500">Résumé Profil</label>
                    <textarea 
                      value={resumeData.professional_summary || ''}
                      onChange={(e) => handleUpdate({ professional_summary: e.target.value })}
                      className="w-full p-2 rounded-lg border border-neutral-200 dark:border-neutral-700 bg-transparent dark:text-white h-32 text-sm"
                      placeholder="Décrivez brièvement votre parcours..."
                    />
                  </div>
                </div>
              )}
              
              {activeSection !== 'personal' && (
                <div className="text-center py-10 text-neutral-500">
                  <p>Édition de la section {activeSection} non implémentée dans cette démo.</p>
                </div>
              )}
            </div>
          )}

          {activeTab === 'design' && (
            <div className="space-y-6">
              <h3 className="text-lg font-bold mb-4 dark:text-white">Apparence</h3>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2 dark:text-neutral-300">Couleur Principale</label>
                  <div className="flex flex-wrap gap-2">
                    {['#2563eb', '#dc2626', '#16a34a', '#d97706', '#7c3aed', '#000000'].map(color => (
                      <button
                        key={color}
                        onClick={() => handleUpdate({ 
                          style_config: { ...resumeData.style_config, primary_color: color } 
                        })}
                        className={`w-8 h-8 rounded-full border-2 ${
                          resumeData.style_config?.primary_color === color ? 'border-neutral-900 dark:border-white scale-110' : 'border-transparent'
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
                     <option value="Inter">Inter</option>
                     <option value="Roboto">Roboto</option>
                     <option value="Open Sans">Open Sans</option>
                     <option value="Lora">Lora (Serif)</option>
                     <option value="Merriweather">Merriweather (Serif)</option>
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
                          className={`flex-1 py-2 rounded-lg border text-xs font-medium capitalize ${
                            resumeData.style_config?.spacing === spacing
                             ? 'bg-brand-50 border-brand-500 text-brand-700'
                             : 'border-neutral-200 dark:border-neutral-700 text-neutral-600 dark:text-neutral-400'
                          }`}
                        >
                          {spacing}
                        </button>
                     ))}
                   </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Right Preview - Zoomable */}
      <div className={`flex-1 bg-neutral-100 dark:bg-neutral-900/50 flex flex-col relative overflow-hidden transition-all ${showPreview ? 'flex' : 'hidden md:flex'}`}>
         {/* Toolbar */}
         <div className="absolute top-4 right-4 flex gap-2 z-20">
            <button className="p-2 bg-white dark:bg-neutral-800 rounded-lg shadow-sm hover:shadow-md transition-all text-neutral-600 dark:text-neutral-300">
               <Eye size={18} />
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 rounded-lg shadow-lg hover:shadow-xl transition-all font-medium text-sm">
               <Download size={16} /> Exporter
            </button>
         </div>

         <div className="flex-1 overflow-auto flex items-center justify-center p-8 sm:p-12">
            {/* A4 Page Representation */}
            <div 
              className="bg-white shadow-2xl transition-all duration-300 origin-top"
              style={{
                width: '210mm',
                minHeight: '297mm',
                transform: 'scale(0.8)', // Default scale for view
                // Apply dynamic styles
                fontFamily: resumeData.style_config?.font_body || 'Inter',
                color: resumeData.style_config?.secondary_color || '#374151'
              }}
            >
               {/* Template Rendering Logic (Simplified for now) */}
               <div className="p-[20mm] h-full flex flex-col">
                  {/* Header */}
                  <header 
                     className="mb-8 border-b-2 pb-6 flex items-center gap-8"
                     style={{ borderColor: resumeData.style_config?.primary_color || '#000' }}
                  >
                     {resumeData.personal_info.photo && (
                       <img 
                         src={resumeData.personal_info.photo}
                         alt="Profile"
                         className="w-24 h-24 sm:w-32 sm:h-32 rounded-full object-cover shadow-sm border-2"
                         style={{ borderColor: resumeData.style_config?.primary_color || '#000' }}
                       />
                     )}
                     <div className="flex-1">
                       <h1 
                          className="text-3xl sm:text-4xl font-bold mb-2 uppercase tracking-tight"
                          style={{ color: resumeData.style_config?.primary_color || '#000' }}
                       >
                          {resumeData.personal_info.first_name || 'Votre'} {resumeData.personal_info.last_name || 'Nom'}
                       </h1>
                       <p className="text-lg sm:text-xl font-medium text-neutral-600 mb-4">{resumeData.title || 'Votre Titre'}</p>
                       
                       <div className="flex flex-wrap gap-4 text-sm text-neutral-500">
                          {resumeData.personal_info.email && <span className="flex items-center gap-1">✉ {resumeData.personal_info.email}</span>}
                          {resumeData.personal_info.phone && <span className="flex items-center gap-1">📞 {resumeData.personal_info.phone}</span>}
                          {resumeData.personal_info.city && <span className="flex items-center gap-1">📍 {resumeData.personal_info.city}</span>}
                       </div>
                     </div>
                  </header>

                  <main className="grid grid-cols-3 gap-8 flex-1">
                     {/* Main Column */}
                     <div className="col-span-2 space-y-8">
                        {resumeData.professional_summary && (
                          <section>
                             <h2 
                                className="text-sm font-bold uppercase tracking-wider mb-3 border-b pb-1"
                                style={{ color: resumeData.style_config?.primary_color || '#000' }}
                             >
                                Profil
                             </h2>
                             <p className="text-sm leading-relaxed text-neutral-700">
                                {resumeData.professional_summary}
                             </p>
                          </section>
                        )}

                        <section>
                           <h2 
                              className="text-sm font-bold uppercase tracking-wider mb-4 border-b pb-1"
                              style={{ color: resumeData.style_config?.primary_color || '#000' }}
                           >
                              Expérience Professionnelle
                           </h2>
                           <div className="space-y-4">
                              {resumeData.experience?.length ? resumeData.experience.map((exp: ResumeExperience, i) => (
                                <div key={i}>
                                   <div className="flex justify-between items-baseline mb-1">
                                      <h3 className="font-bold text-neutral-900">{exp.position}</h3>
                                      <span className="text-xs text-neutral-500">{exp.start_date} - {exp.current ? 'Présent' : exp.end_date}</span>
                                   </div>
                                   <div className="text-sm font-medium text-neutral-600 mb-2">{exp.company}, {exp.location}</div>
                                   <p className="text-sm text-neutral-600">{exp.description}</p>
                                </div>
                              )) : (
                                <p className="text-sm italic text-neutral-400">Ajoutez vos expériences...</p>
                              )}
                           </div>
                        </section>
                     </div>

                     {/* Side Column */}
                     <div className="space-y-8">
                        <section>
                           <h2 
                              className="text-sm font-bold uppercase tracking-wider mb-4 border-b pb-1"
                              style={{ color: resumeData.style_config?.primary_color || '#000' }}
                           >
                              Compétences
                           </h2>
                           <div className="flex flex-wrap gap-2">
                              {resumeData.skills?.length ? resumeData.skills.map((skill: ResumeSkill, i) => (
                                 <span key={i} className="px-2 py-1 bg-neutral-100 rounded text-xs font-medium text-neutral-700">
                                    {skill.name}
                                 </span>
                              )) : (
                                 <p className="text-sm italic text-neutral-400">...</p>
                              )}
                           </div>
                        </section>

                        <section>
                           <h2 
                              className="text-sm font-bold uppercase tracking-wider mb-4 border-b pb-1"
                              style={{ color: resumeData.style_config?.primary_color || '#000' }}
                           >
                              Formation
                           </h2>
                           <div className="space-y-4">
                              {resumeData.education?.length ? resumeData.education.map((edu: ResumeEducation, i) => (
                                <div key={i}>
                                   <h3 className="font-bold text-sm text-neutral-900">{edu.degree}</h3>
                                   <div className="text-xs text-neutral-600">{edu.institution}</div>
                                   <div className="text-xs text-neutral-500">{edu.start_date} - {edu.end_date}</div>
                                </div>
                              )) : (
                                 <p className="text-sm italic text-neutral-400">...</p>
                              )}
                           </div>
                        </section>
                     </div>
                  </main>
               </div>
            </div>
         </div>
      </div>
    </div>
  );
}
