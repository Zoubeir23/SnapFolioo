const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateEmail(email: string): boolean {
  if (!email || typeof email !== 'string') return false;
  return emailRegex.test(email.trim());
}

export function validatePassword(password: string): { valid: boolean; errors: string[]; strength: 'weak' | 'medium' | 'strong' } {
  const errors: string[] = [];
  let strength: 'weak' | 'medium' | 'strong' = 'weak';
  let score = 0;

  // Longueur minimale
  if (password.length < 8) {
    errors.push('Le mot de passe doit contenir au moins 8 caractères');
  } else {
    score += 1;
  }

  // Longueur maximale
  if (password.length > 128) {
    errors.push('Le mot de passe ne peut pas dépasser 128 caractères');
  }

  // Vérifier la présence de différents types de caractères
  const hasLowercase = /[a-z]/.test(password);
  const hasUppercase = /[A-Z]/.test(password);
  const hasNumbers = /[0-9]/.test(password);
  const hasSpecialChars = /[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]/.test(password);

  // Recommandations (non bloquantes mais informatives)
  if (!hasLowercase) {
    errors.push('Recommandation: Ajoutez des lettres minuscules pour plus de sécurité');
  } else {
    score += 1;
  }

  if (!hasUppercase) {
    errors.push('Recommandation: Ajoutez des lettres majuscules pour plus de sécurité');
  } else {
    score += 1;
  }

  if (!hasNumbers) {
    errors.push('Recommandation: Ajoutez des chiffres pour plus de sécurité');
  } else {
    score += 1;
  }

  if (!hasSpecialChars) {
    errors.push('Recommandation: Ajoutez des caractères spéciaux pour plus de sécurité');
  } else {
    score += 1;
  }

  // Déterminer la force du mot de passe
  if (score >= 4 && password.length >= 12) {
    strength = 'strong';
  } else if (score >= 2 && password.length >= 8) {
    strength = 'medium';
  } else {
    strength = 'weak';
  }

  // En production, on pourrait être plus strict
  // Pour l'instant, on accepte les mots de passe de 8+ caractères
  const valid = password.length >= 8 && password.length <= 128;

  return {
    valid,
    errors: valid ? errors.filter(e => e.startsWith('Recommandation:')) : errors,
    strength,
  };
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

