/**
 * Utilitaires pour exporter les CV en différents formats
 */

import { Resume } from '../lib/supabase';
import { logger } from '../lib/logger';

/**
 * Génère le HTML du CV pour l'export PDF
 */
export function generateResumeHTML(resume: Resume): string {
  const primaryColor = resume.style_config?.primary_color || '#2563eb';
  const fontFamily = resume.style_config?.font_body || 'Inter, system-ui, sans-serif';

  return `
<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${resume.title} - ${resume.personal_info.first_name} ${resume.personal_info.last_name}</title>
  <style>
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }

    body {
      font-family: ${fontFamily};
      font-size: 11pt;
      line-height: 1.5;
      color: #374151;
      background: white;
    }

    .page {
      width: 210mm;
      min-height: 297mm;
      padding: 20mm;
      margin: 0 auto;
      background: white;
    }

    .header {
      display: flex;
      align-items: center;
      gap: 2rem;
      padding-bottom: 1.5rem;
      border-bottom: 2px solid ${primaryColor};
      margin-bottom: 2rem;
    }

    .profile-photo {
      width: 100px;
      height: 100px;
      border-radius: 50%;
      object-fit: cover;
      border: 2px solid ${primaryColor};
    }

    .header-content {
      flex: 1;
    }

    .name {
      font-size: 28pt;
      font-weight: 700;
      color: ${primaryColor};
      text-transform: uppercase;
      letter-spacing: -0.5px;
      margin-bottom: 0.5rem;
    }

    .title {
      font-size: 14pt;
      font-weight: 500;
      color: #6B7280;
      margin-bottom: 1rem;
    }

    .contact-info {
      display: flex;
      flex-wrap: wrap;
      gap: 1rem;
      font-size: 9pt;
      color: #9CA3AF;
    }

    .contact-item {
      display: flex;
      align-items: center;
      gap: 0.25rem;
    }

    .main-content {
      display: grid;
      grid-template-columns: 2fr 1fr;
      gap: 2rem;
    }

    .section {
      margin-bottom: 2rem;
    }

    .section-title {
      font-size: 11pt;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 1px;
      color: ${primaryColor};
      border-bottom: 1px solid ${primaryColor};
      padding-bottom: 0.5rem;
      margin-bottom: 1rem;
    }

    .experience-item,
    .education-item {
      margin-bottom: 1.5rem;
      page-break-inside: avoid;
    }

    .experience-header {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      margin-bottom: 0.25rem;
    }

    .position,
    .degree {
      font-weight: 700;
      font-size: 11pt;
      color: #111827;
    }

    .date {
      font-size: 8pt;
      color: #9CA3AF;
      white-space: nowrap;
    }

    .company,
    .institution {
      font-size: 10pt;
      font-weight: 500;
      color: #6B7280;
      margin-bottom: 0.5rem;
    }

    .description {
      font-size: 10pt;
      color: #4B5563;
      line-height: 1.6;
    }

    .skills-container {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
    }

    .skill-badge {
      background: #F3F4F6;
      padding: 0.25rem 0.75rem;
      border-radius: 4px;
      font-size: 9pt;
      font-weight: 500;
      color: #374151;
    }

    .language-item {
      display: flex;
      justify-between;
      margin-bottom: 0.5rem;
      font-size: 10pt;
    }

    .language-name {
      font-weight: 500;
      color: #374151;
    }

    .language-level {
      font-size: 8pt;
      color: #9CA3AF;
      text-transform: capitalize;
    }

    @media print {
      body {
        background: white;
      }

      .page {
        margin: 0;
        padding: 15mm;
        box-shadow: none;
      }

      .experience-item,
      .education-item {
        page-break-inside: avoid;
      }
    }
  </style>
</head>
<body>
  <div class="page">
    <!-- Header -->
    <div class="header">
      ${resume.personal_info.photo ? `<img src="${resume.personal_info.photo}" alt="Photo" class="profile-photo" />` : ''}
      <div class="header-content">
        <h1 class="name">${resume.personal_info.first_name || ''} ${resume.personal_info.last_name || ''}</h1>
        <div class="title">${resume.title || ''}</div>
        <div class="contact-info">
          ${resume.personal_info.email ? `<span class="contact-item">✉ ${resume.personal_info.email}</span>` : ''}
          ${resume.personal_info.phone ? `<span class="contact-item">📞 ${resume.personal_info.phone}</span>` : ''}
          ${resume.personal_info.city ? `<span class="contact-item">📍 ${resume.personal_info.city}${resume.personal_info.country ? `, ${resume.personal_info.country}` : ''}</span>` : ''}
          ${resume.personal_info.linkedin ? `<span class="contact-item">🔗 LinkedIn</span>` : ''}
          ${resume.personal_info.website ? `<span class="contact-item">🌐 ${resume.personal_info.website}</span>` : ''}
        </div>
      </div>
    </div>

    <!-- Main Content -->
    <div class="main-content">
      <!-- Left Column -->
      <div class="left-column">
        ${resume.professional_summary ? `
        <div class="section">
          <h2 class="section-title">Profil</h2>
          <p class="description">${resume.professional_summary}</p>
        </div>
        ` : ''}

        ${resume.experience && resume.experience.length > 0 ? `
        <div class="section">
          <h2 class="section-title">Expérience Professionnelle</h2>
          ${resume.experience.map((exp: any) => `
            <div class="experience-item">
              <div class="experience-header">
                <div class="position">${exp.position || ''}</div>
                <div class="date">${exp.start_date || ''} - ${exp.current ? 'Présent' : (exp.end_date || '')}</div>
              </div>
              <div class="company">${exp.company || ''}${exp.location ? `, ${exp.location}` : ''}</div>
              ${exp.description ? `<div class="description">${exp.description}</div>` : ''}
            </div>
          `).join('')}
        </div>
        ` : ''}
      </div>

      <!-- Right Column -->
      <div class="right-column">
        ${resume.skills && resume.skills.length > 0 ? `
        <div class="section">
          <h2 class="section-title">Compétences</h2>
          <div class="skills-container">
            ${resume.skills.map((skill: any) => `
              <span class="skill-badge">${skill.name || ''}</span>
            `).join('')}
          </div>
        </div>
        ` : ''}

        ${resume.languages && resume.languages.length > 0 ? `
        <div class="section">
          <h2 class="section-title">Langues</h2>
          ${resume.languages.map((lang: any) => `
            <div class="language-item">
              <span class="language-name">${lang.name || ''}</span>
              <span class="language-level">${lang.level || ''}</span>
            </div>
          `).join('')}
        </div>
        ` : ''}

        ${resume.education && resume.education.length > 0 ? `
        <div class="section">
          <h2 class="section-title">Formation</h2>
          ${resume.education.map((edu: any) => `
            <div class="education-item">
              <div class="degree">${edu.degree || ''}</div>
              <div class="institution">${edu.institution || ''}</div>
              <div class="date">${edu.start_date || ''} - ${edu.end_date || ''}</div>
              ${edu.description ? `<div class="description">${edu.description}</div>` : ''}
            </div>
          `).join('')}
        </div>
        ` : ''}

        ${resume.certifications && resume.certifications.length > 0 ? `
        <div class="section">
          <h2 class="section-title">Certifications</h2>
          ${resume.certifications.map((cert: any) => `
            <div class="education-item">
              <div class="degree">${cert.name || ''}</div>
              <div class="institution">${cert.issuer || ''}</div>
              <div class="date">${cert.date || ''}</div>
            </div>
          `).join('')}
        </div>
        ` : ''}
      </div>
    </div>

    <!-- Footer -->
    <div style="margin-top: 2rem; padding-top: 1rem; border-top: 1px solid #E5E7EB; text-align: center; font-size: 8pt; color: #9CA3AF;">
      CV généré avec SnapFolioo • https://snapfolioo.com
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
