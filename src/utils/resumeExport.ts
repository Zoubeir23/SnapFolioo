/**
 * Utilitaires pour exporter les CV en différents formats
 */

import {
  Resume,
  ResumeSkill,
  ResumeLanguage,
  ResumeCertification,
  ResumeExperience,
  ResumeEducation,
} from '../lib/supabase';
import { logger } from '../lib/logger';
import { escapeHtml, safeUrl } from './htmlEscape';

/**
 * Génère le HTML du CV pour l'export PDF en fonction du template choisi
 */
export function generateResumeHTML(resume: Resume): string {
  const templateId = resume.style_config?.template || resume.template_id || 'classic';

  // Rediriger vers le générateur spécifique au template
  switch (templateId) {
    case 'classic':
    case 'corporate-professional':
      return generateClassicTemplateHTML(resume);
    case 'modern':
    case 'modern-colored':
      return generateModernTemplateHTML(resume);
    case 'creative':
      return generateCreativeTemplateHTML(resume);
    case 'minimal':
    case 'minimalist-elegant':
      return generateMinimalTemplateHTML(resume);
    case 'executive':
      return generateExecutiveTemplateHTML(resume);
    case 'elegant':
      return generateElegantTemplateHTML(resume);
    case 'professional':
      return generateProfessionalTemplateHTML(resume);
    default:
      return generateClassicTemplateHTML(resume);
  }
}

/**
 * Génère le HTML pour le template Classic
 * Correspond exactement au composant ClassicTemplate.tsx
 */
