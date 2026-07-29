/**
 * Template CV Créatif
 * Layout asymétrique avec sections colorées
 * Style: Audacieux, créatif, pour métiers artistiques/design
 */

import {
  Resume,
  ResumeExperience,
  ResumeEducation,
  ResumeSkill,
  ResumeLanguage,
  ResumeCertification,
} from "../../../lib/supabase";
import {
  Mail,
  Phone,
  MapPin,
  Linkedin,
  Globe,
  Sparkles,
  Star,
} from "lucide-react";

interface CreativeTemplateProps {
  resume: Resume;
  scale?: number;
}

export function CreativeTemplate({
  resume,
  scale = 0.5,
}: CreativeTemplateProps) {
  const primaryColor = resume.style_config?.primary_color || "#ec4899";
  const fontFamily = resume.style_config?.font_body || "Poppins";

  // Generate complementary colors
  const secondaryColor = adjustColor(primaryColor, 30);
  const accentColor = adjustColor(primaryColor, -30);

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
        {/* Decorative Circles */}
        <div
          className="absolute -top-32 -right-32 w-96 h-96 rounded-full opacity-10"
          style={{ backgroundColor: primaryColor }}
        />
        <div
          className="absolute top-1/3 -left-20 w-64 h-64 rounded-full opacity-5"
          style={{ backgroundColor: secondaryColor }}
        />

        {/* Creative Header */}
        <div
          className="relative z-10 px-12 py-10 text-white"
          style={{
            background: `linear-gradient(135deg, ${primaryColor} 0%, ${secondaryColor} 100%)`,
          }}
        >
          <div className="flex items-center gap-8">
            {resume.personal_info.photo && (
              <div className="relative">
                <div
                  className="absolute inset-0 rounded-full blur-2xl opacity-50"
                  style={{ backgroundColor: accentColor }}
                />
                <img
                  src={resume.personal_info.photo}
                  alt="Profile"
                  className="relative w-36 h-36 rounded-full object-cover border-4 border-white shadow-2xl"
                />
              </div>
            )}

            <div className="flex-1">
              <h1 className="text-5xl font-bold mb-2 tracking-tight">
                {resume.personal_info.first_name || "Prénom"}{" "}
                {resume.personal_info.last_name || "Nom"}
              </h1>
              <div className="text-2xl font-light mb-4 opacity-90">
                {resume.title || "Titre du poste"}
              </div>

              {/* Contact Pills */}
              <div className="flex flex-wrap gap-2 mt-4">
                {resume.personal_info.email && (
                  <div className="flex items-center gap-1.5 px-3 py-1.5 bg-white/20 backdrop-blur-sm rounded-full text-sm">
                    <Mail size={14} />
                    <span>{resume.personal_info.email}</span>
                  </div>
                )}
                {resume.personal_info.phone && (
                  <div className="flex items-center gap-1.5 px-3 py-1.5 bg-white/20 backdrop-blur-sm rounded-full text-sm">
                    <Phone size={14} />
                    <span>{resume.personal_info.phone}</span>
                  </div>
                )}
                {resume.personal_info.city && (
                  <div className="flex items-center gap-1.5 px-3 py-1.5 bg-white/20 backdrop-blur-sm rounded-full text-sm">
                    <MapPin size={14} />
                    <span>{resume.personal_info.city}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="relative z-10 p-12">
          <div className="grid grid-cols-3 gap-8">
            {/* Left Column - 2/3 */}
            <div className="col-span-2 space-y-8">
              {/* Professional Summary */}
              {resume.professional_summary && (
                <section>
                  <div className="flex items-center gap-3 mb-4">
                    <div
                      className="w-1 h-8 rounded-full"
                      style={{ backgroundColor: primaryColor }}
                    />
                    <h2
                      className="text-2xl font-bold"
                      style={{ color: primaryColor }}
                    >
                      À Propos
                    </h2>
                  </div>
                  <p className="text-sm leading-relaxed text-neutral-700 pl-7">
                    {resume.professional_summary}
                  </p>
                </section>
              )}

              {/* Experience */}
              {resume.experience && resume.experience.length > 0 && (
                <section>
                  <div className="flex items-center gap-3 mb-5">
                    <div
                      className="w-1 h-8 rounded-full"
                      style={{ backgroundColor: primaryColor }}
                    />
                    <h2
                      className="text-2xl font-bold"
                      style={{ color: primaryColor }}
                    >
                      Expérience
                    </h2>
                  </div>

                  <div className="space-y-6 pl-7">
                    {resume.experience.map((exp: ResumeExperience, index) => (
                      <div key={exp.id} className="relative">
                        {/* Connection Line */}
                        {index !== resume.experience!.length - 1 && (
                          <div
                            className="absolute left-[-20px] top-8 w-0.5 h-full opacity-20"
                            style={{ backgroundColor: primaryColor }}
                          />
                        )}

                        {/* Timeline Dot */}
                        <div
                          className="absolute left-[-28px] top-2 w-4 h-4 rounded-full border-4 border-white shadow-lg"
                          style={{ backgroundColor: primaryColor }}
                        />

                        <div
                          className="p-5 rounded-xl"
                          style={{
                            background: `linear-gradient(135deg, ${primaryColor}05 0%, transparent 100%)`,
                          }}
                        >
                          <div className="flex justify-between items-start mb-2">
                            <h3 className="text-lg font-bold text-neutral-900">
                              {exp.position}
                            </h3>
                            <span
                              className="text-xs font-bold px-3 py-1 rounded-full"
                              style={{
                                backgroundColor: primaryColor,
                                color: "white",
                              }}
                            >
                              {exp.start_date.split("-")[0]} -{" "}
                              {exp.current ? "Now" : (exp.end_date?.split("-")[0] ?? "")}
                            </span>
                          </div>

                          <div
                            className="text-sm font-semibold mb-1"
                            style={{ color: primaryColor }}
                          >
                            {exp.company}
                          </div>

                          {exp.location && (
                            <div className="text-xs text-neutral-500 mb-3">
                              {exp.location}
                            </div>
                          )}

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
                  <div className="flex items-center gap-3 mb-5">
                    <div
                      className="w-1 h-8 rounded-full"
                      style={{ backgroundColor: primaryColor }}
                    />
                    <h2
                      className="text-2xl font-bold"
                      style={{ color: primaryColor }}
                    >
                      Formation
                    </h2>
                  </div>

                  <div className="space-y-4 pl-7">
                    {resume.education.map((edu: ResumeEducation) => (
                      <div
                        key={edu.id}
                        className="p-4 rounded-lg border-l-4"
                        style={{
                          borderColor: primaryColor,
                          backgroundColor: `${primaryColor}05`,
                        }}
                      >
                        <h3 className="text-base font-bold text-neutral-900">
                          {edu.degree}
                        </h3>
                        <div
                          className="text-sm font-semibold"
                          style={{ color: primaryColor }}
                        >
                          {edu.institution}
                        </div>
                        <div className="text-xs text-neutral-500 mt-1">
                          {edu.start_date} - {edu.end_date}
                        </div>

                        {edu.description && (
                          <p className="text-sm text-neutral-600 mt-2 leading-relaxed">
                            {edu.description}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </section>
              )}
            </div>

            {/* Right Column - 1/3 */}
            <div className="space-y-8">
              {/* Skills */}
              {resume.skills && resume.skills.length > 0 && (
                <section>
                  <div className="flex items-center gap-2 mb-4">
                    <Sparkles size={20} style={{ color: primaryColor }} />
                    <h3
                      className="text-lg font-bold"
                      style={{ color: primaryColor }}
                    >
                      Compétences
                    </h3>
                  </div>

                  <div className="space-y-4">
                    {resume.skills.map((skill: ResumeSkill) => (
                      <div key={skill.id}>
                        <div className="flex justify-between text-sm mb-1.5">
                          <span className="font-semibold text-neutral-700">
                            {skill.name}
                          </span>
                          <div className="flex gap-0.5">
                            {[1, 2, 3, 4, 5].map((i) => (
                              <Star
                                key={i}
                                size={12}
                                className={
                                  i <= getLevelStars(skill.level)
                                    ? "fill-current"
                                    : ""
                                }
                                style={{ color: primaryColor }}
                              />
                            ))}
                          </div>
                        </div>
                        <div className="h-1.5 bg-neutral-200 rounded-full overflow-hidden">
                          <div
                            className="h-full rounded-full transition-all"
                            style={{
                              backgroundColor: primaryColor,
                              width: `${
                                (getLevelStars(skill.level) / 5) * 100
                              }%`,
                            }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* Languages */}
              {resume.languages && resume.languages.length > 0 && (
                <section>
                  <h3
                    className="text-lg font-bold mb-4"
                    style={{ color: primaryColor }}
                  >
                    Langues
                  </h3>

                  <div className="space-y-3">
                    {resume.languages.map((lang: ResumeLanguage) => (
                      <div
                        key={lang.id}
                        className="p-3 rounded-lg"
                        style={{ backgroundColor: `${primaryColor}10` }}
                      >
                        <div className="font-semibold text-neutral-900 text-sm">
                          {lang.name}
                        </div>
                        <div
                          className="text-xs capitalize mt-1"
                          style={{ color: primaryColor }}
                        >
                          {lang.level}
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* Links */}
              {(resume.personal_info.linkedin ||
                resume.personal_info.website) && (
                <section>
                  <h3
                    className="text-lg font-bold mb-4"
                    style={{ color: primaryColor }}
                  >
                    Liens
                  </h3>

                  <div className="space-y-2">
                    {resume.personal_info.linkedin && (
                      <a
                        href={resume.personal_info.linkedin}
                        className="flex items-center gap-2 text-sm p-2 rounded-lg hover:shadow-sm transition-shadow"
                        style={{
                          backgroundColor: `${primaryColor}10`,
                          color: primaryColor,
                        }}
                      >
                        <Linkedin size={16} />
                        <span className="font-medium">LinkedIn</span>
                      </a>
                    )}
                    {resume.personal_info.website && (
                      <a
                        href={resume.personal_info.website}
                        className="flex items-center gap-2 text-sm p-2 rounded-lg hover:shadow-sm transition-shadow"
                        style={{
                          backgroundColor: `${primaryColor}10`,
                          color: primaryColor,
                        }}
                      >
                        <Globe size={16} />
                        <span className="font-medium">Portfolio</span>
                      </a>
                    )}
                  </div>
                </section>
              )}

              {/* Certifications */}
              {resume.certifications && resume.certifications.length > 0 && (
                <section>
                  <h3
                    className="text-lg font-bold mb-4"
                    style={{ color: primaryColor }}
                  >
                    Certifications
                  </h3>

                  <div className="space-y-3">
                    {resume.certifications.map((cert: ResumeCertification) => (
                      <div
                        key={cert.id}
                        className="p-3 rounded-lg border"
                        style={{ borderColor: `${primaryColor}30` }}
                      >
                        <div className="text-sm font-bold text-neutral-900">
                          {cert.name}
                        </div>
                        <div className="text-xs text-neutral-600 mt-1">
                          {cert.issuer}
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              )}
            </div>
          </div>
        </div>

        {/* Footer Wave */}
        <div
          className="absolute bottom-0 left-0 right-0 h-2"
          style={{
            background: `linear-gradient(90deg, ${primaryColor} 0%, ${secondaryColor} 50%, ${accentColor} 100%)`,
          }}
        />
      </div>
    </div>
  );
}

// Helper functions
function adjustColor(color: string, amount: number): string {
  const hex = color.replace('#', '');
  if (!/^[0-9a-fA-F]{6}$/.test(hex)) {
    return color;
  }

  const clamp = (value: number) => Math.min(255, Math.max(0, value));
  const channel = (start: number) => clamp(parseInt(hex.slice(start, start + 2), 16) + amount)
    .toString(16)
    .padStart(2, '0');

  return `#${channel(0)}${channel(2)}${channel(4)}`;
}

function getLevelStars(level: string | number | undefined): number {
  if (typeof level === 'number') {
    return level;
  }

  const levelMap: Record<string, number> = {
    beginner: 2,
    intermediate: 3,
    advanced: 4,
    expert: 5,
  };
  return levelMap[level ?? ''] || 3;
}
