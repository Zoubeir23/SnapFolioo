/**
 * Vercel Function : reception et envoi des messages du formulaire de contact
 * (src/components/common/ContactForm.tsx) via l'API SendGrid.
 *
 * SENDGRID_API_KEY reste cote serveur. Toutes les entrees sont validees et
 * les caracteres de controle (retours chariot) sont retires avant d'etre
 * places dans un champ d'email pour eviter toute injection d'en-tete.
 */

import { z } from 'zod';

const requestSchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(320),
  subject: z.string().trim().min(3).max(200).optional(),
  message: z.string().trim().min(10).max(5000),
  portfolio_id: z.string().optional(),
  resume_id: z.string().optional(),
  recipientEmail: z.string().trim().email().max(320).optional(),
});

const DEFAULT_RECIPIENT = process.env.VITE_CONTACT_EMAIL || process.env.CONTACT_FALLBACK_EMAIL;

export default async function handler(request: Request): Promise<Response> {
  if (request.method !== 'POST') {
    return jsonResponse({ message: 'Méthode non autorisée' }, 405);
  }

  const apiKey = process.env.SENDGRID_API_KEY;
  if (!apiKey || !DEFAULT_RECIPIENT) {
    return jsonResponse({ message: "Le formulaire de contact n'est pas configuré" }, 503);
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return jsonResponse({ message: 'Corps de requête JSON invalide' }, 400);
  }

  const parsed = requestSchema.safeParse(body);
  if (!parsed.success) {
    return jsonResponse({ message: 'Champs invalides' }, 400);
  }

  const { name, email, subject, message, portfolio_id, resume_id, recipientEmail } = parsed.data;
  const toEmail = recipientEmail || DEFAULT_RECIPIENT;

  // Retire tout caractere de controle (retour chariot/saut de ligne) pour
  // empêcher une injection dans les en-têtes email construits par SendGrid.
  const sanitize = (value: string) => value.replace(/[\r\n]+/g, ' ').trim();

  const safeName = sanitize(name);
  const safeSubject = sanitize(subject || `Nouveau message de ${safeName}`);

  try {
    const sendgridResponse = await fetch('https://api.sendgrid.com/v3/mail/send', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        personalizations: [{ to: [{ email: toEmail }] }],
        from: { email: 'contact@snapfolioo.com', name: 'SnapFolioo' },
        reply_to: { email, name: safeName },
        subject: safeSubject,
        content: [
          {
            type: 'text/plain',
            value: [
              `Nom: ${safeName}`,
              `Email: ${email}`,
              portfolio_id ? `Portfolio ID: ${portfolio_id}` : null,
              resume_id ? `Resume ID: ${resume_id}` : null,
              '',
              message,
            ]
              .filter(Boolean)
              .join('\n'),
          },
        ],
      }),
    });

    if (!sendgridResponse.ok) {
      const errorText = await sendgridResponse.text().catch(() => '');
      console.error('SendGrid error:', sendgridResponse.status, errorText);
      return jsonResponse({ message: "Échec de l'envoi du message" }, 502);
    }

    return jsonResponse({ success: true }, 200);
  } catch (error) {
    console.error('Contact form send error:', error);
    return jsonResponse({ message: "Échec de l'envoi du message" }, 502);
  }
}

function jsonResponse(body: Record<string, unknown>, status: number): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });
}
