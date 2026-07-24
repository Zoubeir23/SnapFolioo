/**
 * Obtient le chemin du logo selon le thème actuel
 * @param isDark - True si le mode sombre est activé
 * @returns Le chemin du logo approprié (bleu-blanc pour mode clair, noir-blanc pour mode sombre)
 */
export function getLogoPath(isDark: boolean): string {
  return isDark ? "/Snapfolioo-logo-dark.jpeg" : "/Snapfolioo-logo.jpeg";
}

