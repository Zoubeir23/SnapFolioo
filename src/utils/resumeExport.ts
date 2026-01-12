/**
 * Utilitaires pour exporter les CV en différents formats
 */

import { Resume } from '../lib/supabase';
import { logger } from '../lib/logger';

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
  <title>${resume.title} - ${resume.personal_info.first_name} ${resume.personal_info.last_name}</title>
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
      @page {
        margin: 0;
        size: auto;
      }

      body {
        background: white;
        margin: 0;
      }

      .page {
        margin: 0;
        box-shadow: none;
        page-break-after: always;
        width: 100%;
        height: 100%;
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
        <img src="${resume.personal_info.photo}" alt="Photo de profil" class="profile-photo" />
      ` : ''}

      <!-- Contact -->
      <div class="sidebar-section">
        <h2 class="sidebar-title">Contact</h2>
        ${resume.personal_info.email ? `
          <div class="contact-item">
            <span class="contact-icon">✉</span>
            <span>${resume.personal_info.email}</span>
          </div>
        ` : ''}
        ${resume.personal_info.phone ? `
          <div class="contact-item">
            <span class="contact-icon">📞</span>
            <span>${resume.personal_info.phone}</span>
          </div>
        ` : ''}
        ${resume.personal_info.city ? `
          <div class="contact-item">
            <span class="contact-icon">📍</span>
            <span>${resume.personal_info.city}${resume.personal_info.country ? `, ${resume.personal_info.country}` : ''}</span>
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
            <span>${resume.personal_info.website.replace(/^https?:\/\//, '')}</span>
          </div>
        ` : ''}
      </div>

      <!-- Compétences -->
      ${resume.skills && resume.skills.length > 0 ? `
        <div class="sidebar-section">
          <h2 class="sidebar-title">Compétences</h2>
          ${resume.skills.map((skill: any) => {
            const level = skill.level === 'expert' ? '100%' :
                         skill.level === 'advanced' ? '75%' :
                         skill.level === 'intermediate' ? '50%' : '25%';
            return `
              <div class="skill-item">
                <div class="skill-name">${skill.name}</div>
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
          ${resume.languages.map((lang: any) => `
            <div class="language-item">
              <span class="language-name">${lang.name || lang.language}</span>
              <span class="language-level">${lang.level}</span>
            </div>
          `).join('')}
        </div>
      ` : ''}

      <!-- Certifications -->
      ${resume.certifications && resume.certifications.length > 0 ? `
        <div class="sidebar-section">
          <h2 class="sidebar-title">Certifications</h2>
          ${resume.certifications.map((cert: any) => `
            <div class="cert-item">
              <div class="cert-name">${cert.name}</div>
              <div class="cert-issuer">${cert.issuer}</div>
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
          ${resume.personal_info.first_name || 'Prénom'} ${resume.personal_info.last_name || 'Nom'}
        </h1>
        <div class="header-title">${resume.title || 'Titre du poste'}</div>
      </header>

      <!-- Profil -->
      ${resume.professional_summary ? `
        <section class="section">
          <h2 class="section-title">Profil</h2>
          <p class="summary-text">${resume.professional_summary}</p>
        </section>
      ` : ''}

      <!-- Expérience -->
      ${resume.experience && resume.experience.length > 0 ? `
        <section class="section">
          <h2 class="section-title">Expérience Professionnelle</h2>
          ${resume.experience.map((exp: any) => `
            <div class="timeline-item">
              <div class="timeline-dot"></div>
              <h3 class="timeline-position">${exp.position}</h3>
              <div class="timeline-company">${exp.company}${exp.location ? `, ${exp.location}` : ''}</div>
              <div class="timeline-date">
                📅 ${exp.start_date} - ${exp.current ? 'Présent' : exp.end_date}
              </div>
              ${exp.description ? `<p class="timeline-description">${exp.description}</p>` : ''}
            </div>
          `).join('')}
        </section>
      ` : ''}

      <!-- Formation -->
      ${resume.education && resume.education.length > 0 ? `
        <section class="section">
          <h2 class="section-title">Formation</h2>
          ${resume.education.map((edu: any) => `
            <div class="timeline-item">
              <div class="timeline-dot"></div>
              <h3 class="timeline-position">${edu.degree}</h3>
              <div class="timeline-company">${edu.institution}</div>
              <div class="timeline-date">
                📅 ${edu.start_date} - ${edu.end_date}
              </div>
              ${edu.description ? `<p class="timeline-description">${edu.description}</p>` : ''}
            </div>
          `).join('')}
        </section>
      ` : ''}

      <!-- Projets -->
      ${resume.projects && resume.projects.length > 0 ? `
        <section class="section">
          <h2 class="section-title">Projets</h2>
          ${resume.projects.map((project: any) => `
            <div class="timeline-item">
              <div class="timeline-dot"></div>
              <h3 class="timeline-position">${project.name}</h3>
              ${project.url ? `<a href="${project.url}" style="font-size: 10pt; color: ${primaryColor}; text-decoration: none; display: block; margin-bottom: 4px;">${project.url.replace(/^https?:\/\//, '')}</a>` : ''}
              ${project.date ? `
                <div class="timeline-date">
                  📅 ${project.date}
                </div>
              ` : ''}
              ${project.description ? `<p class="timeline-description">${project.description}</p>` : ''}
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

/**
 * Générateurs pour les autres templates (à implémenter)
 */
function generateModernTemplateHTML(resume: Resume): string {
  // TODO: Implémenter template Modern
  return generateClassicTemplateHTML(resume);
}

function generateCreativeTemplateHTML(resume: Resume): string {
  // TODO: Implémenter template Creative
  return generateClassicTemplateHTML(resume);
}

function generateMinimalTemplateHTML(resume: Resume): string {
  // TODO: Implémenter template Minimal
  return generateClassicTemplateHTML(resume);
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
  <title>${resume.title} - ${resume.personal_info.first_name} ${resume.personal_info.last_name}</title>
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
        <img src="${resume.personal_info.photo}" alt="Photo" class="header-photo" />
      ` : ''}
      <div class="header-info">
        <h1 class="header-name">${resume.personal_info.first_name || 'Prénom'} ${resume.personal_info.last_name || 'Nom'}</h1>
        <div class="header-title">${resume.title || 'Titre professionnel'}</div>
        <div class="header-contact">
          ${resume.personal_info.email ? `<div class="contact-item">✉ ${resume.personal_info.email}</div>` : ''}
          ${resume.personal_info.phone ? `<div class="contact-item">📞 ${resume.personal_info.phone}</div>` : ''}
          ${resume.personal_info.city ? `<div class="contact-item">📍 ${resume.personal_info.city}${resume.personal_info.country ? `, ${resume.personal_info.country}` : ''}</div>` : ''}
          ${resume.personal_info.linkedin ? `<div class="contact-item">🔗 LinkedIn</div>` : ''}
          ${resume.personal_info.website ? `<div class="contact-item">🌐 ${resume.personal_info.website.replace(/^https?:\/\//, '')}</div>` : ''}
        </div>
      </div>
    </div>

    <div class="content">
      <!-- Contenu principal -->
      <div class="main">
        ${resume.professional_summary ? `
          <div class="section">
            <h2 class="section-title">Profil Exécutif</h2>
            <p class="summary">${resume.professional_summary}</p>
          </div>
        ` : ''}

        ${resume.experience && resume.experience.length > 0 ? `
          <div class="section">
            <h2 class="section-title">Expérience Professionnelle</h2>
            ${resume.experience.map((exp: any) => `
              <div class="exp-item">
                <div class="exp-header">
                  <div class="exp-position">${exp.position}</div>
                  <div class="exp-date">${exp.start_date} - ${exp.current ? 'Présent' : exp.end_date}</div>
                </div>
                <div class="exp-company">${exp.company}${exp.location ? ` • ${exp.location}` : ''}</div>
                ${exp.description ? `<div class="exp-description">${exp.description}</div>` : ''}
              </div>
            `).join('')}
          </div>
        ` : ''}

        ${resume.education && resume.education.length > 0 ? `
          <div class="section">
            <h2 class="section-title">Formation</h2>
            ${resume.education.map((edu: any) => `
              <div class="exp-item">
                <div class="exp-position">${edu.degree}</div>
                <div class="exp-company">${edu.institution}</div>
                <div class="exp-date">${edu.start_date} - ${edu.end_date}</div>
              </div>
            `).join('')}
          </div>
        ` : ''}

        ${resume.projects && resume.projects.length > 0 ? `
          <div class="section">
            <h2 class="section-title">Projets</h2>
            ${resume.projects.map((project: any) => `
              <div class="exp-item">
                <div class="exp-header">
                  <div class="exp-position">${project.name}</div>
                  ${project.date ? `<div class="exp-date">${project.date}</div>` : ''}
                </div>
                ${project.url ? `<div class="exp-company">${project.url.replace(/^https?:\/\//, '')}</div>` : ''}
                ${project.description ? `<div class="exp-description">${project.description}</div>` : ''}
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
            ${resume.skills.map((skill: any) => {
              const level = skill.level === 'expert' ? '100%' :
                           skill.level === 'advanced' ? '75%' :
                           skill.level === 'intermediate' ? '50%' : '25%';
              return `
                <div class="skill-item">
                  <div class="skill-name">${skill.name}</div>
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
            ${resume.languages.map((lang: any) => `
              <div class="lang-item">
                <div class="lang-name">${lang.name || lang.language}</div>
                <div class="lang-level">${lang.level}</div>
              </div>
            `).join('')}
          </div>
        ` : ''}

        ${resume.certifications && resume.certifications.length > 0 ? `
          <div class="section">
            <h3 class="sidebar-title">Certifications</h3>
            ${resume.certifications.map((cert: any) => `
              <div class="cert-item">
                <div class="cert-name">${cert.name}</div>
                <div class="cert-issuer">${cert.issuer}</div>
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
  // TODO: Implémenter nouveau template Elegant
  return generateClassicTemplateHTML(resume);
}

function generateProfessionalTemplateHTML(resume: Resume): string {
  // TODO: Implémenter nouveau template Professional
  return generateClassicTemplateHTML(resume);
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
