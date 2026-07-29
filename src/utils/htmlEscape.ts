/**
 * Echappement HTML pour toute donnee utilisateur interpolee dans du HTML
 * genere cote client (export statique de portfolio/CV, meta tags SEO).
 */
export function escapeHtml(text: string | undefined | null): string {
  if (!text) return '';
  const map: Record<string, string> = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;',
  };
  return text.replace(/[&<>"']/g, (m) => map[m]);
}

/**
 * Valide qu'une URL utilise un schema http(s) avant de l'inserer dans un
 * attribut src/href, pour empecher l'injection de schemas javascript:/data:.
 */
export function safeUrl(url: string | undefined | null): string {
  if (!url) return '';
  try {
    const parsed = new URL(url, 'https://placeholder.invalid');
    if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
      return url;
    }
    return '';
  } catch {
    return '';
  }
}
