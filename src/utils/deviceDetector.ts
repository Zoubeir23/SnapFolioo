/**
 * Détecte si l'utilisateur utilise un appareil mobile (téléphone)
 * Cette application est conçue pour les ordinateurs et tablettes
 */
export function isMobileDevice(): boolean {
  if (typeof window === 'undefined') {
    return false;
  }

  const userAgent = navigator.userAgent.toLowerCase();
  
  // Détecter les téléphones mobiles (pas les tablettes)
  const mobilePatterns = [
    /android.*mobile/i,  // Android mobile (pas tablet)
    /iphone/i,           // iPhone
    /ipod/i,             // iPod touch
    /blackberry/i,       // BlackBerry
    /windows phone/i,    // Windows Phone
    /mobile/i,           // Générique mobile
  ];

  // Vérifier les patterns de téléphone mobile
  const isMobilePhone = mobilePatterns.some(pattern => pattern.test(userAgent));

  // Vérifier la largeur de l'écran (téléphones typiquement < 768px)
  const isSmallScreen = window.innerWidth < 768;

  // Combiner les deux méthodes pour plus de précision
  // Un vrai téléphone doit correspondre aux deux critères
  return isMobilePhone && isSmallScreen;
}

/**
 * Détecte si l'utilisateur utilise une tablette
 */
export function isTabletDevice(): boolean {
  if (typeof window === 'undefined') {
    return false;
  }

  const userAgent = navigator.userAgent.toLowerCase();
  
  // Détecter les tablettes
  const tabletPatterns = [
    /ipad/i,                    // iPad
    /android(?!.*mobile)/i,     // Android tablet (pas mobile)
    /tablet/i,                  // Générique tablette
    /playbook/i,                // BlackBerry PlayBook
    /kindle/i,                  // Kindle
    /silk/i,                    // Kindle Fire
  ];

  // Vérifier les patterns de tablette
  const isTablet = tabletPatterns.some(pattern => pattern.test(userAgent));

  // Vérifier la largeur de l'écran (tablettes typiquement entre 768px et 1024px)
  const isTabletScreen = window.innerWidth >= 768 && window.innerWidth < 1024;

  return isTablet || isTabletScreen;
}

/**
 * Détecte si l'appareil est un ordinateur desktop
 */
export function isDesktopDevice(): boolean {
  return !isMobileDevice() && !isTabletDevice();
}

