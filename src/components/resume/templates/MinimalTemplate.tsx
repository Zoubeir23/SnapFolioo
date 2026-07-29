/**
 * Template CV Minimaliste
 * Design ultra-épuré, focus sur le contenu
 * Style: Clean, moderne, scannable, ATS-optimized
 */

import {
  Resume,
  ResumeExperience,
  ResumeEducation,
  ResumeSkill,
  ResumeLanguage,
  ResumeCertification,
} from "../../../lib/supabase";

interface MinimalTemplateProps {
  resume: Resume;
  scale?: number;
}

export function MinimalTemplate({ resume, scale = 0.5 }: MinimalTemplateProps) {
  const primaryColor = resume.style_config?.primary_color || "#000000";
  const fontFamily = resume.style_config?.font_body || "Inter";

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
        <div className="p-16">
          {/* Header */}
          <header className="mb-12 pb-8 border-b-2 border-neutral-900">
            <h1
              className="text-5xl font-bold mb-3 tracking-tight"
              style={{ color: primaryColor }}
            >
              {resume.personal_info.first_name || "Prénom"}{" "}
              {resume.personal_info.last_name || "Nom"}
            </h1>

            <div className="text-xl font-medium text-neutral-600 mb-6">
              {resume.title || "Titre du poste"}
            </div>

            {/* Contact Line */}
            <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-neutral-600">
              {resume.personal_info.email && (
                <span>{resume.personal_info.email}</span>
              )}
              {resume.personal_info.phone && (
                <span>{resume.personal_info.phone}</span>
              )}
              {resume.personal_info.city && (
                <span>
                  {resume.personal_info.city}
                  {resume.personal_info.country &&
                    `, ${resume.personal_info.country}`}
                </span>
              )}
              {resume.personal_info.linkedin && (
                <a
                  href={resume.personal_info.linkedin}
                  className="hover:underline"
                >
                  LinkedIn
                </a>
              )}
              {resume.personal_info.website && (
                <a
                  href={resume.personal_info.website}
                  className="hover:underline"
                >
                  {resume.personal_info.website.replace(/^https?:\/\//, "")}
                </a>
              )}
            </div>
          </header>

          {/* Professional Summary */}
          {resume.professional_summary && (
            <section className="mb-10">
              <p className="text-sm leading-relaxed text-neutral-700">
                {resume.professional_summary}
              </p>
            </section>
          )}

          {/* Experience */}
          {resume.experience && resume.experience.length > 0 && (
            <section className="mb-10">
              <h2
                className="text-xl font-bold mb-6 uppercase tracking-wide"
                style={{ color: primaryColor }}
              >
                Expérience Professionnelle
              </h2>

              <div className="space-y-6">
                {resume.experience.map((exp: ResumeExperience) => (
                  <div key={exp.id}>
                    <div className="flex justify-between items-baseline mb-1">
                      <h3 className="text-lg font-bold text-neutral-900">
                        {exp.position}
                      </h3>
                      <span className="text-sm text-neutral-500 whitespace-nowrap ml-4">
                        {exp.start_date} —{" "}
                        {exp.current ? "Present" : exp.end_date}
                      </span>
                    </div>

                    <div className="text-base font-medium text-neutral-700 mb-2">
                      {exp.company}
                      {exp.location && ` · ${exp.location}`}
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

          {/* Education */}
          {resume.education && resume.education.length > 0 && (
            <section className="mb-10">
              <h2
                className="text-xl font-bold mb-6 uppercase tracking-wide"
                style={{ color: primaryColor }}
              >
                Formation
              </h2>

              <div className="space-y-4">
                {resume.education.map((edu: ResumeEducation) => (
                  <div key={edu.id}>
                    <div className="flex justify-between items-baseline mb-1">
                      <h3 className="text-lg font-bold text-neutral-900">
                        {edu.degree}
                      </h3>
                      <span className="text-sm text-neutral-500 whitespace-nowrap ml-4">
                        {edu.start_date} — {edu.end_date}
                      </span>
                    </div>

                    <div className="text-base font-medium text-neutral-700">
                      {edu.institution}
                      {edu.location && ` · ${edu.location}`}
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

          {/* Skills & Languages in two columns */}
          <div className="grid grid-cols-2 gap-12">
            {/* Skills */}
            {resume.skills && resume.skills.length > 0 && (
              <section>
                <h2
                  className="text-xl font-bold mb-4 uppercase tracking-wide"
                  style={{ color: primaryColor }}
                >
                  Compétences
                </h2>

                <div className="flex flex-wrap gap-x-4 gap-y-2">
                  {resume.skills.map((skill: ResumeSkill, index) => (
                    <span key={skill.id} className="text-sm text-neutral-700">
                      {skill.name}
                      {index < resume.skills!.length - 1 && " ·"}
                    </span>
                  ))}
                </div>
              </section>
            )}

            {/* Languages */}
            {resume.languages && resume.languages.length > 0 && (
              <section>
                <h2
                  className="text-xl font-bold mb-4 uppercase tracking-wide"
                  style={{ color: primaryColor }}
                >
                  Langues
                </h2>

                <div className="space-y-1">
                  {resume.languages.map((lang: ResumeLanguage) => (
                    <div key={lang.id} className="text-sm text-neutral-700">
                      <span className="font-medium">{lang.name}</span> ·{" "}
                      <span className="capitalize">{lang.level}</span>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>

          {/* Certifications */}
          {resume.certifications && resume.certifications.length > 0 && (
            <section className="mt-10">
              <h2
                className="text-xl font-bold mb-4 uppercase tracking-wide"
                style={{ color: primaryColor }}
              >
                Certifications
              </h2>

              <div className="space-y-2">
                {resume.certifications.map((cert: ResumeCertification) => (
                  <div key={cert.id} className="text-sm">
                    <span className="font-semibold text-neutral-900">
                      {cert.name}
                    </span>
                    {" · "}
                    <span className="text-neutral-600">{cert.issuer}</span>
                    {cert.date && (
                      <>
                        {" · "}
                        <span className="text-neutral-500">{cert.date}</span>
                      </>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}
