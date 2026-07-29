/**
 * Template CV Moderne
 * Design contemporain avec sidebar droite colorée
 * Style: Élégant, moderne, visuellement attrayant
 */

import {
  Resume,
  ResumeExperience,
  ResumeEducation,
  ResumeSkill,
  ResumeLanguage,
  ResumeCertification,
  ResumeProject,
} from "../../../lib/supabase";
import {
  Mail,
  Phone,
  MapPin,
  Linkedin,
  Globe,
  Briefcase,
  GraduationCap,
} from "lucide-react";

interface ModernTemplateProps {
  resume: Resume;
  scale?: number;
}

export function ModernTemplate({ resume, scale = 0.5 }: ModernTemplateProps) {
  const primaryColor = resume.style_config?.primary_color || "#7c3aed";
  const fontFamily = resume.style_config?.font_body || "Inter";
  const spacing = resume.style_config?.spacing || "normal";

  const spacingClass = {
    compact: "space-y-2",
    normal: "space-y-3",
    spacious: "space-y-5",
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
        className="bg-white shadow-2xl relative overflow-hidden"
        style={{
          width: `${widthPx}px`,
          minHeight: `${heightPx}px`,
          transform: `scale(${scale})`,
          fontFamily,
          transformOrigin: "top left",
        }}
      >
        {/* Decorative Header Background */}
        <div
          className="absolute top-0 right-0 w-[40%] h-64 opacity-10"
          style={{
            background: `linear-gradient(135deg, ${primaryColor} 0%, transparent 100%)`,
          }}
        />

        <div className="flex h-full relative z-10">
          {/* Left Content - 60% */}
          <div className="w-[60%] p-10">
            {/* Header with Photo */}
            <header className="mb-8">
              <div className="flex items-start gap-6 mb-6">
                {resume.personal_info.photo && (
                  <img
                    src={resume.personal_info.photo}
                    alt="Profile"
                    className="w-28 h-28 rounded-2xl object-cover shadow-lg"
                    style={{
                      border: `3px solid ${primaryColor}`,
                    }}
                  />
                )}
                <div className="flex-1">
                  <h1
                    className="text-4xl font-bold mb-2"
                    style={{ color: primaryColor }}
                  >
                    {resume.personal_info.first_name || "Prénom"}{" "}
                    {resume.personal_info.last_name || "Nom"}
                  </h1>
                  <div className="text-xl font-medium text-neutral-600 mb-3">
                    {resume.title || "Titre du poste"}
                  </div>

                  {/* Contact Quick Info */}
                  <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-neutral-500">
                    {resume.personal_info.email && (
                      <div className="flex items-center gap-1">
                        <Mail size={14} />
                        <span>{resume.personal_info.email}</span>
                      </div>
                    )}
                    {resume.personal_info.phone && (
                      <div className="flex items-center gap-1">
                        <Phone size={14} />
                        <span>{resume.personal_info.phone}</span>
                      </div>
                    )}
                    {resume.personal_info.city && (
                      <div className="flex items-center gap-1">
                        <MapPin size={14} />
                        <span>{resume.personal_info.city}</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </header>

            {/* Professional Summary */}
            {resume.professional_summary && (
              <section className="mb-8">
                <h2
                  className="text-lg font-bold mb-3 pb-2 border-b-2"
                  style={{ color: primaryColor, borderColor: primaryColor }}
                >
                  À Propos
                </h2>
                <p className="text-sm leading-relaxed text-neutral-700">
                  {resume.professional_summary}
                </p>
              </section>
            )}

            {/* Experience */}
            {resume.experience && resume.experience.length > 0 && (
              <section className="mb-8">
                <h2
                  className="text-lg font-bold mb-4 pb-2 border-b-2 flex items-center gap-2"
                  style={{ color: primaryColor, borderColor: primaryColor }}
                >
                  <Briefcase size={20} />
                  Expérience Professionnelle
                </h2>
                <div className={spacingClass}>
                  {resume.experience.map((exp: ResumeExperience, index) => (
                    <div key={exp.id} className="relative">
                      {/* Timeline dot */}
                      {index === 0 && (
                        <div
                          className="absolute -left-[22px] top-2 w-3 h-3 rounded-full"
                          style={{ backgroundColor: primaryColor }}
                        />
                      )}

                      <div className="bg-neutral-50 p-4 rounded-lg hover:shadow-sm transition-shadow">
                        <div className="flex justify-between items-start mb-2">
                          <div className="flex-1">
                            <h3 className="text-base font-bold text-neutral-900">
                              {exp.position}
                            </h3>
                            <div
                              className="text-sm font-medium"
                              style={{ color: primaryColor }}
                            >
                              {exp.company}
                              {exp.location && ` • ${exp.location}`}
                            </div>
                          </div>
                          <div
                            className="text-xs font-semibold px-3 py-1 rounded-full whitespace-nowrap"
                            style={{
                              backgroundColor: `${primaryColor}15`,
                              color: primaryColor,
                            }}
                          >
                            {exp.start_date} -{" "}
                            {exp.current ? "Présent" : exp.end_date}
                          </div>
                        </div>

                        {exp.description && (
                          <p className="text-sm text-neutral-600 leading-relaxed">
                            {exp.description}
                          </p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Education */}
            {resume.education && resume.education.length > 0 && (
              <section>
                <h2
                  className="text-lg font-bold mb-4 pb-2 border-b-2 flex items-center gap-2"
                  style={{ color: primaryColor, borderColor: primaryColor }}
                >
                  <GraduationCap size={20} />
                  Formation
                </h2>
                <div className={spacingClass}>
                  {resume.education.map((edu: ResumeEducation) => (
                    <div key={edu.id} className="bg-neutral-50 p-4 rounded-lg">
                      <h3 className="text-base font-bold text-neutral-900">
                        {edu.degree}
                      </h3>
                      <div
                        className="text-sm font-medium"
                        style={{ color: primaryColor }}
                      >
                        {edu.institution}
                      </div>
                      <div className="text-xs text-neutral-500 mt-1">
                        {edu.start_date} - {edu.end_date}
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
          </div>

          {/* Right Sidebar - 40% */}
          <div className="w-[40%] bg-gradient-to-b from-neutral-50 to-white p-8 border-l border-neutral-200">
            {/* Links Section */}
            {(resume.personal_info.linkedin ||
              resume.personal_info.website) && (
              <div className="mb-8">
                <h3 className="text-sm font-bold uppercase tracking-wider text-neutral-500 mb-3">
                  Liens
                </h3>
                <div className="space-y-2">
                  {resume.personal_info.linkedin && (
                    <a
                      href={resume.personal_info.linkedin}
                      className="flex items-center gap-2 text-sm hover:underline"
                      style={{ color: primaryColor }}
                    >
                      <Linkedin size={16} />
                      <span>LinkedIn</span>
                    </a>
                  )}
                  {resume.personal_info.website && (
                    <a
                      href={resume.personal_info.website}
                      className="flex items-center gap-2 text-sm hover:underline"
                      style={{ color: primaryColor }}
                    >
                      <Globe size={16} />
                      <span>Portfolio</span>
                    </a>
                  )}
                </div>
              </div>
            )}

            {/* Skills */}
            {resume.skills && resume.skills.length > 0 && (
              <div className="mb-8">
                <h3 className="text-sm font-bold uppercase tracking-wider text-neutral-500 mb-3">
                  Compétences
                </h3>
                <div className="flex flex-wrap gap-2">
                  {resume.skills.map((skill: ResumeSkill) => (
                    <span
                      key={skill.id}
                      className="px-3 py-1.5 rounded-full text-xs font-medium"
                      style={{
                        backgroundColor: `${primaryColor}15`,
                        color: primaryColor,
                      }}
                    >
                      {skill.name}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Languages */}
            {resume.languages && resume.languages.length > 0 && (
              <div className="mb-8">
                <h3 className="text-sm font-bold uppercase tracking-wider text-neutral-500 mb-3">
                  Langues
                </h3>
                <div className="space-y-3">
                  {resume.languages.map((lang: ResumeLanguage) => (
                    <div key={lang.id}>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="font-medium text-neutral-700">
                          {lang.name}
                        </span>
                        <span className="text-xs text-neutral-500 capitalize">
                          {lang.level}
                        </span>
                      </div>
                      <div className="h-1.5 bg-neutral-200 rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full"
                          style={{
                            backgroundColor: primaryColor,
                            width:
                              lang.level === "native"
                                ? "100%"
                                : lang.level === "fluent"
                                ? "85%"
                                : lang.level === "intermediate"
                                ? "60%"
                                : "35%",
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Certifications */}
            {resume.certifications && resume.certifications.length > 0 && (
              <div>
                <h3 className="text-sm font-bold uppercase tracking-wider text-neutral-500 mb-3">
                  Certifications
                </h3>
                <div className="space-y-3">
                  {resume.certifications.map((cert: ResumeCertification) => (
                    <div
                      key={cert.id}
                      className="border-l-2 pl-3"
                      style={{ borderColor: primaryColor }}
                    >
                      <div className="text-sm font-semibold text-neutral-900">
                        {cert.name}
                      </div>
                      <div className="text-xs text-neutral-600">
                        {cert.issuer}
                      </div>
                      {cert.date && (
                        <div className="text-xs text-neutral-500 mt-1">
                          {cert.date}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Projects */}
            {resume.projects && resume.projects.length > 0 && (
              <div className="mt-8">
                <h3 className="text-sm font-bold uppercase tracking-wider text-neutral-500 mb-3">
                  Projets
                </h3>
                <div className="space-y-3">
                  {resume.projects.map((project: ResumeProject) => (
                    <div key={project.id}>
                      <div className="text-sm font-semibold text-neutral-900">
                        {project.name}
                      </div>
                      <p className="text-xs text-neutral-600 mt-1 leading-relaxed">
                        {project.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div
          className="absolute bottom-0 left-0 right-0 h-1"
          style={{
            background: `linear-gradient(90deg, ${primaryColor} 0%, ${primaryColor}80 100%)`,
          }}
        />
      </div>
    </div>
  );
}
