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
    'settings.appearance': 'Apparence',
    'settings.language': 'Langue',
    'settings.legal': 'Légal',
    'settings.darkMode': 'Mode sombre',
    'settings.lightMode': 'Mode clair',
    'settings.currentTheme': 'Thème actuel',
    'settings.currentLanguage': 'Langue actuelle',
    'settings.languageDescription': 'Langue des réponses et de l\'interface',
    'settings.terms': 'Conditions d\'utilisation',
    'settings.privacy': 'Politique de confidentialité',
    'settings.back': 'Retour au tableau de bord',

    // Common
    'common.loading': 'Chargement...',
    'common.save': 'Enregistrer',
    'common.cancel': 'Annuler',
    'common.french': 'Français',
    'common.english': 'Anglais',
  },
  en: {
    // Navigation
    'nav.home': 'Home',
    'nav.settings': 'Settings',
    'nav.logout': 'Logout',

    // Settings
    'settings.title': 'Settings',
    'settings.appearance': 'Appearance',
    'settings.language': 'Language',
    'settings.legal': 'Legal',
    'settings.darkMode': 'Dark Mode',
    'settings.lightMode': 'Light Mode',
    'settings.currentTheme': 'Current theme',
    'settings.currentLanguage': 'Current language',
    'settings.languageDescription': 'Language for responses and interface',
    'settings.terms': 'Terms of Service',
    'settings.privacy': 'Privacy Policy',
    'settings.back': 'Back to Dashboard',

    // Common
    'common.loading': 'Loading...',
    'common.save': 'Save',
    'common.cancel': 'Cancel',
    'common.french': 'French',
    'common.english': 'English',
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
