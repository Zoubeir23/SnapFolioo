/**
 * Template CV Executive
 * En-tête full-width avec photo ronde à gauche
 * Contenu en 2 colonnes avec accent sur l'expérience
 * Style: Luxe, raffiné, pour cadres supérieurs
 */

import {
  Resume,
  ResumeExperience,
  ResumeEducation,
  ResumeSkill,
  ResumeLanguage,
  ResumeCertification,
} from "../../../lib/supabase";
import { Mail, Phone, MapPin, Linkedin, Globe, Briefcase, GraduationCap } from "lucide-react";

interface ExecutiveTemplateProps {
  resume: Resume;
  scale?: number;
}

export function ExecutiveTemplate({ resume, scale = 0.5 }: ExecutiveTemplateProps) {
  const primaryColor = resume.style_config?.primary_color || "#1e3a8a";
  const secondaryColor = resume.style_config?.secondary_color || "#3b82f6";
  const fontFamily = resume.style_config?.font_body || "Inter";
  const spacing = resume.style_config?.spacing || "normal";

  const spacingClass = {
    compact: "space-y-2",
    normal: "space-y-3",
    spacious: "space-y-5",
  }[spacing];

  // Dimensions A4 en pixels
  const widthPx = 794;
  const heightPx = 1123;

  return (
    <div
      style={{
        width: widthPx * scale,
        height: heightPx * scale,
        overflow: "hidden",
      }}
    >
      <div
        className="bg-white shadow-2xl relative"
        style={{
          width: `${widthPx}px`,
          minHeight: `${heightPx}px`,
          transform: `scale(${scale})`,
          fontFamily,
          transformOrigin: "top left",
        }}
      >
        {/* En-tête luxueux full-width */}
        <div
          className="relative p-10"
          style={{
            background: `linear-gradient(135deg, ${primaryColor} 0%, ${secondaryColor} 100%)`,
            color: "white",
          }}
        >
          <div className="flex items-center gap-8">
            {/* Photo */}
            {resume.personal_info.photo && (
              <img
                src={resume.personal_info.photo}
                alt="Profile"
                className="w-36 h-36 rounded-full object-cover border-4 border-white/50 shadow-xl"
              />
            )}

            {/* Info principale */}
            <div className="flex-1">
              <h1 className="text-5xl font-bold mb-2 tracking-tight">
                {resume.personal_info.first_name || "Prénom"}{" "}
                {resume.personal_info.last_name || "Nom"}
              </h1>
              <div className="text-2xl font-light mb-4 opacity-90">
                {resume.title || "Titre professionnel"}
              </div>

              {/* Contact inline */}
              <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm opacity-90">
                {resume.personal_info.email && (
                  <div className="flex items-center gap-2">
                    <Mail size={14} />
                    <span>{resume.personal_info.email}</span>
                  </div>
                )}
                {resume.personal_info.phone && (
                  <div className="flex items-center gap-2">
                    <Phone size={14} />
                    <span>{resume.personal_info.phone}</span>
                  </div>
                )}
                {resume.personal_info.city && (
                  <div className="flex items-center gap-2">
                    <MapPin size={14} />
                    <span>
                      {resume.personal_info.city}
                      {resume.personal_info.country && `, ${resume.personal_info.country}`}
                    </span>
                  </div>
                )}
                {resume.personal_info.linkedin && (
                  <div className="flex items-center gap-2">
                    <Linkedin size={14} />
                    <span>LinkedIn</span>
                  </div>
                )}
                {resume.personal_info.website && (
                  <div className="flex items-center gap-2">
                    <Globe size={14} />
                    <span>{resume.personal_info.website.replace(/^https?:\/\//, "")}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Contenu principal */}
        <div className="flex">
          {/* Colonne principale (70%) */}
          <div className="w-[70%] p-8 pr-6">
            {/* Profil exécutif */}
            {resume.professional_summary && (
              <section className="mb-8">
                <h2
                  className="text-xl font-bold mb-4 pb-2 border-b-2 uppercase tracking-wide"
                  style={{ color: primaryColor, borderColor: primaryColor }}
                >
                  Profil Exécutif
                </h2>
                <p className="text-sm leading-relaxed text-neutral-700 italic">
                  {resume.professional_summary}
                </p>
              </section>
            )}

            {/* Expérience - Format chronologique détaillé */}
            {resume.experience && resume.experience.length > 0 && (
              <section className="mb-8">
                <h2
                  className="text-xl font-bold mb-4 pb-2 border-b-2 uppercase tracking-wide flex items-center gap-2"
                  style={{ color: primaryColor, borderColor: primaryColor }}
                >
                  <Briefcase size={20} />
                  Expérience Professionnelle
                </h2>
                <div className={spacingClass}>
                  {resume.experience.map((exp: ResumeExperience) => (
                    <div key={exp.id} className="mb-6">
                      <div className="flex justify-between items-baseline mb-1">
                        <h3 className="text-lg font-bold" style={{ color: primaryColor }}>
                          {exp.position}
                        </h3>
                        <span className="text-xs text-neutral-500 font-medium">
                          {exp.start_date} - {exp.current ? "Présent" : exp.end_date}
                        </span>
                      </div>
                      <div className="text-sm font-semibold text-neutral-600 mb-2">
                        {exp.company}
                        {exp.location && (
                          <span className="text-neutral-400 font-normal"> • {exp.location}</span>
                        )}
                      </div>
                      {exp.description && (
                        <p className="text-sm text-neutral-700 leading-relaxed">
                          {exp.description}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Formation */}
            {resume.education && resume.education.length > 0 && (
              <section>
                <h2
                  className="text-xl font-bold mb-4 pb-2 border-b-2 uppercase tracking-wide flex items-center gap-2"
                  style={{ color: primaryColor, borderColor: primaryColor }}
                >
                  <GraduationCap size={20} />
                  Formation
                </h2>
                <div className={spacingClass}>
                  {resume.education.map((edu: ResumeEducation) => (
                    <div key={edu.id} className="mb-4">
                      <h3 className="text-base font-bold text-neutral-900">{edu.degree}</h3>
                      <div className="text-sm text-neutral-600 font-medium">{edu.institution}</div>
                      <div className="text-xs text-neutral-500">
                        {edu.start_date} - {edu.end_date}
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>

          {/* Sidebar droite (30%) */}
          <div className="w-[30%] bg-neutral-50 p-8 pl-6">
            {/* Compétences */}
            {resume.skills && resume.skills.length > 0 && (
              <div className="mb-8">
                <h2
                  className="text-base font-bold mb-4 uppercase tracking-wider"
                  style={{ color: primaryColor }}
                >
                  Compétences Clés
                </h2>
                <div className="space-y-4">
                  {resume.skills.map((skill: ResumeSkill) => (
                    <div key={skill.id}>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="font-semibold text-neutral-700">{skill.name}</span>
                        <span className="text-neutral-500 capitalize text-[10px]">
                          {skill.level}
                        </span>
                      </div>
                      <div className="h-1.5 bg-neutral-200 rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full transition-all"
                          style={{
                            width:
                              skill.level === "expert"
                                ? "100%"
                                : skill.level === "advanced"
                                ? "75%"
                                : skill.level === "intermediate"
                                ? "50%"
                                : "25%",
                            backgroundColor: secondaryColor,
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Langues */}
            {resume.languages && resume.languages.length > 0 && (
              <div className="mb-8">
                <h2
                  className="text-base font-bold mb-4 uppercase tracking-wider"
                  style={{ color: primaryColor }}
                >
                  Langues
                </h2>
                <div className="space-y-2">
                  {resume.languages.map((lang: ResumeLanguage) => (
                    <div key={lang.id} className="flex justify-between text-sm">
                      <span className="font-medium text-neutral-700">{lang.name}</span>
                      <span className="text-neutral-500 text-xs capitalize">{lang.level}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Certifications */}
            {resume.certifications && resume.certifications.length > 0 && (
              <div>
                <h2
                  className="text-base font-bold mb-4 uppercase tracking-wider"
                  style={{ color: primaryColor }}
                >
                  Certifications
                </h2>
                <div className="space-y-3">
                  {resume.certifications.map((cert: ResumeCertification) => (
                    <div key={cert.id} className="text-xs">
                      <div className="font-bold text-neutral-700">{cert.name}</div>
                      <div className="text-neutral-500">{cert.issuer}</div>
                      {cert.date && (
                        <div className="text-neutral-400 text-[10px] mt-0.5">{cert.date}</div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 text-xs text-neutral-400">
          Créé avec SnapFolioo
        </div>
      </div>
    </div>
  );
}
