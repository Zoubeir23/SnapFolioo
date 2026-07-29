
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import { Resume } from '../lib/supabase';
import { logger } from '../lib/logger';

/**
 * Options for export
 */
interface ExportOptions {
  filename?: string;
  format?: 'a4';
  quality?: number; // 1 to 4 scale (1=low, 4=high)
}

/**
 * Capture an element and return the canvas
 */
async function captureElement(elementId: string, scale = 2): Promise<HTMLCanvasElement | null> {
  const element = document.getElementById(elementId);
  if (!element) {
    logger.error(`Element not found: ${elementId}`);
    return null;
  }

  try {
    // Clone the element to remove any UI-specific styles/transforms (like scale for preview)
    // However, html2canvas is pretty good at capturing what's seen.
    // If the preview is scaled down (transform: scale(0.5)), we might need to handle that.
    // Best strategy: Clone content into a hidden container at full size.

    // For now, let's try direct capture but force window size to simulate desktop capture even on mobile
    return await html2canvas(element, {
      scale: scale, // Higher scale for better quality
      useCORS: true, // Allow cross-origin images (e.g. supabase storage)
      logging: false,
      backgroundColor: '#ffffff', // Force white background
      windowWidth: 210 * 3.78, // A4 width in pixels (~794px at 96 DPI), but let's assume standard screen
      allowTaint: true,
    });
  } catch (error) {
    logger.error('Error capturing element', error);
    return null;
  }
}

/**
 * Export Resume to PNG
 */
export async function exportToPng(resume: Resume, elementId: string = 'resume-preview-content') {
  try {
    const canvas = await captureElement(elementId, 3);
    if (!canvas) throw new Error('Capture failed');

    const image = canvas.toDataURL('image/png');
    const link = document.createElement('a');
    link.href = image;
    link.download = `${getSafeFilename(resume.title)}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    return true;
  } catch (error) {
    logger.error('Export to PNG failed', error);
    throw error;
  }
}

/**
 * Export Resume to PDF (High Quality)
 */
export async function exportToPdf(resume: Resume, elementId: string = 'resume-preview-content') {
  try {
    // 1. Capture at high resolution (scale 3 or 4) for crisp text
    const canvas = await captureElement(elementId, 3);
    if (!canvas) throw new Error('Capture failed');

    const imgData = canvas.toDataURL('image/png');

    // 2. Initialize jsPDF (A4 Portrait)
    // A4 dimensions: 210mm x 297mm
    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4',
      compress: true
    });

    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = pdf.internal.pageSize.getHeight();

    // 3. Calculate ratio to fit width exactly
    // (Usually resumes are designed for A4 so it should match)
    const imgProps = pdf.getImageProperties(imgData);
    const imgHeight = (imgProps.height * pdfWidth) / imgProps.width;

    // 4. Add Image to PDF
    // If content is taller than 1 page, we need to handle pagination (complex).
    // For now, we assume standard 1-page or shrink-to-fit behavior,
    // OR we add multiple pages if height > 297mm

    let heightLeft = imgHeight;
    let position = 0;

    // First page
    pdf.addImage(imgData, 'PNG', 0, position, pdfWidth, imgHeight);
    heightLeft -= pdfHeight;

    // Subsequent pages
    while (heightLeft > 0) {
      position = heightLeft - imgHeight; // Move up
      pdf.addPage();
      pdf.addImage(imgData, 'PNG', 0, position, pdfWidth, imgHeight);
      heightLeft -= pdfHeight;
    }

    // 5. Save
    pdf.save(`${getSafeFilename(resume.title)}.pdf`);
    return true;
  } catch (error) {
    logger.error('Export to PDF failed', error);
    throw error;
  }
}

function getSafeFilename(title: string): string {
  return title.replace(/[^a-z0-9]/gi, '_').toLowerCase() || 'resume';
}
