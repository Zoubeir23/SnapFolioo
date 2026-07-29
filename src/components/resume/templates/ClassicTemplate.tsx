/**
 * Template CV Classique
 * Sidebar gauche avec photo et infos, contenu principal à droite
 * Style: Professionnel, sobre, ATS-friendly
 */

import {
  Resume,
  ResumeExperience,
  ResumeEducation,
  ResumeSkill,
  ResumeProject,
  ResumeLanguage,
  ResumeCertification,
} from "../../../lib/supabase";
import { Mail, Phone, MapPin, Linkedin, Globe, Calendar } from "lucide-react";

// project.url est un champ libre saisi par l'utilisateur ; n'accepter que
// des liens http(s) avant de l'utiliser comme href pour ecarter les schemas
// javascript:/data: (le CV est rendu sur des pages publiques indexables).
const isSafeExternalUrl = (url: string): boolean => /^https?:\/\//i.test(url);

interface ClassicTemplateProps {
  resume: Resume;
  scale?: number;
}

export function ClassicTemplate({ resume, scale = 0.5 }: ClassicTemplateProps) {
  const primaryColor = resume.style_config?.primary_color || "#2563eb";
  const fontFamily = resume.style_config?.font_body || "Inter";
  const spacing = resume.style_config?.spacing || "normal";

  const spacingClass = {
    compact: "space-y-3",
    normal: "space-y-4",
    spacious: "space-y-6",
  }[spacing];

  // Dimensions A4 en pixels (approximatif)
  const widthPx = 794; // 210mm
  const heightPx = 1123; // 297mm

  return (
    <div
      style={{
        width: widthPx * scale,
        height: heightPx * scale,
        overflow: "hidden",
      }}
    >
      <div
        className="bg-white shadow-2xl"
        style={{
          width: `${widthPx}px`,
          minHeight: `${heightPx}px`,
          transform: `scale(${scale})`,
          fontFamily,
          transformOrigin: "top left",
        }}
      >
        <div className="flex h-full">
          {/* Left Sidebar - 35% */}
          <div
            className="w-[35%] p-8 text-white flex flex-col"
            style={{ backgroundColor: primaryColor }}
          >
            {/* Photo */}
            {resume.personal_info.photo && (
              <div className="mb-6 flex justify-center">
                <img
                  src={resume.personal_info.photo}
                  alt="Profile"
                  className="w-32 h-32 rounded-full object-cover border-4 border-white/30 shadow-lg"
                />
              </div>
            )}

            {/* Contact Info */}
            <div className="mb-8">
              <h2 className="text-lg font-bold mb-4 uppercase tracking-wider border-b-2 border-white/30 pb-2">
                Contact
              </h2>
              <div className="space-y-3 text-sm">
                {resume.personal_info.email && (
                  <div className="flex items-start gap-2">
                    <Mail size={16} className="mt-0.5 flex-shrink-0" />
                    <span className="break-all">
                      {resume.personal_info.email}
                    </span>
                  </div>
                )}
                {resume.personal_info.phone && (
                  <div className="flex items-center gap-2">
                    <Phone size={16} className="flex-shrink-0" />
                    <span>{resume.personal_info.phone}</span>
                  </div>
                )}
                {resume.personal_info.city && (
                  <div className="flex items-start gap-2">
                    <MapPin size={16} className="mt-0.5 flex-shrink-0" />
                    <span>
                      {resume.personal_info.city}
                      {resume.personal_info.country &&
                        `, ${resume.personal_info.country}`}
                    </span>
                  </div>
                )}
                {resume.personal_info.linkedin && (
                  <div className="flex items-start gap-2">
                    <Linkedin size={16} className="mt-0.5 flex-shrink-0" />
                    <a
                      href={resume.personal_info.linkedin}
                      className="break-all hover:underline"
                    >
                      LinkedIn
                    </a>
                  </div>
                )}
                {resume.personal_info.website && (
                  <div className="flex items-start gap-2">
                    <Globe size={16} className="mt-0.5 flex-shrink-0" />
                    <a
                      href={resume.personal_info.website}
                      className="break-all hover:underline"
                    >
                      {resume.personal_info.website.replace(/^https?:\/\//, "")}
                    </a>
                  </div>
                )}
              </div>
            </div>

            {/* Skills */}
            {resume.skills && resume.skills.length > 0 && (
              <div className="mb-8">
                <h2 className="text-lg font-bold mb-4 uppercase tracking-wider border-b-2 border-white/30 pb-2">
                  Compétences
                </h2>
                <div className="space-y-3">
                  {resume.skills.map((skill: ResumeSkill) => (
                    <div key={skill.id}>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="font-medium">{skill.name}</span>
                      </div>
                      <div className="h-2 bg-white/20 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-white rounded-full transition-all"
                          style={{
                            width:
                              skill.level === "expert"
                                ? "100%"
                                : skill.level === "advanced"
                                ? "75%"
                                : skill.level === "intermediate"
                                ? "50%"
                                : "25%",
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Languages */}
            {resume.languages && resume.languages.length > 0 && (
              <div className="mb-8">
                <h2 className="text-lg font-bold mb-4 uppercase tracking-wider border-b-2 border-white/30 pb-2">
                  Langues
                </h2>
                <div className="space-y-2 text-sm">
                  {resume.languages.map((lang: ResumeLanguage) => (
                    <div key={lang.id} className="flex justify-between">
                      <span className="font-medium">{lang.name}</span>
                      <span className="opacity-80 capitalize">
                        {lang.level}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Certifications */}
            {resume.certifications && resume.certifications.length > 0 && (
              <div>
                <h2 className="text-lg font-bold mb-4 uppercase tracking-wider border-b-2 border-white/30 pb-2">
                  Certifications
                </h2>
                <div className="space-y-3 text-sm">
                  {resume.certifications.map((cert: ResumeCertification) => (
                    <div key={cert.id}>
                      <div className="font-semibold">{cert.name}</div>
                      <div className="opacity-80 text-xs">{cert.issuer}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Content - 65% */}
          <div className="w-[65%] p-8">
            {/* Header */}
            <header className="mb-8">
              <h1
                className="text-4xl font-bold mb-2 uppercase tracking-tight"
                style={{ color: primaryColor }}
              >
                {resume.personal_info.first_name || "Prénom"}{" "}
                {resume.personal_info.last_name || "Nom"}
              </h1>
              <div
                className="text-xl font-semibold mb-4 uppercase tracking-wide"
                style={{ color: primaryColor, opacity: 0.8 }}
              >
                {resume.title || "Titre du poste"}
              </div>
            </header>

            {/* Professional Summary */}
            {resume.professional_summary && (
              <section className={`mb-8 ${spacingClass}`}>
                <h2
                  className="text-lg font-bold mb-3 uppercase tracking-wider border-b-2 pb-2"
                  style={{ borderColor: primaryColor, color: primaryColor }}
                >
                  Profil
                </h2>
                <p className="text-sm leading-relaxed text-neutral-700">
                  {resume.professional_summary}
                </p>
              </section>
            )}

            {/* Experience */}
            {resume.experience && resume.experience.length > 0 && (
              <section className={`mb-8 ${spacingClass}`}>
                <h2
                  className="text-lg font-bold mb-4 uppercase tracking-wider border-b-2 pb-2"
                  style={{ borderColor: primaryColor, color: primaryColor }}
                >
                  Expérience Professionnelle
                </h2>
                <div className={spacingClass}>
                  {resume.experience.map((exp: ResumeExperience) => (
                    <div
                      key={exp.id}
                      className="relative pl-6 border-l-2"
                      style={{ borderColor: primaryColor }}
                    >
                      <div
                        className="absolute -left-[9px] top-1 w-4 h-4 rounded-full border-2 bg-white"
                        style={{ borderColor: primaryColor }}
                      />

                      <div className="mb-1">
                        <h3 className="text-base font-bold text-neutral-900">
                          {exp.position}
                        </h3>
                        <div className="flex items-center gap-2 text-sm text-neutral-600 font-medium">
                          <span>{exp.company}</span>
                          {exp.location && (
                            <>
                              <span>•</span>
                              <span>{exp.location}</span>
                            </>
                          )}
                        </div>
                        <div className="flex items-center gap-1 text-xs text-neutral-500 mt-1">
                          <Calendar size={12} />
                          <span>
                            {exp.start_date} -{" "}
                            {exp.current ? "Présent" : exp.end_date}
                          </span>
                        </div>
                      </div>

                      {exp.description && (
                        <p className="text-sm text-neutral-600 leading-relaxed mt-2">
                          {exp.description}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Education */}
            {resume.education && resume.education.length > 0 && (
              <section className={spacingClass}>
                <h2
                  className="text-lg font-bold mb-4 uppercase tracking-wider border-b-2 pb-2"
                  style={{ borderColor: primaryColor, color: primaryColor }}
                >
                  Formation
                </h2>
                <div className={spacingClass}>
                  {resume.education.map((edu: ResumeEducation) => (
                    <div
                      key={edu.id}
                      className="relative pl-6 border-l-2"
                      style={{ borderColor: primaryColor }}
                    >
                      <div
                        className="absolute -left-[9px] top-1 w-4 h-4 rounded-full border-2 bg-white"
                        style={{ borderColor: primaryColor }}
                      />

                      <h3 className="text-base font-bold text-neutral-900">
                        {edu.degree}
                      </h3>
                      <div className="text-sm text-neutral-600 font-medium">
                        {edu.institution}
                      </div>
                      {edu.location && (
                        <div className="text-xs text-neutral-500">
                          {edu.location}
                        </div>
                      )}
                      <div className="flex items-center gap-1 text-xs text-neutral-500 mt-1">
                        <Calendar size={12} />
                        <span>
                          {edu.start_date} - {edu.end_date}
                        </span>
                      </div>

                      {edu.description && (
                        <p className="text-sm text-neutral-600 mt-2">
                          {edu.description}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Projects */}
            {resume.projects && resume.projects.length > 0 && (
              <section className={spacingClass}>
                <h2
                  className="text-lg font-bold mb-4 uppercase tracking-wider border-b-2 pb-2"
                  style={{ borderColor: primaryColor, color: primaryColor }}
                >
                  Projets
                </h2>
                <div className={spacingClass}>
                  {resume.projects.map((project: ResumeProject) => (
                    <div
                      key={project.id}
                      className="relative pl-6 border-l-2"
                      style={{ borderColor: primaryColor }}
                    >
                      <div
                        className="absolute -left-[9px] top-1 w-4 h-4 rounded-full border-2 bg-white"
                        style={{ borderColor: primaryColor }}
                      />

                      <h3 className="text-base font-bold text-neutral-900">
                        {project.name}
                      </h3>
                      {project.url && isSafeExternalUrl(project.url) && (
                        <a href={project.url} className="text-sm text-blue-600 hover:underline block mb-1" target="_blank" rel="noopener noreferrer">
                          {project.url.replace(/^https?:\/\//, '')}
                        </a>
                      )}

                      {project.date && (
                        <div className="flex items-center gap-1 text-xs text-neutral-500 mt-1 mb-1">
                          <Calendar size={12} />
                          <span>{project.date}</span>
                        </div>
                      )}

                      {project.description && (
                        <p className="text-sm text-neutral-600 mt-1">
                          {project.description}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="absolute bottom-4 right-8 text-xs text-neutral-400">
          Créé avec SnapFolioo
        </div>
      </div>
    </div>
  );
}
