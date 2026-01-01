import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

type Language = 'fr' | 'en';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations = {
  fr: {
    // Navigation
    'nav.home': 'Accueil',
    'nav.settings': 'Paramètres',
    'nav.logout': 'Déconnexion',

    // Settings
    'settings.title': 'Paramètres',
    'settings.subtitle': 'Gérez vos préférences d\'application',
    'settings.appearance': 'Apparence',
    'settings.language': 'Langue',
    'settings.legal': 'Légal',
    'settings.darkMode': 'Mode sombre',
    'settings.lightMode': 'Mode clair',
    'settings.currentTheme': 'Thème actuel',
    'settings.currentLanguage': 'Langue actuelle',
    'settings.languageDescription': 'Langue des réponses et de l\'interface',
    'settings.languageDescriptionDetail': 'Choisissez la langue dans laquelle vous souhaitez voir l\'interface et recevoir les réponses',
    'settings.terms': 'Conditions d\'utilisation',
    'settings.privacy': 'Politique de confidentialité',
    'settings.legalInfo': 'Informations légales et confidentialité',
    'settings.termsDescription': 'Dernière mise à jour : Décembre 2025',
    'settings.privacyDescription': 'Comment nous protégeons vos données',
    'settings.back': 'Retour au tableau de bord',
    'settings.toggleDescription': 'Basculer entre le mode clair et sombre',
    'settings.appCreatedBy': 'Créé avec ❤️ par',
    'settings.copyright': 'Tous droits réservés.',
    'settings.copyrightWarning': 'Toute reproduction, distribution ou modification sans autorisation préalable est interdite.',
    'settings.appDescription': 'Créez des portfolios époustouflants en quelques minutes',
    'settings.france': 'France - Français',
    'settings.uk': 'English - United Kingdom',
    'settings.selectFrench': 'Sélectionner le français',
    'settings.selectEnglish': 'Sélectionner l\'anglais',
    'settings.viewTerms': 'Voir les conditions d\'utilisation',
    'settings.viewPrivacy': 'Voir la politique de confidentialité',
    'settings.toggleDarkMode': 'Basculer le mode sombre',
    'settings.switchLightMode': 'Basculer vers le mode clair',
    'settings.switchDarkMode': 'Basculer vers le mode sombre',
    'settings.install': 'Installation',
    'settings.installTitle': 'Installer l\'application',
    'settings.installDescription': 'Installez SnapFolioo sur votre appareil pour y accéder rapidement',
    'settings.installInstructions': 'Instructions d\'installation',
    'settings.installIphone': 'iPhone / iPad (Safari)',
    'settings.installIphoneStep1': 'Ouvrez Safari et allez sur snapfolioo.com',
    'settings.installIphoneStep2': 'Appuyez sur le bouton de partage en bas',
    'settings.installIphoneStep3': 'Sélectionnez "Sur l\'écran d\'accueil"',
    'settings.installIphoneStep4': 'Appuyez sur "Ajouter" pour confirmer',
    'settings.installAndroid': 'Android (Chrome)',
    'settings.installAndroidStep1': 'Ouvrez Chrome et allez sur snapfolioo.com',
    'settings.installAndroidStep2': 'Appuyez sur le menu (trois points) en haut à droite',
    'settings.installAndroidStep3': 'Sélectionnez "Ajouter à l\'écran d\'accueil" ou "Installer l\'application"',
    'settings.installAndroidStep4': 'Confirmez l\'installation',
    'settings.installDesktop': 'Ordinateur (Chrome, Edge, Firefox)',
    'settings.installDesktopStep1': 'Ouvrez votre navigateur et allez sur snapfolioo.com',
    'settings.installDesktopStep2': 'Dans la barre d\'adresse, cliquez sur l\'icône d\'installation',
    'settings.installDesktopStep3': 'Ou allez dans le menu > "Installer SnapFolioo"',
    'settings.installDesktopStep4': 'Cliquez sur "Installer" pour confirmer',

    // Common
    'common.loading': 'Chargement...',
    'common.save': 'Enregistrer',
    'common.cancel': 'Annuler',
    'common.french': 'Français',
    'common.english': 'Anglais',
    'common.close': 'Fermer',
  },
  en: {
    // Navigation
    'nav.home': 'Home',
    'nav.settings': 'Settings',
    'nav.logout': 'Logout',

    // Settings
    'settings.title': 'Settings',
    'settings.subtitle': 'Manage your application preferences',
    'settings.appearance': 'Appearance',
    'settings.language': 'Language',
    'settings.legal': 'Legal',
    'settings.darkMode': 'Dark Mode',
    'settings.lightMode': 'Light Mode',
    'settings.currentTheme': 'Current theme',
    'settings.currentLanguage': 'Current language',
    'settings.languageDescription': 'Language for responses and interface',
    'settings.languageDescriptionDetail': 'Choose the language in which you want to see the interface and receive responses',
    'settings.terms': 'Terms of Service',
    'settings.privacy': 'Privacy Policy',
    'settings.legalInfo': 'Legal information and privacy',
    'settings.termsDescription': 'Last updated: December 2025',
    'settings.privacyDescription': 'How we protect your data',
    'settings.back': 'Back to Dashboard',
    'settings.toggleDescription': 'Switch between light and dark mode',
    'settings.appCreatedBy': 'Created with ❤️ by',
    'settings.copyright': 'All rights reserved.',
    'settings.copyrightWarning': 'Any reproduction, distribution or modification without prior authorization is prohibited.',
    'settings.appDescription': 'Create stunning portfolios in minutes',
    'settings.france': 'France - Français',
    'settings.uk': 'English - United Kingdom',
    'settings.selectFrench': 'Select French',
    'settings.selectEnglish': 'Select English',
    'settings.viewTerms': 'View terms of service',
    'settings.viewPrivacy': 'View privacy policy',
    'settings.toggleDarkMode': 'Toggle dark mode',
    'settings.switchLightMode': 'Switch to light mode',
    'settings.switchDarkMode': 'Switch to dark mode',
    'settings.install': 'Installation',
    'settings.installTitle': 'Install the application',
    'settings.installDescription': 'Install SnapFolioo on your device to access it quickly',
    'settings.installInstructions': 'Installation instructions',
    'settings.installIphone': 'iPhone / iPad (Safari)',
    'settings.installIphoneStep1': 'Open Safari and go to snapfolioo.com',
    'settings.installIphoneStep2': 'Tap the share button at the bottom',
    'settings.installIphoneStep3': 'Select "Add to Home Screen"',
    'settings.installIphoneStep4': 'Tap "Add" to confirm',
    'settings.installAndroid': 'Android (Chrome)',
    'settings.installAndroidStep1': 'Open Chrome and go to snapfolioo.com',
    'settings.installAndroidStep2': 'Tap the menu (three dots) at the top right',
    'settings.installAndroidStep3': 'Select "Add to Home Screen" or "Install App"',
    'settings.installAndroidStep4': 'Confirm the installation',
    'settings.installDesktop': 'Desktop (Chrome, Edge, Firefox)',
    'settings.installDesktopStep1': 'Open your browser and go to snapfolioo.com',
    'settings.installDesktopStep2': 'In the address bar, click the install icon',
    'settings.installDesktopStep3': 'Or go to menu > "Install SnapFolioo"',
    'settings.installDesktopStep4': 'Click "Install" to confirm',

    // Common
    'common.loading': 'Loading...',
    'common.save': 'Save',
    'common.cancel': 'Cancel',
    'common.french': 'French',
    'common.english': 'English',
    'common.close': 'Close',
  },
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(() => {
    const saved = localStorage.getItem('app-language');
    return (saved === 'fr' || saved === 'en') ? saved : 'fr';
  });

  useEffect(() => {
    localStorage.setItem('app-language', language);
  }, [language]);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
  };

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations['fr']] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
