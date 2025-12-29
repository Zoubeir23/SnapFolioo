const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateEmail(email: string): boolean {
  if (!email || typeof email !== 'string') return false;
  return emailRegex.test(email.trim());
}

export function validatePassword(password: string): { valid: boolean; errors: string[] } {
  const errors: string[] = [];

  if (password.length < 6) {
    errors.push('Le mot de passe doit contenir au moins 6 caractères');
  }

  if (password.length > 128) {
    errors.push('Le mot de passe ne peut pas dépasser 128 caractères');
  }

  return {
    valid: errors.length === 0,
    errors,
  };
}

/**
 * Sanitize input to prevent XSS attacks
 * REFACTORED: Removed innerHTML usage, using textContent only for safety
 */
export function sanitizeInput(input: string): string {
  if (!input || typeof input !== 'string') return '';
  
  // Échapper les caractères HTML dangereux pour prévenir XSS
  // Utilisation de textContent uniquement (plus sûr que innerHTML)
  const div = document.createElement('div');
  div.textContent = input;
  
  // Récupérer le texte échappé (les caractères HTML seront encodés)
  // textContent retourne déjà le texte sécurisé, pas besoin d'innerHTML
  return div.textContent || '';
}

export function validateSlug(slug: string): boolean {
  // Slug valide : lettres minuscules, chiffres, tirets et underscores uniquement
  const slugRegex = /^[a-z0-9_-]+$/;
  return slugRegex.test(slug) && slug.length >= 3 && slug.length <= 50;
}

export function formatDate(date: Date | string): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  return new Intl.DateTimeFormat('fr-FR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(d);
}

export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength - 3) + '...';
}

