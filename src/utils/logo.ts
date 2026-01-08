/**
 * Obtient le chemin du logo SVG selon le thème actuel
 * @param isDark - True si le mode sombre est activé
 * @returns Le chemin du logo SVG approprié
 */
export function getLogoPath(isDark: boolean): string {
  return isDark ? "/Snapfolioo-logo-dark.svg" : "/Snapfolioo-logo.svg";
}

