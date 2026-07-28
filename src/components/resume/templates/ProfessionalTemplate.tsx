/**
 * Template CV Professional
 * Design corporate moderne avec accent bleu
 * Sidebar gauche compacte, contenu principal aéré
 * Style: Business, sérieux, pour secteur corporate
 */

import {
  Resume,
  ResumeExperience,
  ResumeEducation,
  ResumeSkill,
  ResumeLanguage,
  ResumeCertification,
} from "../../../lib/supabase";
import { Mail, Phone, MapPin, Linkedin, Globe, Award } from "lucide-react";

interface ProfessionalTemplateProps {
  resume: Resume;
  scale?: number;
}

export function ProfessionalTemplate({ resume, scale = 0.5 }: ProfessionalTemplateProps) {
  const primaryColor = resume.style_config?.primary_color || "#0f172a";
  const accentColor = resume.style_config?.secondary_color || "#0ea5e9";
  const fontFamily = resume.style_config?.font_body || "Inter";
  const spacing = resume.style_config?.spacing || "normal";

  const spacingClass = {
    compact: "space-y-3",
    normal: "space-y-4",
    spacious: "space-y-6",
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
        <div className="flex">
          {/* Sidebar gauche compacte (25%) */}
          <div className="w-[25%] bg-neutral-900 text-white p-6">
            {/* Photo */}
            {resume.personal_info.photo && (
              <div className="mb-6">
                <img
                  src={resume.personal_info.photo}
                  alt="Profile"
                  className="w-full aspect-square object-cover rounded-lg shadow-lg"
                />
              </div>
            )}

            {/* Contact */}
            <div className="mb-8">
              <h2 className="text-sm font-bold mb-3 uppercase tracking-wider opacity-70">
                Contact
              </h2>
              <div className="space-y-3 text-xs">
                {resume.personal_info.email && (
                  <div className="flex items-start gap-2">
                    <Mail size={14} className="mt-0.5 flex-shrink-0 opacity-70" />
                    <span className="break-all">{resume.personal_info.email}</span>
                  </div>
                )}
                {resume.personal_info.phone && (
                  <div className="flex items-center gap-2">
                    <Phone size={14} className="flex-shrink-0 opacity-70" />
                    <span>{resume.personal_info.phone}</span>
                  </div>
                )}
                {resume.personal_info.city && (
                  <div className="flex items-start gap-2">
                    <MapPin size={14} className="mt-0.5 flex-shrink-0 opacity-70" />
                    <span>
                      {resume.personal_info.city}
                      {resume.personal_info.country && `, ${resume.personal_info.country}`}
                    </span>
                  </div>
                )}
                {resume.personal_info.linkedin && (
                  <div className="flex items-start gap-2">
                    <Linkedin size={14} className="mt-0.5 flex-shrink-0 opacity-70" />
                    <span className="break-all">LinkedIn</span>
                  </div>
                )}
                {resume.personal_info.website && (
                  <div className="flex items-start gap-2">
                    <Globe size={14} className="mt-0.5 flex-shrink-0 opacity-70" />
                    <span className="break-all">
                      {resume.personal_info.website.replace(/^https?:\/\//, "")}
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* Compétences */}
            {resume.skills && resume.skills.length > 0 && (
              <div className="mb-8">
                <h2 className="text-sm font-bold mb-3 uppercase tracking-wider opacity-70">
                  Compétences
                </h2>
                <div className="space-y-2">
                  {resume.skills.map((skill: ResumeSkill) => (
                    <div key={skill.id} className="text-xs">
                      <div className="font-medium mb-1">{skill.name}</div>
                      <div className="flex gap-0.5">
                        {[1, 2, 3, 4].map((level) => (
                          <div
                            key={level}
                            className="h-1 flex-1 rounded-full"
                            style={{
                              backgroundColor:
                                (skill.level === "expert" && level <= 4) ||
                                (skill.level === "advanced" && level <= 3) ||
                                (skill.level === "intermediate" && level <= 2) ||
                                (skill.level === "beginner" && level <= 1)
                                  ? accentColor
                                  : "rgba(255,255,255,0.2)",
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
                <h2 className="text-sm font-bold mb-3 uppercase tracking-wider opacity-70">
                  Langues
                </h2>
                <div className="space-y-2 text-xs">
                  {resume.languages.map((lang: ResumeLanguage) => (
                    <div key={lang.id}>
                      <div className="font-medium">{lang.name}</div>
                      <div className="text-[10px] opacity-70 capitalize">{lang.level}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Certifications */}
            {resume.certifications && resume.certifications.length > 0 && (
              <div>
                <h2 className="text-sm font-bold mb-3 uppercase tracking-wider opacity-70 flex items-center gap-2">
                  <Award size={14} />
                  Certifications
                </h2>
                <div className="space-y-3 text-xs">
                  {resume.certifications.map((cert: ResumeCertification) => (
                    <div key={cert.id}>
                      <div className="font-semibold">{cert.name}</div>
                      <div className="opacity-70 text-[10px]">{cert.issuer}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Contenu principal (75%) */}
          <div className="w-[75%] p-10">
            {/* En-tête */}
            <header className="mb-8 pb-6 border-b-4" style={{ borderColor: accentColor }}>
              <h1
                className="text-4xl font-bold mb-2 tracking-tight"
                style={{ color: primaryColor }}
              >
                {resume.personal_info.first_name || "Prénom"}{" "}
                {resume.personal_info.last_name || "Nom"}
              </h1>
              <div className="text-xl font-semibold" style={{ color: accentColor }}>
                {resume.title || "Titre professionnel"}
              </div>
            </header>

            {/* Profil */}
            {resume.professional_summary && (
              <section className="mb-8">
                <h2
                  className="text-lg font-bold mb-3 uppercase tracking-wider flex items-center gap-2"
                  style={{ color: primaryColor }}
                >
                  <div
                    className="w-1 h-5 rounded"
                    style={{ backgroundColor: accentColor }}
                  />
                  Profil Professionnel
                </h2>
                <p className="text-sm leading-relaxed text-neutral-700">
                  {resume.professional_summary}
                </p>
              </section>
            )}

            {/* Expérience */}
            {resume.experience && resume.experience.length > 0 && (
              <section className="mb-8">
                <h2
                  className="text-lg font-bold mb-4 uppercase tracking-wider flex items-center gap-2"
                  style={{ color: primaryColor }}
                >
                  <div
                    className="w-1 h-5 rounded"
                    style={{ backgroundColor: accentColor }}
                  />
                  Expérience Professionnelle
                </h2>
                <div className={spacingClass}>
                  {resume.experience.map((exp: ResumeExperience) => (
                    <div key={exp.id} className="relative pl-6">
                      {/* Ligne verticale */}
                      <div
                        className="absolute left-0 top-0 bottom-0 w-0.5"
                        style={{ backgroundColor: accentColor, opacity: 0.3 }}
                      />

                      {/* Dot */}
                      <div
                        className="absolute left-[-3px] top-1 w-2 h-2 rounded-full"
                        style={{ backgroundColor: accentColor }}
                      />

                      <div className="mb-1">
                        <div className="flex justify-between items-baseline mb-1">
                          <h3 className="text-base font-bold" style={{ color: primaryColor }}>
                            {exp.position}
                          </h3>
                          <span className="text-xs text-neutral-500 whitespace-nowrap ml-4">
                            {exp.start_date} - {exp.current ? "Présent" : exp.end_date}
                          </span>
                        </div>
                        <div className="text-sm font-semibold mb-1" style={{ color: accentColor }}>
                          {exp.company}
                          {exp.location && (
                            <span className="text-neutral-500 font-normal"> • {exp.location}</span>
                          )}
                        </div>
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
                  className="text-lg font-bold mb-4 uppercase tracking-wider flex items-center gap-2"
                  style={{ color: primaryColor }}
                >
                  <div
                    className="w-1 h-5 rounded"
                    style={{ backgroundColor: accentColor }}
                  />
                  Formation
                </h2>
                <div className="space-y-4">
                  {resume.education.map((edu: ResumeEducation) => (
                    <div key={edu.id} className="relative pl-6">
                      {/* Ligne verticale */}
                      <div
                        className="absolute left-0 top-0 bottom-0 w-0.5"
                        style={{ backgroundColor: accentColor, opacity: 0.3 }}
                      />

                      {/* Dot */}
                      <div
                        className="absolute left-[-3px] top-1 w-2 h-2 rounded-full"
                        style={{ backgroundColor: accentColor }}
                      />

                      <h3 className="text-base font-bold text-neutral-900">{edu.degree}</h3>
                      <div className="text-sm font-semibold" style={{ color: accentColor }}>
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
        </div>

        {/* Footer */}
        <div className="absolute bottom-4 right-8 text-xs text-neutral-400">
          Créé avec SnapFolioo
        </div>
      </div>
    </div>
  );
}