function generateClassicTemplateHTML(resume: Resume): string {
  const primaryColor = resume.style_config?.primary_color || '#2563eb';
  const fontFamily = resume.style_config?.font_body || 'Inter, system-ui, sans-serif';
  const spacing = resume.style_config?.spacing || 'normal';

  const spacingPx = {
    compact: '12px',
    normal: '16px',
    spacious: '24px',
  }[spacing];

  return `
<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapeHtml(resume.title)} - ${escapeHtml(resume.personal_info.first_name)} ${escapeHtml(resume.personal_info.last_name)}</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Playfair+Display:wght@700&display=swap" rel="stylesheet">
  <style>
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }

    body {
      font-family: ${fontFamily};
      background: white;
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }

    .page {
      width: 210mm;
      height: 297mm;
      background: white;
      display: flex;
      page-break-after: always;
      ${resume.style_config?.one_page_mode ? 'overflow: hidden;' : ''}
    }

    /* Sidebar gauche - 35% */
    .sidebar {
      width: 35%;
      background-color: ${primaryColor};
      color: white;
      padding: 32px;
      display: flex;
      flex-direction: column;
    }

    .profile-photo {
      width: 128px;
      height: 128px;
      border-radius: 50%;
      object-fit: cover;
      border: 4px solid rgba(255, 255, 255, 0.3);
      box-shadow: 0 10px 15px rgba(0, 0, 0, 0.1);
      margin: 0 auto 24px;
      display: block;
    }

    .sidebar-section {
      margin-bottom: 32px;
    }

    .sidebar-title {
      font-size: 14pt;
      font-weight: 700;
      margin-bottom: 16px;
      text-transform: uppercase;
      letter-spacing: 1.5px;
      border-bottom: 2px solid rgba(255, 255, 255, 0.3);
      padding-bottom: 8px;
    }

    .contact-item {
      display: flex;
      align-items: flex-start;
      gap: 8px;
      margin-bottom: 12px;
      font-size: 11pt;
    }

    .contact-icon {
      width: 16px;
      height: 16px;
      flex-shrink: 0;
      margin-top: 2px;
    }

    .skill-item {
      margin-bottom: 12px;
    }

    .skill-name {
      font-size: 11pt;
      font-weight: 500;
      margin-bottom: 4px;
    }

    .skill-bar-bg {
      height: 8px;
      background: rgba(255, 255, 255, 0.2);
      border-radius: 4px;
      overflow: hidden;
    }

    .skill-bar-fill {
      height: 100%;
      background: white;
      border-radius: 4px;
      transition: width 0.3s;
    }

    .language-item {
      display: flex;
      justify-content: space-between;
      margin-bottom: 8px;
      font-size: 11pt;
    }

    .language-level {
      opacity: 0.8;
      text-transform: capitalize;
    }

    .cert-item {
      margin-bottom: 12px;
      font-size: 11pt;
    }

    .cert-name {
      font-weight: 600;
    }

    .cert-issuer {
      opacity: 0.8;
      font-size: 9pt;
    }

    /* Contenu principal - 65% */
    .main-content {
      width: 65%;
      padding: 32px;
      display: flex;
      flex-direction: column;
    }

    .header-name {
      font-size: 32pt;
      font-weight: 700;
      color: ${primaryColor};
      text-transform: uppercase;
      letter-spacing: -0.5px;
      margin-bottom: 8px;
      line-height: 1.1;
    }

    .header-title {
      font-size: 16pt;
      font-weight: 600;
      color: ${primaryColor};
      opacity: 0.8;
      text-transform: uppercase;
      letter-spacing: 1.5px;
      margin-bottom: 32px;
    }

    .section {
      margin-bottom: ${spacingPx};
    }

    .section-title {
      font-size: 14pt;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 1.5px;
      color: ${primaryColor};
      border-bottom: 2px solid ${primaryColor};
      padding-bottom: 8px;
      margin-bottom: 16px;
    }

    .summary-text {
      font-size: 11pt;
      line-height: 1.7;
      color: #404040;
    }

    .timeline-item {
      position: relative;
      padding-left: 24px;
      border-left: 2px solid ${primaryColor};
      margin-bottom: ${spacingPx};
    }

    .timeline-dot {
      position: absolute;
      left: -9px;
      top: 4px;
      width: 16px;
      height: 16px;
      border-radius: 50%;
      border: 2px solid ${primaryColor};
      background: white;
    }

    .timeline-position {
      font-size: 12pt;
      font-weight: 700;
      color: #1a1a1a;
      margin-bottom: 4px;
    }

    .timeline-company {
      font-size: 11pt;
      font-weight: 500;
      color: #525252;
      margin-bottom: 4px;
    }

    .timeline-date {
      font-size: 9pt;
      color: #737373;
      margin-bottom: 8px;
      display: flex;
      align-items: center;
      gap: 4px;
    }

    .timeline-description {
      font-size: 10pt;
      color: #525252;
      line-height: 1.6;
    }

    /* footer removed for clean exports (no watermark) */

    @media print {
      body {
        background: white;
      }

      .page {
        margin: 0;
        box-shadow: none;
        page-break-after: always;
      }

      .timeline-item,
      .skill-item,
      .cert-item {
        page-break-inside: avoid;
      }
    }
  </style>
</head>
<body>
  <div class="page">
    <!-- Sidebar gauche -->
    <div class="sidebar">
      ${resume.personal_info.photo ? `
        <img src="${safeUrl(resume.personal_info.photo)}" alt="Photo de profil" class="profile-photo" />
      ` : ''}

      <!-- Contact -->
      <div class="sidebar-section">
        <h2 class="sidebar-title">Contact</h2>
        ${resume.personal_info.email ? `
          <div class="contact-item">
            <span class="contact-icon">✉</span>
            <span>${escapeHtml(resume.personal_info.email)}</span>
          </div>
        ` : ''}
        ${resume.personal_info.phone ? `
          <div class="contact-item">
            <span class="contact-icon">📞</span>
            <span>${escapeHtml(resume.personal_info.phone)}</span>
          </div>
        ` : ''}
        ${resume.personal_info.city ? `
          <div class="contact-item">
            <span class="contact-icon">📍</span>
            <span>${escapeHtml(resume.personal_info.city)}${resume.personal_info.country ? `, ${escapeHtml(resume.personal_info.country)}` : ''}</span>
          </div>
        ` : ''}
        ${resume.personal_info.linkedin ? `
          <div class="contact-item">
            <span class="contact-icon">🔗</span>
            <span>LinkedIn</span>
          </div>
        ` : ''}
        ${resume.personal_info.website ? `
          <div class="contact-item">
            <span class="contact-icon">🌐</span>
            <span>${escapeHtml(resume.personal_info.website.replace(/^https?:\/\//, ''))}</span>
          </div>
        ` : ''}
      </div>

      <!-- Compétences -->
      ${resume.skills && resume.skills.length > 0 ? `
        <div class="sidebar-section">
          <h2 class="sidebar-title">Compétences</h2>
          ${resume.skills.map((skill: ResumeSkill) => {
            const level = skill.level === 'expert' ? '100%' :
                         skill.level === 'advanced' ? '75%' :
                         skill.level === 'intermediate' ? '50%' : '25%';
            return `
              <div class="skill-item">
                <div class="skill-name">${escapeHtml(skill.name)}</div>
                <div class="skill-bar-bg">
                  <div class="skill-bar-fill" style="width: ${level}"></div>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      ` : ''}

      <!-- Langues -->
      ${resume.languages && resume.languages.length > 0 ? `
        <div class="sidebar-section">
          <h2 class="sidebar-title">Langues</h2>
          ${resume.languages.map((lang: ResumeLanguage) => `
            <div class="language-item">
              <span class="language-name">${escapeHtml(lang.name || lang.language)}</span>
              <span class="language-level">${escapeHtml(lang.level)}</span>
            </div>
          `).join('')}
        </div>
      ` : ''}

      <!-- Certifications -->
      ${resume.certifications && resume.certifications.length > 0 ? `
        <div class="sidebar-section">
          <h2 class="sidebar-title">Certifications</h2>
          ${resume.certifications.map((cert: ResumeCertification) => `
            <div class="cert-item">
              <div class="cert-name">${escapeHtml(cert.name)}</div>
              <div class="cert-issuer">${escapeHtml(cert.issuer)}</div>
            </div>
          `).join('')}
        </div>
      ` : ''}
    </div>

    <!-- Contenu principal -->
    <div class="main-content">
      <!-- En-tête -->
      <header>
        <h1 class="header-name">
          ${escapeHtml(resume.personal_info.first_name || 'Prénom')} ${escapeHtml(resume.personal_info.last_name || 'Nom')}
        </h1>
        <div class="header-title">${escapeHtml(resume.title || 'Titre du poste')}</div>
      </header>

      <!-- Profil -->
      ${resume.professional_summary ? `
        <section class="section">
          <h2 class="section-title">Profil</h2>
          <p class="summary-text">${escapeHtml(resume.professional_summary)}</p>
        </section>
      ` : ''}

      <!-- Expérience -->
      ${resume.experience && resume.experience.length > 0 ? `
        <section class="section">
          <h2 class="section-title">Expérience Professionnelle</h2>
          ${resume.experience.map((exp: ResumeExperience) => `
            <div class="timeline-item">
              <div class="timeline-dot"></div>
              <h3 class="timeline-position">${escapeHtml(exp.position)}</h3>
              <div class="timeline-company">${escapeHtml(exp.company)}${exp.location ? `, ${escapeHtml(exp.location)}` : ''}</div>
              <div class="timeline-date">
                📅 ${escapeHtml(exp.start_date)} - ${exp.current ? 'Présent' : escapeHtml(exp.end_date)}
              </div>
              ${exp.description ? `<p class="timeline-description">${escapeHtml(exp.description)}</p>` : ''}
            </div>
          `).join('')}
        </section>
      ` : ''}

      <!-- Formation -->
      ${resume.education && resume.education.length > 0 ? `
        <section class="section">
          <h2 class="section-title">Formation</h2>
          ${resume.education.map((edu: ResumeEducation) => `
            <div class="timeline-item">
              <div class="timeline-dot"></div>
              <h3 class="timeline-position">${escapeHtml(edu.degree)}</h3>
              <div class="timeline-company">${escapeHtml(edu.institution)}</div>
              <div class="timeline-date">
                📅 ${escapeHtml(edu.start_date)} - ${escapeHtml(edu.end_date)}
              </div>
              ${edu.description ? `<p class="timeline-description">${escapeHtml(edu.description)}</p>` : ''}
            </div>
          `).join('')}
        </section>
      ` : ''}

      <!-- Branding/footer removed for clean exported PDF -->
    </div>
  </div>
</body>
</html>
  `.trim();
}

function generateModernTemplateHTML(resume: Resume): string {
  const primaryColor = resume.style_config?.primary_color || '#0ea5e9';
  const fontFamily = resume.style_config?.font_body || 'Poppins, system-ui, sans-serif';

  return `
<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8">
  <title>${escapeHtml(resume.title)} - ${escapeHtml(resume.personal_info.first_name)} ${escapeHtml(resume.personal_info.last_name)}</title>
  <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap" rel="stylesheet">
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: ${fontFamily}; background: white; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
    .page { width: 210mm; min-height: 297mm; background: white; padding: 40px 48px; }
    .header { display: flex; align-items: center; gap: 24px; margin-bottom: 32px; }
    .header-photo { width: 100px; height: 100px; border-radius: 20px; object-fit: cover; }
    .header-name { font-size: 28pt; font-weight: 700; color: #111827; margin-bottom: 4px; }
    .header-title { font-size: 13pt; font-weight: 500; color: ${primaryColor}; margin-bottom: 8px; }
    .header-contact { display: flex; flex-wrap: wrap; gap: 16px; font-size: 9.5pt; color: #6b7280; }
    .section { margin-bottom: 24px; }
    .section-title { font-size: 12pt; font-weight: 700; color: white; background: ${primaryColor}; display: inline-block; padding: 4px 14px; border-radius: 999px; margin-bottom: 14px; }
    .summary { font-size: 10.5pt; line-height: 1.7; color: #374151; }
    .exp-item, .edu-item { margin-bottom: 16px; padding-left: 16px; border-left: 3px solid ${primaryColor}; }
    .exp-position { font-size: 12pt; font-weight: 700; color: #111827; }
    .exp-company { font-size: 10.5pt; font-weight: 600; color: ${primaryColor}; margin-bottom: 2px; }
    .exp-date { font-size: 9pt; color: #9ca3af; margin-bottom: 6px; }
    .exp-description { font-size: 10pt; color: #4b5563; line-height: 1.6; }
    .tags { display: flex; flex-wrap: wrap; gap: 8px; }
    .tag { font-size: 9.5pt; font-weight: 600; color: ${primaryColor}; background: color-mix(in srgb, ${primaryColor} 12%, white); padding: 6px 14px; border-radius: 999px; }
    .two-col { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; }
    .lang-item, .cert-item { font-size: 10pt; margin-bottom: 8px; }
    .lang-name, .cert-name { font-weight: 600; color: #111827; }
    .lang-level, .cert-issuer { font-size: 9pt; color: #6b7280; }
    @media print { .page { margin: 0; page-break-after: always; } }
  </style>
</head>
<body>
  <div class="page">
    <div class="header">
      ${resume.personal_info.photo ? `<img src="${safeUrl(resume.personal_info.photo)}" alt="Photo" class="header-photo" />` : ''}
      <div>
        <h1 class="header-name">${escapeHtml(resume.personal_info.first_name || 'Prénom')} ${escapeHtml(resume.personal_info.last_name || 'Nom')}</h1>
        <div class="header-title">${escapeHtml(resume.title || 'Titre professionnel')}</div>
        <div class="header-contact">
          ${resume.personal_info.email ? `<span>✉ ${escapeHtml(resume.personal_info.email)}</span>` : ''}
          ${resume.personal_info.phone ? `<span>📞 ${escapeHtml(resume.personal_info.phone)}</span>` : ''}
          ${resume.personal_info.city ? `<span>📍 ${escapeHtml(resume.personal_info.city)}</span>` : ''}
        </div>
      </div>
    </div>

    ${resume.professional_summary ? `
      <div class="section">
        <div class="section-title">Profil</div>
        <p class="summary">${escapeHtml(resume.professional_summary)}</p>
      </div>
    ` : ''}

    ${resume.experience && resume.experience.length > 0 ? `
      <div class="section">
        <div class="section-title">Expérience</div>
        ${resume.experience.map((exp: ResumeExperience) => `
          <div class="exp-item">
            <div class="exp-position">${escapeHtml(exp.position)}</div>
            <div class="exp-company">${escapeHtml(exp.company)}${exp.location ? ` • ${escapeHtml(exp.location)}` : ''}</div>
            <div class="exp-date">${escapeHtml(exp.start_date)} - ${exp.current ? 'Présent' : escapeHtml(exp.end_date)}</div>
            ${exp.description ? `<div class="exp-description">${escapeHtml(exp.description)}</div>` : ''}
          </div>
        `).join('')}
      </div>
    ` : ''}

    <div class="two-col">
      <div>
        ${resume.education && resume.education.length > 0 ? `
          <div class="section">
            <div class="section-title">Formation</div>
            ${resume.education.map((edu: ResumeEducation) => `
              <div class="edu-item">
                <div class="exp-position">${escapeHtml(edu.degree)}</div>
                <div class="exp-company">${escapeHtml(edu.institution)}</div>
                <div class="exp-date">${escapeHtml(edu.start_date)} - ${escapeHtml(edu.end_date)}</div>
              </div>
            `).join('')}
          </div>
        ` : ''}

        ${resume.languages && resume.languages.length > 0 ? `
          <div class="section">
            <div class="section-title">Langues</div>
            ${resume.languages.map((lang: ResumeLanguage) => `
              <div class="lang-item">
                <span class="lang-name">${escapeHtml(lang.name || lang.language)}</span>
                <span class="lang-level"> — ${escapeHtml(lang.level)}</span>
              </div>
            `).join('')}
          </div>
        ` : ''}
      </div>
      <div>
        ${resume.skills && resume.skills.length > 0 ? `
          <div class="section">
            <div class="section-title">Compétences</div>
            <div class="tags">
              ${resume.skills.map((skill: ResumeSkill) => `<span class="tag">${escapeHtml(skill.name)}</span>`).join('')}
            </div>
          </div>
        ` : ''}

        ${resume.certifications && resume.certifications.length > 0 ? `
          <div class="section">
            <div class="section-title">Certifications</div>
            ${resume.certifications.map((cert: ResumeCertification) => `
              <div class="cert-item">
                <div class="cert-name">${escapeHtml(cert.name)}</div>
                <div class="cert-issuer">${escapeHtml(cert.issuer)}</div>
              </div>
            `).join('')}
          </div>
        ` : ''}
      </div>
    </div>
  </div>
</body>
</html>
  `.trim();
}

function generateCreativeTemplateHTML(resume: Resume): string {
  const primaryColor = resume.style_config?.primary_color || '#ec4899';
  const fontFamily = resume.style_config?.font_body || 'Poppins, system-ui, sans-serif';

  return `
<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8">
  <title>${escapeHtml(resume.title)} - ${escapeHtml(resume.personal_info.first_name)} ${escapeHtml(resume.personal_info.last_name)}</title>
  <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800&display=swap" rel="stylesheet">
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: ${fontFamily}; background: white; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
    .page { width: 210mm; min-height: 297mm; background: white; }
    .header { background: linear-gradient(135deg, ${primaryColor} 0%, #a855f7 100%); color: white; padding: 40px 48px; display: flex; align-items: center; gap: 24px; }
    .header-photo { width: 120px; height: 120px; border-radius: 50%; object-fit: cover; border: 4px solid white; box-shadow: 0 10px 25px rgba(0,0,0,0.25); }
    .header-name { font-size: 30pt; font-weight: 800; margin-bottom: 4px; }
    .header-title { font-size: 14pt; font-weight: 300; margin-bottom: 10px; opacity: 0.95; }
    .header-contact { display: flex; flex-wrap: wrap; gap: 10px; }
    .pill { font-size: 9pt; background: rgba(255,255,255,0.2); padding: 4px 12px; border-radius: 999px; }
    .content { padding: 32px 48px; }
    .section { margin-bottom: 24px; }
    .section-title { font-size: 14pt; font-weight: 700; color: ${primaryColor}; margin-bottom: 12px; border-bottom: 3px solid ${primaryColor}; display: inline-block; padding-bottom: 4px; }
    .summary { font-size: 10.5pt; line-height: 1.7; color: #374151; }
    .exp-item { position: relative; padding-left: 20px; margin-bottom: 18px; }
    .exp-item::before { content: ''; position: absolute; left: 0; top: 4px; width: 10px; height: 10px; border-radius: 50%; background: ${primaryColor}; }
    .exp-position { font-size: 12pt; font-weight: 700; color: #111827; }
    .exp-company { font-size: 10.5pt; font-weight: 600; color: #6b7280; margin-bottom: 2px; }
    .exp-date { font-size: 9pt; color: #9ca3af; margin-bottom: 6px; }
    .exp-description { font-size: 10pt; color: #4b5563; line-height: 1.6; }
    .tags { display: flex; flex-wrap: wrap; gap: 8px; }
    .tag { font-size: 9.5pt; font-weight: 600; color: white; background: ${primaryColor}; padding: 6px 14px; border-radius: 999px; }
    .two-col { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; }
    .lang-item, .cert-item { font-size: 10pt; margin-bottom: 8px; }
    .lang-name, .cert-name { font-weight: 600; color: #111827; }
    .lang-level, .cert-issuer { font-size: 9pt; color: #6b7280; }
    @media print { .page { margin: 0; page-break-after: always; } }
  </style>
</head>
<body>
  <div class="page">
    <div class="header">
      ${resume.personal_info.photo ? `<img src="${safeUrl(resume.personal_info.photo)}" alt="Photo" class="header-photo" />` : ''}
      <div>
        <h1 class="header-name">${escapeHtml(resume.personal_info.first_name || 'Prénom')} ${escapeHtml(resume.personal_info.last_name || 'Nom')}</h1>
        <div class="header-title">${escapeHtml(resume.title || 'Titre professionnel')}</div>
        <div class="header-contact">
          ${resume.personal_info.email ? `<span class="pill">✉ ${escapeHtml(resume.personal_info.email)}</span>` : ''}
          ${resume.personal_info.phone ? `<span class="pill">📞 ${escapeHtml(resume.personal_info.phone)}</span>` : ''}
          ${resume.personal_info.city ? `<span class="pill">📍 ${escapeHtml(resume.personal_info.city)}</span>` : ''}
        </div>
      </div>
    </div>

    <div class="content">
      ${resume.professional_summary ? `
        <div class="section">
          <div class="section-title">À propos</div>
          <p class="summary">${escapeHtml(resume.professional_summary)}</p>
        </div>
      ` : ''}

      ${resume.experience && resume.experience.length > 0 ? `
        <div class="section">
          <div class="section-title">Expérience</div>
          ${resume.experience.map((exp: ResumeExperience) => `
            <div class="exp-item">
              <div class="exp-position">${escapeHtml(exp.position)}</div>
              <div class="exp-company">${escapeHtml(exp.company)}${exp.location ? ` • ${escapeHtml(exp.location)}` : ''}</div>
              <div class="exp-date">${escapeHtml(exp.start_date)} - ${exp.current ? 'Présent' : escapeHtml(exp.end_date)}</div>
              ${exp.description ? `<div class="exp-description">${escapeHtml(exp.description)}</div>` : ''}
            </div>
          `).join('')}
        </div>
      ` : ''}

      <div class="two-col">
        <div>
          ${resume.education && resume.education.length > 0 ? `
            <div class="section">
              <div class="section-title">Formation</div>
              ${resume.education.map((edu: ResumeEducation) => `
                <div class="exp-item">
                  <div class="exp-position">${escapeHtml(edu.degree)}</div>
                  <div class="exp-company">${escapeHtml(edu.institution)}</div>
                  <div class="exp-date">${escapeHtml(edu.start_date)} - ${escapeHtml(edu.end_date)}</div>
                </div>
              `).join('')}
            </div>
          ` : ''}
        </div>
        <div>
          ${resume.skills && resume.skills.length > 0 ? `
            <div class="section">
              <div class="section-title">Compétences</div>
              <div class="tags">
                ${resume.skills.map((skill: ResumeSkill) => `<span class="tag">${escapeHtml(skill.name)}</span>`).join('')}
              </div>
            </div>
          ` : ''}

          ${resume.languages && resume.languages.length > 0 ? `
            <div class="section">
              <div class="section-title">Langues</div>
              ${resume.languages.map((lang: ResumeLanguage) => `
                <div class="lang-item">
                  <span class="lang-name">${escapeHtml(lang.name || lang.language)}</span>
                  <span class="lang-level"> — ${escapeHtml(lang.level)}</span>
                </div>
              `).join('')}
            </div>
          ` : ''}

          ${resume.certifications && resume.certifications.length > 0 ? `
            <div class="section">
              <div class="section-title">Certifications</div>
              ${resume.certifications.map((cert: ResumeCertification) => `
                <div class="cert-item">
                  <div class="cert-name">${escapeHtml(cert.name)}</div>
                  <div class="cert-issuer">${escapeHtml(cert.issuer)}</div>
                </div>
              `).join('')}
            </div>
          ` : ''}
        </div>
      </div>
    </div>
  </div>
</body>
</html>
  `.trim();
}

function generateMinimalTemplateHTML(resume: Resume): string {
  const fontFamily = resume.style_config?.font_body || 'Helvetica, Arial, sans-serif';

  return `
<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8">
  <title>${escapeHtml(resume.title)} - ${escapeHtml(resume.personal_info.first_name)} ${escapeHtml(resume.personal_info.last_name)}</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: ${fontFamily}; background: white; color: #1a1a1a; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
    .page { width: 210mm; min-height: 297mm; background: white; padding: 56px 64px; }
    .header { margin-bottom: 40px; }
    .header-name { font-size: 26pt; font-weight: 300; letter-spacing: 2px; text-transform: uppercase; margin-bottom: 6px; }
    .header-title { font-size: 11pt; color: #6b7280; letter-spacing: 1px; margin-bottom: 14px; }
    .header-contact { display: flex; flex-wrap: wrap; gap: 20px; font-size: 9pt; color: #6b7280; }
    .divider { border: none; border-top: 1px solid #e5e7eb; margin: 28px 0; }
    .section-title { font-size: 9.5pt; font-weight: 700; letter-spacing: 2px; text-transform: uppercase; color: #1a1a1a; margin-bottom: 16px; }
    .summary { font-size: 10.5pt; line-height: 1.8; color: #374151; }
    .exp-item, .edu-item { margin-bottom: 20px; }
    .exp-header { display: flex; justify-content: space-between; margin-bottom: 4px; }
    .exp-position { font-size: 11.5pt; font-weight: 600; }
    .exp-date { font-size: 9pt; color: #9ca3af; }
    .exp-company { font-size: 10pt; color: #6b7280; margin-bottom: 6px; }
    .exp-description { font-size: 9.5pt; color: #4b5563; line-height: 1.6; }
    .skills-list { font-size: 10pt; color: #374151; line-height: 2; }
    .lang-item, .cert-item { font-size: 10pt; color: #374151; margin-bottom: 6px; }
    .lang-level, .cert-issuer { color: #9ca3af; }
    @media print { .page { margin: 0; page-break-after: always; } }
  </style>
</head>
<body>
  <div class="page">
    <div class="header">
      <h1 class="header-name">${escapeHtml(resume.personal_info.first_name || 'Prénom')} ${escapeHtml(resume.personal_info.last_name || 'Nom')}</h1>
      <div class="header-title">${escapeHtml(resume.title || 'Titre professionnel')}</div>
      <div class="header-contact">
        ${resume.personal_info.email ? `<span>${escapeHtml(resume.personal_info.email)}</span>` : ''}
        ${resume.personal_info.phone ? `<span>${escapeHtml(resume.personal_info.phone)}</span>` : ''}
        ${resume.personal_info.city ? `<span>${escapeHtml(resume.personal_info.city)}</span>` : ''}
      </div>
    </div>
    <hr class="divider" />

    ${resume.professional_summary ? `
      <div>
        <div class="section-title">Profil</div>
        <p class="summary">${escapeHtml(resume.professional_summary)}</p>
      </div>
      <hr class="divider" />
    ` : ''}

    ${resume.experience && resume.experience.length > 0 ? `
      <div>
        <div class="section-title">Expérience</div>
        ${resume.experience.map((exp: ResumeExperience) => `
          <div class="exp-item">
            <div class="exp-header">
              <div class="exp-position">${escapeHtml(exp.position)}</div>
              <div class="exp-date">${escapeHtml(exp.start_date)} - ${exp.current ? 'Présent' : escapeHtml(exp.end_date)}</div>
            </div>
            <div class="exp-company">${escapeHtml(exp.company)}${exp.location ? `, ${escapeHtml(exp.location)}` : ''}</div>
            ${exp.description ? `<div class="exp-description">${escapeHtml(exp.description)}</div>` : ''}
          </div>
        `).join('')}
      </div>
      <hr class="divider" />
    ` : ''}

    ${resume.education && resume.education.length > 0 ? `
      <div>
        <div class="section-title">Formation</div>
        ${resume.education.map((edu: ResumeEducation) => `
          <div class="edu-item">
            <div class="exp-header">
              <div class="exp-position">${escapeHtml(edu.degree)}</div>
              <div class="exp-date">${escapeHtml(edu.start_date)} - ${escapeHtml(edu.end_date)}</div>
            </div>
            <div class="exp-company">${escapeHtml(edu.institution)}</div>
          </div>
        `).join('')}
      </div>
      <hr class="divider" />
    ` : ''}

    ${resume.skills && resume.skills.length > 0 ? `
      <div>
        <div class="section-title">Compétences</div>
        <div class="skills-list">${resume.skills.map((skill: ResumeSkill) => escapeHtml(skill.name)).join(' · ')}</div>
      </div>
      <hr class="divider" />
    ` : ''}

    ${resume.languages && resume.languages.length > 0 ? `
      <div>
        <div class="section-title">Langues</div>
        ${resume.languages.map((lang: ResumeLanguage) => `
          <div class="lang-item">${escapeHtml(lang.name || lang.language)} <span class="lang-level">— ${escapeHtml(lang.level)}</span></div>
        `).join('')}
      </div>
    ` : ''}

    ${resume.certifications && resume.certifications.length > 0 ? `
      <div>
        <div class="section-title" style="margin-top: 20px;">Certifications</div>
        ${resume.certifications.map((cert: ResumeCertification) => `
          <div class="cert-item">${escapeHtml(cert.name)} <span class="cert-issuer">— ${escapeHtml(cert.issuer)}</span></div>
        `).join('')}
      </div>
    ` : ''}
  </div>
</body>
</html>
  `.trim();
}

function generateExecutiveTemplateHTML(resume: Resume): string {
  const primaryColor = resume.style_config?.primary_color || '#1e3a8a';
  const secondaryColor = resume.style_config?.secondary_color || '#3b82f6';
  const fontFamily = resume.style_config?.font_body || 'Inter, system-ui, sans-serif';
  const spacing = resume.style_config?.spacing || 'normal';

  const spacingPx = {
    compact: '8px',
    normal: '12px',
    spacious: '20px',
  }[spacing];

  return `
<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8">
  <title>${escapeHtml(resume.title)} - ${escapeHtml(resume.personal_info.first_name)} ${escapeHtml(resume.personal_info.last_name)}</title>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
  <style>
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }

    body {
      font-family: ${fontFamily};
      background: white;
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }

    .page {
      width: 210mm;
      height: 297mm;
      background: white;
    }

    .header {
      background: linear-gradient(135deg, ${primaryColor} 0%, ${secondaryColor} 100%);
      color: white;
      padding: 40px;
      display: flex;
      align-items: center;
      gap: 32px;
    }

    .header-photo {
      width: 144px;
      height: 144px;
      border-radius: 50%;
      object-fit: cover;
      border: 4px solid rgba(255, 255, 255, 0.5);
      box-shadow: 0 10px 25px rgba(0, 0, 0, 0.3);
    }

    .header-info {
      flex: 1;
    }

    .header-name {
      font-size: 42pt;
      font-weight: 700;
      margin-bottom: 8px;
      line-height: 1.1;
    }

    .header-title {
      font-size: 18pt;
      font-weight: 300;
      margin-bottom: 16px;
      opacity: 0.9;
    }

    .header-contact {
      display: flex;
      flex-wrap: wrap;
      gap: 24px;
      font-size: 10pt;
      opacity: 0.9;
    }

    .contact-item {
      display: flex;
      align-items: center;
      gap: 6px;
    }

    .content {
      display: flex;
    }

    .main {
      width: 70%;
      padding: 32px;
      padding-right: 24px;
    }

    .sidebar {
      width: 30%;
      background: #f9fafb;
      padding: 32px;
      padding-left: 24px;
    }

    .section {
      margin-bottom: 24px;
    }

    .section-title {
      font-size: 16pt;
      font-weight: 700;
      color: ${primaryColor};
      text-transform: uppercase;
      letter-spacing: 1px;
      border-bottom: 2px solid ${primaryColor};
      padding-bottom: 8px;
      margin-bottom: 16px;
    }

    .sidebar-title {
      font-size: 12pt;
      font-weight: 700;
      color: ${primaryColor};
      text-transform: uppercase;
      letter-spacing: 1px;
      margin-bottom: 16px;
    }

    .summary {
      font-size: 11pt;
      line-height: 1.7;
      color: #4b5563;
      font-style: italic;
    }

    .exp-item {
      margin-bottom: ${spacingPx};
      padding-bottom: ${spacingPx};
    }

    .exp-header {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      margin-bottom: 4px;
    }

    .exp-position {
      font-size: 14pt;
      font-weight: 700;
      color: ${primaryColor};
    }

    .exp-date {
      font-size: 9pt;
      color: #6b7280;
      white-space: nowrap;
      margin-left: 16px;
    }

    .exp-company {
      font-size: 11pt;
      font-weight: 600;
      color: #374151;
      margin-bottom: 8px;
    }

    .exp-description {
      font-size: 10pt;
      color: #4b5563;
      line-height: 1.6;
    }

    .skill-item {
      margin-bottom: 12px;
    }

    .skill-name {
      font-size: 10pt;
      font-weight: 600;
      color: #374151;
      margin-bottom: 4px;
    }

    .skill-bar-bg {
      height: 6px;
      background: #e5e7eb;
      border-radius: 3px;
      overflow: hidden;
    }

    .skill-bar {
      height: 100%;
      background: ${secondaryColor};
      border-radius: 3px;
    }

    .lang-item,
    .cert-item {
      margin-bottom: 8px;
      font-size: 10pt;
    }

    .lang-name,
    .cert-name {
      font-weight: 600;
      color: #374151;
    }

    .lang-level,
    .cert-issuer {
      font-size: 9pt;
      color: #6b7280;
    }

    @media print {
      .page {
        margin: 0;
        page-break-after: always;
      }
    }
  </style>
</head>
<body>
  <div class="page">
    <!-- En-tête avec gradient -->
    <div class="header">
      ${resume.personal_info.photo ? `
        <img src="${safeUrl(resume.personal_info.photo)}" alt="Photo" class="header-photo" />
      ` : ''}
      <div class="header-info">
        <h1 class="header-name">${escapeHtml(resume.personal_info.first_name || 'Prénom')} ${escapeHtml(resume.personal_info.last_name || 'Nom')}</h1>
        <div class="header-title">${escapeHtml(resume.title || 'Titre professionnel')}</div>
        <div class="header-contact">
          ${resume.personal_info.email ? `<div class="contact-item">✉ ${escapeHtml(resume.personal_info.email)}</div>` : ''}
          ${resume.personal_info.phone ? `<div class="contact-item">📞 ${escapeHtml(resume.personal_info.phone)}</div>` : ''}
          ${resume.personal_info.city ? `<div class="contact-item">📍 ${escapeHtml(resume.personal_info.city)}${resume.personal_info.country ? `, ${escapeHtml(resume.personal_info.country)}` : ''}</div>` : ''}
          ${resume.personal_info.linkedin ? `<div class="contact-item">🔗 LinkedIn</div>` : ''}
          ${resume.personal_info.website ? `<div class="contact-item">🌐 ${escapeHtml(resume.personal_info.website.replace(/^https?:\/\//, ''))}</div>` : ''}
        </div>
      </div>
    </div>

    <div class="content">
      <!-- Contenu principal -->
      <div class="main">
        ${resume.professional_summary ? `
          <div class="section">
            <h2 class="section-title">Profil Exécutif</h2>
            <p class="summary">${escapeHtml(resume.professional_summary)}</p>
          </div>
        ` : ''}

        ${resume.experience && resume.experience.length > 0 ? `
          <div class="section">
            <h2 class="section-title">Expérience Professionnelle</h2>
            ${resume.experience.map((exp: ResumeExperience) => `
              <div class="exp-item">
                <div class="exp-header">
                  <div class="exp-position">${escapeHtml(exp.position)}</div>
                  <div class="exp-date">${escapeHtml(exp.start_date)} - ${exp.current ? 'Présent' : escapeHtml(exp.end_date)}</div>
                </div>
                <div class="exp-company">${escapeHtml(exp.company)}${exp.location ? ` • ${escapeHtml(exp.location)}` : ''}</div>
                ${exp.description ? `<div class="exp-description">${escapeHtml(exp.description)}</div>` : ''}
              </div>
            `).join('')}
          </div>
        ` : ''}

        ${resume.education && resume.education.length > 0 ? `
          <div class="section">
            <h2 class="section-title">Formation</h2>
            ${resume.education.map((edu: ResumeEducation) => `
              <div class="exp-item">
                <div class="exp-position">${escapeHtml(edu.degree)}</div>
                <div class="exp-company">${escapeHtml(edu.institution)}</div>
                <div class="exp-date">${escapeHtml(edu.start_date)} - ${escapeHtml(edu.end_date)}</div>
              </div>
            `).join('')}
          </div>
        ` : ''}
      </div>

      <!-- Sidebar -->
      <div class="sidebar">
        ${resume.skills && resume.skills.length > 0 ? `
          <div class="section">
            <h3 class="sidebar-title">Compétences Clés</h3>
            ${resume.skills.map((skill: ResumeSkill) => {
              const level = skill.level === 'expert' ? '100%' :
                           skill.level === 'advanced' ? '75%' :
                           skill.level === 'intermediate' ? '50%' : '25%';
              return `
                <div class="skill-item">
                  <div class="skill-name">${escapeHtml(skill.name)}</div>
                  <div class="skill-bar-bg">
                    <div class="skill-bar" style="width: ${level}"></div>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        ` : ''}

        ${resume.languages && resume.languages.length > 0 ? `
          <div class="section">
            <h3 class="sidebar-title">Langues</h3>
            ${resume.languages.map((lang: ResumeLanguage) => `
              <div class="lang-item">
                <div class="lang-name">${escapeHtml(lang.name || lang.language)}</div>
                <div class="lang-level">${escapeHtml(lang.level)}</div>
              </div>
            `).join('')}
          </div>
        ` : ''}

        ${resume.certifications && resume.certifications.length > 0 ? `
          <div class="section">
            <h3 class="sidebar-title">Certifications</h3>
            ${resume.certifications.map((cert: ResumeCertification) => `
              <div class="cert-item">
                <div class="cert-name">${escapeHtml(cert.name)}</div>
                <div class="cert-issuer">${escapeHtml(cert.issuer)}</div>
              </div>
            `).join('')}
          </div>
        ` : ''}
      </div>
    </div>
  </div>
</body>
</html>
  `.trim();
}

function generateElegantTemplateHTML(resume: Resume): string {
  const primaryColor = resume.style_config?.primary_color || '#92400e';
  const fontFamily = resume.style_config?.font_body || 'Georgia, "Playfair Display", serif';

  return `
<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8">
  <title>${escapeHtml(resume.title)} - ${escapeHtml(resume.personal_info.first_name)} ${escapeHtml(resume.personal_info.last_name)}</title>
  <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700&family=Lato:wght@400;600&display=swap" rel="stylesheet">
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: 'Lato', sans-serif; background: white; color: #2d2d2d; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
    .page { width: 210mm; min-height: 297mm; background: white; padding: 56px 64px; }
    .header { text-align: center; margin-bottom: 32px; }
    .header-name { font-family: ${fontFamily}; font-size: 30pt; font-weight: 700; color: #1a1a1a; margin-bottom: 8px; }
    .header-title { font-size: 12pt; letter-spacing: 3px; text-transform: uppercase; color: ${primaryColor}; margin-bottom: 14px; }
    .header-contact { display: flex; justify-content: center; flex-wrap: wrap; gap: 18px; font-size: 9.5pt; color: #6b7280; }
    .divider { border: none; border-top: 2px solid ${primaryColor}; width: 60px; margin: 24px auto; }
    .section-title { font-family: ${fontFamily}; font-size: 14pt; font-weight: 700; color: #1a1a1a; text-align: center; margin-bottom: 16px; }
    .summary { font-size: 10.5pt; line-height: 1.8; color: #4b5563; text-align: center; max-width: 640px; margin: 0 auto; }
    .exp-item, .edu-item { margin-bottom: 20px; text-align: center; }
    .exp-position { font-size: 12pt; font-weight: 700; color: #1a1a1a; }
    .exp-company { font-size: 10.5pt; font-style: italic; color: ${primaryColor}; margin-bottom: 4px; }
    .exp-date { font-size: 9pt; color: #9ca3af; margin-bottom: 6px; }
    .exp-description { font-size: 10pt; color: #4b5563; line-height: 1.7; max-width: 600px; margin: 0 auto; }
    .skills-list { text-align: center; font-size: 10.5pt; color: #374151; line-height: 2.2; }
    .lang-item, .cert-item { text-align: center; font-size: 10pt; color: #374151; margin-bottom: 8px; }
    .lang-level, .cert-issuer { color: #9ca3af; font-style: italic; }
    .section { margin-bottom: 28px; }
    @media print { .page { margin: 0; page-break-after: always; } }
  </style>
</head>
<body>
  <div class="page">
    <div class="header">
      <h1 class="header-name">${escapeHtml(resume.personal_info.first_name || 'Prénom')} ${escapeHtml(resume.personal_info.last_name || 'Nom')}</h1>
      <div class="header-title">${escapeHtml(resume.title || 'Titre professionnel')}</div>
      <div class="header-contact">
        ${resume.personal_info.email ? `<span>${escapeHtml(resume.personal_info.email)}</span>` : ''}
        ${resume.personal_info.phone ? `<span>${escapeHtml(resume.personal_info.phone)}</span>` : ''}
        ${resume.personal_info.city ? `<span>${escapeHtml(resume.personal_info.city)}</span>` : ''}
      </div>
    </div>

    ${resume.professional_summary ? `
      <div class="section">
        <hr class="divider" />
        <p class="summary">${escapeHtml(resume.professional_summary)}</p>
      </div>
    ` : ''}

    ${resume.experience && resume.experience.length > 0 ? `
      <div class="section">
        <hr class="divider" />
        <div class="section-title">Expérience</div>
        ${resume.experience.map((exp: ResumeExperience) => `
          <div class="exp-item">
            <div class="exp-position">${escapeHtml(exp.position)}</div>
            <div class="exp-company">${escapeHtml(exp.company)}${exp.location ? `, ${escapeHtml(exp.location)}` : ''} · ${escapeHtml(exp.start_date)} - ${exp.current ? 'Présent' : escapeHtml(exp.end_date)}</div>
            ${exp.description ? `<div class="exp-description">${escapeHtml(exp.description)}</div>` : ''}
          </div>
        `).join('')}
      </div>
    ` : ''}

    ${resume.education && resume.education.length > 0 ? `
      <div class="section">
        <hr class="divider" />
        <div class="section-title">Formation</div>
        ${resume.education.map((edu: ResumeEducation) => `
          <div class="edu-item">
            <div class="exp-position">${escapeHtml(edu.degree)}</div>
            <div class="exp-company">${escapeHtml(edu.institution)} · ${escapeHtml(edu.start_date)} - ${escapeHtml(edu.end_date)}</div>
          </div>
        `).join('')}
      </div>
    ` : ''}

    ${resume.skills && resume.skills.length > 0 ? `
      <div class="section">
        <hr class="divider" />
        <div class="section-title">Compétences</div>
        <div class="skills-list">${resume.skills.map((skill: ResumeSkill) => escapeHtml(skill.name)).join(' • ')}</div>
      </div>
    ` : ''}

    ${resume.languages && resume.languages.length > 0 ? `
      <div class="section">
        <hr class="divider" />
        <div class="section-title">Langues</div>
        ${resume.languages.map((lang: ResumeLanguage) => `
          <div class="lang-item">${escapeHtml(lang.name || lang.language)} <span class="lang-level">(${escapeHtml(lang.level)})</span></div>
        `).join('')}
      </div>
    ` : ''}

    ${resume.certifications && resume.certifications.length > 0 ? `
      <div class="section">
        <hr class="divider" />
        <div class="section-title">Certifications</div>
        ${resume.certifications.map((cert: ResumeCertification) => `
          <div class="cert-item">${escapeHtml(cert.name)} <span class="cert-issuer">— ${escapeHtml(cert.issuer)}</span></div>
        `).join('')}
      </div>
    ` : ''}
  </div>
</body>
</html>
  `.trim();
}

function generateProfessionalTemplateHTML(resume: Resume): string {
  const primaryColor = resume.style_config?.primary_color || '#0f172a';
  const accentColor = resume.style_config?.secondary_color || '#0ea5e9';
  const fontFamily = resume.style_config?.font_body || 'Arial, sans-serif';

  return `
<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8">
  <title>${escapeHtml(resume.title)} - ${escapeHtml(resume.personal_info.first_name)} ${escapeHtml(resume.personal_info.last_name)}</title>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: ${fontFamily}; background: white; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
    .page { width: 210mm; min-height: 297mm; background: white; display: flex; }
    .sidebar { width: 32%; background: ${primaryColor}; color: white; padding: 40px 28px; }
    .sidebar-photo { width: 120px; height: 120px; border-radius: 50%; object-fit: cover; margin: 0 auto 20px; display: block; border: 3px solid rgba(255,255,255,0.3); }
    .sidebar-name { font-size: 17pt; font-weight: 700; text-align: center; margin-bottom: 4px; }
    .sidebar-title { font-size: 9.5pt; text-align: center; color: ${accentColor}; margin-bottom: 24px; }
    .sidebar-section { margin-bottom: 24px; }
    .sidebar-title-heading { font-size: 10pt; font-weight: 700; text-transform: uppercase; letter-spacing: 1px; color: ${accentColor}; margin-bottom: 12px; border-bottom: 1px solid rgba(255,255,255,0.2); padding-bottom: 6px; }
    .sidebar-contact-item { font-size: 9pt; margin-bottom: 8px; opacity: 0.9; word-break: break-word; }
    .sidebar-skill { font-size: 9.5pt; margin-bottom: 6px; opacity: 0.9; }
    .sidebar-lang { font-size: 9.5pt; margin-bottom: 8px; }
    .sidebar-lang-level { opacity: 0.7; }
    .main { width: 68%; padding: 40px 36px; }
    .section { margin-bottom: 24px; }
    .section-title { font-size: 13pt; font-weight: 700; color: ${primaryColor}; text-transform: uppercase; letter-spacing: 1px; border-bottom: 3px solid ${accentColor}; padding-bottom: 6px; margin-bottom: 16px; display: inline-block; }
    .summary { font-size: 10.5pt; line-height: 1.7; color: #374151; }
    .exp-item, .edu-item { position: relative; padding-left: 18px; margin-bottom: 16px; border-left: 2px solid #e5e7eb; }
    .exp-position { font-size: 11.5pt; font-weight: 700; color: #111827; }
    .exp-company { font-size: 10pt; font-weight: 600; color: ${accentColor}; margin-bottom: 2px; }
    .exp-date { font-size: 9pt; color: #9ca3af; margin-bottom: 6px; }
    .exp-description { font-size: 10pt; color: #4b5563; line-height: 1.6; }
    .cert-item { font-size: 10pt; margin-bottom: 8px; }
    .cert-name { font-weight: 600; color: #111827; }
    .cert-issuer { font-size: 9pt; color: #6b7280; }
    @media print { .page { margin: 0; page-break-after: always; } }
  </style>
</head>
<body>
  <div class="page">
    <div class="sidebar">
      ${resume.personal_info.photo ? `<img src="${safeUrl(resume.personal_info.photo)}" alt="Photo" class="sidebar-photo" />` : ''}
      <div class="sidebar-name">${escapeHtml(resume.personal_info.first_name || 'Prénom')} ${escapeHtml(resume.personal_info.last_name || 'Nom')}</div>
      <div class="sidebar-title">${escapeHtml(resume.title || 'Titre professionnel')}</div>

      <div class="sidebar-section">
        <div class="sidebar-title-heading">Contact</div>
        ${resume.personal_info.email ? `<div class="sidebar-contact-item">✉ ${escapeHtml(resume.personal_info.email)}</div>` : ''}
        ${resume.personal_info.phone ? `<div class="sidebar-contact-item">📞 ${escapeHtml(resume.personal_info.phone)}</div>` : ''}
        ${resume.personal_info.city ? `<div class="sidebar-contact-item">📍 ${escapeHtml(resume.personal_info.city)}${resume.personal_info.country ? `, ${escapeHtml(resume.personal_info.country)}` : ''}</div>` : ''}
        ${resume.personal_info.website ? `<div class="sidebar-contact-item">🌐 ${escapeHtml(resume.personal_info.website.replace(/^https?:\/\//, ''))}</div>` : ''}
      </div>

      ${resume.skills && resume.skills.length > 0 ? `
        <div class="sidebar-section">
          <div class="sidebar-title-heading">Compétences</div>
          ${resume.skills.map((skill: ResumeSkill) => `<div class="sidebar-skill">• ${escapeHtml(skill.name)}</div>`).join('')}
        </div>
      ` : ''}

      ${resume.languages && resume.languages.length > 0 ? `
        <div class="sidebar-section">
          <div class="sidebar-title-heading">Langues</div>
          ${resume.languages.map((lang: ResumeLanguage) => `
            <div class="sidebar-lang">${escapeHtml(lang.name || lang.language)} <span class="sidebar-lang-level">— ${escapeHtml(lang.level)}</span></div>
          `).join('')}
        </div>
      ` : ''}
    </div>

    <div class="main">
      ${resume.professional_summary ? `
        <div class="section">
          <div class="section-title">Profil</div>
          <p class="summary">${escapeHtml(resume.professional_summary)}</p>
        </div>
      ` : ''}

      ${resume.experience && resume.experience.length > 0 ? `
        <div class="section">
          <div class="section-title">Expérience</div>
          ${resume.experience.map((exp: ResumeExperience) => `
            <div class="exp-item">
              <div class="exp-position">${escapeHtml(exp.position)}</div>
              <div class="exp-company">${escapeHtml(exp.company)}${exp.location ? ` • ${escapeHtml(exp.location)}` : ''}</div>
              <div class="exp-date">${escapeHtml(exp.start_date)} - ${exp.current ? 'Présent' : escapeHtml(exp.end_date)}</div>
              ${exp.description ? `<div class="exp-description">${escapeHtml(exp.description)}</div>` : ''}
            </div>
          `).join('')}
        </div>
      ` : ''}

      ${resume.education && resume.education.length > 0 ? `
        <div class="section">
          <div class="section-title">Formation</div>
          ${resume.education.map((edu: ResumeEducation) => `
            <div class="edu-item">
              <div class="exp-position">${escapeHtml(edu.degree)}</div>
              <div class="exp-company">${escapeHtml(edu.institution)}</div>
              <div class="exp-date">${escapeHtml(edu.start_date)} - ${escapeHtml(edu.end_date)}</div>
            </div>
          `).join('')}
        </div>
      ` : ''}

      ${resume.certifications && resume.certifications.length > 0 ? `
        <div class="section">
          <div class="section-title">Certifications</div>
          ${resume.certifications.map((cert: ResumeCertification) => `
            <div class="cert-item">
              <div class="cert-name">${escapeHtml(cert.name)}</div>
              <div class="cert-issuer">${escapeHtml(cert.issuer)}</div>
            </div>
          `).join('')}
        </div>
      ` : ''}
    </div>
  </div>
</body>
</html>
  `.trim();
}

/**
 * Exporte le CV en PDF (nécessite une bibliothèque comme jsPDF ou html2pdf)
 */
export async function exportResumeToPDF(resume: Resume): Promise<void> {
  try {
    // Générer le HTML
    const html = generateResumeHTML(resume);

    // Créer un iframe temporaire pour l'impression
    const iframe = document.createElement('iframe');
    iframe.style.position = 'absolute';
    iframe.style.width = '0';
    iframe.style.height = '0';
    iframe.style.border = 'none';

    document.body.appendChild(iframe);

    // Injecter le HTML
    const doc = iframe.contentWindow?.document;
    if (!doc) throw new Error('Could not access iframe document');

    doc.open();
    doc.write(html);
    doc.close();

    // Attendre que les fonts et images soient chargées
    await new Promise(resolve => setTimeout(resolve, 500));

    // Lancer l'impression
    iframe.contentWindow?.print();

    // Nettoyer après impression
    setTimeout(() => {
      document.body.removeChild(iframe);
    }, 1000);

    logger.info('Export PDF initié', { resumeId: resume.id, title: resume.title });
  } catch (error) {
    logger.error('Erreur export PDF', { error, resumeId: resume.id });
    throw new Error('Impossible d\'exporter le CV en PDF');
  }
}

/**
 * Télécharge le CV au format JSON
 */
export function downloadResumeAsJSON(resume: Resume): void {
  try {
    const dataStr = JSON.stringify(resume, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);

    const link = document.createElement('a');
    link.href = url;
    link.download = `${resume.title.replace(/\s+/g, '_')}_${new Date().toISOString().split('T')[0]}.json`;

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    URL.revokeObjectURL(url);

    logger.info('Export JSON réussi', { resumeId: resume.id });
  } catch (error) {
    logger.error('Erreur export JSON', { error, resumeId: resume.id });
    throw new Error('Impossible d\'exporter le CV en JSON');
  }
}

/**
 * Copie le lien du CV dans le presse-papier
 */
export async function shareResumeLink(resumeId: string, baseUrl: string = window.location.origin): Promise<void> {
  try {
    const url = `${baseUrl}/resume/${resumeId}`;

    if (navigator.clipboard) {
      await navigator.clipboard.writeText(url);
      logger.info('Lien copié', { resumeId, url });
    } else {
      // Fallback pour les navigateurs plus anciens
      const textarea = document.createElement('textarea');
      textarea.value = url;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
  } catch (error) {
    logger.error('Erreur partage lien', { error, resumeId });
    throw new Error('Impossible de copier le lien');
  }
}
