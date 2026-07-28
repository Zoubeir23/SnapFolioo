/**
 * Template CV Elegant
 * Design minimaliste avec beaucoup d'espace blanc
 * Typographie serif élégante pour les titres
 * Style: Sophistiqué, raffiné, pour profils artistiques/créatifs
 */

import {
  Resume,
  ResumeExperience,
  ResumeEducation,
  ResumeSkill,
  ResumeLanguage,
  ResumeCertification,
} from "../../../lib/supabase";
import { Mail, Phone, MapPin, Linkedin, Globe } from "lucide-react";

interface ElegantTemplateProps {
  resume: Resume;
  scale?: number;
}

export function ElegantTemplate({ resume, scale = 0.5 }: ElegantTemplateProps) {
  const primaryColor = resume.style_config?.primary_color || "#000000";
  const accentColor = resume.style_config?.secondary_color || "#8b5cf6";
  const fontFamily = resume.style_config?.font_body || "Inter";
  const spacing = resume.style_config?.spacing || "spacious";

  const spacingClass = {
    compact: "space-y-4",
    normal: "space-y-6",
    spacious: "space-y-8",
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
        <div className="px-16 py-12">
          {/* En-tête centré élégant */}
          <header className="text-center mb-12 pb-8 border-b border-neutral-200">
            {/* Photo circulaire centrée */}
            {resume.personal_info.photo && (
              <img
                src={resume.personal_info.photo}
                alt="Profile"
                className="w-28 h-28 rounded-full object-cover mx-auto mb-6 border-2 border-neutral-100 shadow-md"
              />
            )}

            <h1
              className="text-5xl font-serif font-bold mb-3 tracking-tight"
              style={{ color: primaryColor, fontFamily: "Playfair Display, serif" }}
            >
              {resume.personal_info.first_name || "Prénom"}{" "}
              {resume.personal_info.last_name || "Nom"}
            </h1>

            <div className="text-lg font-light mb-6 tracking-wide" style={{ color: accentColor }}>
              {resume.title || "Titre professionnel"}
            </div>

            {/* Contact en ligne */}
            <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-xs text-neutral-600">
              {resume.personal_info.email && (
                <div className="flex items-center gap-1.5">
                  <Mail size={12} />
                  <span>{resume.personal_info.email}</span>
                </div>
              )}
              {resume.personal_info.phone && (
                <div className="flex items-center gap-1.5">
                  <Phone size={12} />
                  <span>{resume.personal_info.phone}</span>
                </div>
              )}
              {resume.personal_info.city && (
                <div className="flex items-center gap-1.5">
                  <MapPin size={12} />
                  <span>
                    {resume.personal_info.city}
                    {resume.personal_info.country && `, ${resume.personal_info.country}`}
                  </span>
                </div>
              )}
              {resume.personal_info.linkedin && (
                <div className="flex items-center gap-1.5">
                  <Linkedin size={12} />
                  <span>LinkedIn</span>
                </div>
              )}
              {resume.personal_info.website && (
                <div className="flex items-center gap-1.5">
                  <Globe size={12} />
                  <span>{resume.personal_info.website.replace(/^https?:\/\//, "")}</span>
                </div>
              )}
            </div>
          </header>

          {/* Profil */}
          {resume.professional_summary && (
            <section className="mb-10 text-center max-w-2xl mx-auto">
              <p className="text-sm leading-loose text-neutral-700 italic">
                "{resume.professional_summary}"
              </p>
            </section>
          )}

          {/* Layout 2 colonnes */}
          <div className="grid grid-cols-3 gap-10">
            {/* Colonne principale (2/3) */}
            <div className="col-span-2">
              {/* Expérience */}
              {resume.experience && resume.experience.length > 0 && (
                <section className="mb-10">
                  <h2
                    className="text-2xl font-serif font-bold mb-6 tracking-tight"
                    style={{ color: primaryColor, fontFamily: "Playfair Display, serif" }}
                  >
                    Expérience
                  </h2>
                  <div className={spacingClass}>
                    {resume.experience.map((exp: ResumeExperience) => (
                      <div key={exp.id}>
                        <div className="flex justify-between items-baseline mb-2">
                          <h3 className="text-base font-bold text-neutral-900">
                            {exp.position}
                          </h3>
                          <span className="text-xs text-neutral-500 whitespace-nowrap ml-4">
                            {exp.start_date} - {exp.current ? "Présent" : exp.end_date}
                          </span>
                        </div>
                        <div className="text-sm font-semibold mb-2" style={{ color: accentColor }}>
                          {exp.company}
                          {exp.location && (
                            <span className="text-neutral-400 font-normal text-xs">
                              {" "}
                              • {exp.location}
                            </span>
                          )}
                        </div>
                        {exp.description && (
                          <p className="text-sm text-neutral-600 leading-relaxed">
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
                    className="text-2xl font-serif font-bold mb-6 tracking-tight"
                    style={{ color: primaryColor, fontFamily: "Playfair Display, serif" }}
                  >
                    Formation
                  </h2>
                  <div className="space-y-4">
                    {resume.education.map((edu: ResumeEducation) => (
                      <div key={edu.id}>
                        <h3 className="text-base font-bold text-neutral-900">{edu.degree}</h3>
                        <div className="text-sm" style={{ color: accentColor }}>
                          {edu.institution}
                        </div>
                        <div className="text-xs text-neutral-500">
                          {edu.start_date} - {edu.end_date}
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              )}
            </div>

            {/* Sidebar (1/3) */}
            <div className="col-span-1">
              {/* Compétences */}
              {resume.skills && resume.skills.length > 0 && (
                <div className="mb-8">
                  <h2
                    className="text-xl font-serif font-bold mb-4 tracking-tight"
                    style={{ color: primaryColor, fontFamily: "Playfair Display, serif" }}
                  >
                    Compétences
                  </h2>
                  <div className="space-y-3">
                    {resume.skills.map((skill: ResumeSkill) => (
                      <div key={skill.id}>
                        <div className="text-sm font-medium text-neutral-700 mb-1">
                          {skill.name}
                        </div>
                        <div className="flex gap-1">
                          {[1, 2, 3, 4, 5].map((level) => (
                            <div
                              key={level}
                              className="h-1 w-full rounded-full"
                              style={{
                                backgroundColor:
                                  (skill.level === "expert" && level <= 5) ||
                                  (skill.level === "advanced" && level <= 4) ||
                                  (skill.level === "intermediate" && level <= 3) ||
                                  (skill.level === "beginner" && level <= 2)
                                    ? accentColor
                                    : "#e5e7eb",
                              }}
                            />
                          ))}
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
                    className="text-xl font-serif font-bold mb-4 tracking-tight"
                    style={{ color: primaryColor, fontFamily: "Playfair Display, serif" }}
                  >
                    Langues
                  </h2>
                  <div className="space-y-2">
                    {resume.languages.map((lang: ResumeLanguage) => (
                      <div key={lang.id} className="text-sm">
                        <div className="font-semibold text-neutral-700">{lang.name}</div>
                        <div className="text-xs text-neutral-500 capitalize">{lang.level}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Certifications */}
              {resume.certifications && resume.certifications.length > 0 && (
                <div>
                  <h2
                    className="text-xl font-serif font-bold mb-4 tracking-tight"
                    style={{ color: primaryColor, fontFamily: "Playfair Display, serif" }}
                  >
                    Certifications
                  </h2>
                  <div className="space-y-3">
                    {resume.certifications.map((cert: ResumeCertification) => (
                      <div key={cert.id} className="text-xs">
                        <div className="font-bold text-neutral-700">{cert.name}</div>
                        <div className="text-neutral-500">{cert.issuer}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 text-xs text-neutral-300">
          Créé avec SnapFolioo
        </div>
      </div>
    </div>
  );
}
