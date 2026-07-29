import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import '../i18n'; // Initialiser i18next

type Language = 'fr' | 'en';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  t: (key: string, options?: Record<string, string | number>) => string;
}

const translations = {
  fr: {
    // Navigation
    'nav.home': 'Accueil',
    'nav.settings': 'Paramètres',
    'nav.logout': 'Déconnexion',
    'nav.portfolios': 'Mes Portfolios',
    'nav.resumes': 'Mes CVs',
    'nav.banners': 'Mes Bannières',
    'nav.newPortfolio': 'Nouveau Portfolio',
    'nav.newResume': 'Nouveau CV',
    'nav.newBanner': 'Nouvelle Bannière',
    'nav.reduce': 'Réduire',
    'nav.expand': 'Étendre le menu',
    'nav.closeMenu': 'Fermer le menu',
    'nav.openMenu': 'Ouvrir le menu',

    // Dashboard
    'dashboard.title': 'Tableau de Bord',
    'dashboard.stats.totalCv': 'CV Totaux',
    'dashboard.stats.portfolios': 'Portfolios',
    'dashboard.stats.banners': 'Bannières',
    'dashboard.stats.totalViews': 'Vues Totales',
    'dashboard.stats.published': 'publiés',
    'dashboard.stats.linkedin': 'LinkedIn',
    'dashboard.stats.downloads': 'téléchargements',
    'dashboard.quickActions': 'Actions Rapides',
    'dashboard.quickActions.newCv': 'Nouveau CV',
    'dashboard.quickActions.newCvDesc': 'Créer un CV professionnel',
    'dashboard.quickActions.newPortfolio': 'Nouveau Portfolio',
    'dashboard.quickActions.newPortfolioDesc': 'Présenter vos projets',
    'dashboard.quickActions.newBanner': 'Nouvelle Bannière',
    'dashboard.quickActions.newBannerDesc': 'Pour LinkedIn',
    'dashboard.recentActivity': 'Activité Récente',
    'dashboard.recentActivity.modified': 'modifié',
    'dashboard.recentActivity.created': 'créé',
    'dashboard.recentActivity.published': 'publié',
    'dashboard.recentActivity.ago': 'il y a',
    'dashboard.recentActivity.yesterday': 'Hier',
    'dashboard.recentActivity.justNow': 'À l\'instant',
    'dashboard.recentActivity.minutesAgo': 'Il y a {count}min',
    'dashboard.recentActivity.hoursAgo': 'Il y a {count}h',
    'dashboard.recentActivity.daysAgo': 'Il y a {count}j',
    'dashboard.recentActivity.empty': 'Aucune activité récente',
    'dashboard.emptyState.title': 'Prêt à créer votre CV professionnel ?',
    'dashboard.emptyState.subtitle': 'Votre premier CV est à un clic. Choisissez un template professionnel et démarrez vos candidatures.',
    'dashboard.emptyState.createFirst': 'Créer ma première bannière',
    'dashboard.features.fast': 'Rapide',
    'dashboard.features.professional': 'Professionnel',
    'dashboard.features.responsive': 'Responsive',

    // Tabs
    'tabs.portfolios': 'Mes Portfolios',
    'tabs.resumes': 'Mes CVs',
    'tabs.banners': 'Mes Bannières',

    // Search & Actions
    'search.placeholder': 'Rechercher...',
    'search.portfolioPlaceholder': 'Rechercher un portfolio...',
    'search.resumePlaceholder': 'Rechercher un CV...',
    'search.bannerPlaceholder': 'Rechercher une bannière...',
    'action.edit': 'Modifier',
    'action.delete': 'Supprimer',
    'action.duplicate': 'Dupliquer',
    'action.preview': 'Aperçu',
    'action.export': 'Exporter',
    'action.exportJson': 'Exporter en JSON',
    'action.exportPdf': 'Exporter PDF',
    'action.download': 'Télécharger',
    'action.downloadPdf': 'Télécharger PDF',
    'action.share': 'Partager',
    'action.publish': 'Publier',
    'action.save': 'Sauvegarder',
    'action.saving': 'Sauvegarde...',
    'action.add': 'Ajouter',
    'action.close': 'Fermer',

    // Confirmations
    'confirm.delete.title': 'Confirmer la suppression',
    'confirm.delete.message': 'Êtes-vous sûr de vouloir supprimer cet élément ?',
    'confirm.logout.title': 'Déconnexion',
    'confirm.logout.message': 'Êtes-vous sûr de vouloir vous déconnecter ?',
    'confirm.yes': 'Oui',
    'confirm.no': 'Non',

    // Help
    'help.title': 'Aide',
    'help.guide': 'Guide d\'aide',

    // Toast messages
    'toast.success.created': 'Créé avec succès !',
    'toast.success.updated': 'Mis à jour avec succès !',
    'toast.success.deleted': 'Supprimé avec succès !',
    'toast.success.exported': 'Exporté avec succès !',
    'toast.success.duplicated': 'Dupliqué avec succès !',
    'toast.success.shared': 'Partage lancé !',
    'toast.success.linkCopied': 'Lien copié dans le presse-papiers !',
    'toast.info.pdfComingSoon': 'Fonctionnalité d\'export PDF à venir',
    'toast.error.generic': 'Une erreur est survenue',
    'toast.error.loading': 'Erreur lors du chargement',
    'toast.error.notLoggedIn': 'Vous devez être connecté',
    'toast.error.notOwner': 'Vous ne pouvez modifier que vos propres éléments',
    'toast.error.permission': 'Permission refusée',
    'toast.error.notFound': 'Élément non trouvé',
    'toast.error.delete': 'Erreur lors de la suppression',
    'toast.error.share': 'Erreur lors du partage',
    'toast.error.duplicate': 'Erreur lors de la duplication',
    'toast.info.downloadComingSoon': 'Fonctionnalité de téléchargement à venir',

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

    // Banner Editor
    'banner.editor.title': 'Éditeur de Bannière',
    'banner.editor.export': 'Exporter',
    'banner.editor.exporting': 'Export...',
    'banner.editor.save': 'Enregistrer',
    'banner.editor.saving': 'Enregistrement...',
    'banner.editor.saved': 'Bannière enregistrée !',
    'banner.editor.saveError': 'Erreur lors de l\'enregistrement',
    'banner.editor.preview': 'Aperçu',
    'banner.editor.previewLinkedin': 'Aperçu LinkedIn',
    'banner.editor.edit': 'Édition',
    'banner.editor.backToDashboard': 'Retour au dashboard',
    'banner.editor.undo': 'Annuler (Ctrl+Z)',
    'banner.editor.redo': 'Rétablir (Ctrl+Shift+Z)',
    'banner.editor.autoDraft': 'Brouillon automatique',
    'banner.panel.templates': 'Modèles',
    'banner.panel.text': 'Texte',
    'banner.panel.background': 'Arrière-plan',
    'banner.panel.profile': 'Profil',
    'banner.panel.images': 'Images',
    'banner.panel.icons': 'Icônes',
    'banner.panel.layers': 'Calques',
    'banner.panel.contacts': 'Contacts',
    'banner.contacts.title': 'Contacts & Réseaux',
    'banner.contacts.subtitle': 'Ajoutez vos liens de contact sur la bannière.',
    'banner.contacts.showOnBanner': 'Afficher sur la bannière',
    'banner.contacts.iconsWillAppear': 'Les icônes de contact apparaîtront',
    'banner.contacts.tip': 'Les contacts remplis apparaîtront comme des icônes cliquables sur votre bannière exportée.',
    'banner.contacts.add': 'Ajouter',
    'banner.images.title': 'Images',
    'banner.images.subtitle': 'Ajoutez des photos à votre design',
    'banner.images.profilePhoto': 'Photo de profil',
    'banner.images.importProfile': 'Importer photo de profil',
    'banner.images.profileFormat': 'PNG, JPG (carré recommandé)',
    'banner.images.backgroundImage': 'Image de fond',
    'banner.images.importImage': 'Importer une image',
    'banner.images.imageFormat': 'PNG, JPG ou SVG',
    'banner.images.library': 'Bibliothèque',
    'banner.images.delete': 'Supprimer',
    'banner.images.edit': 'Modifier',
    'banner.text.color': 'Couleur du texte',
    'banner.text.title': 'Profil & Contenu',
    'banner.text.description': 'Modifiez les textes et couleurs de votre bannière.',
    'banner.text.mainTitle': 'Titre principal',
    'banner.text.titlePlaceholder': 'Ex: Mon Nom',
    'banner.text.titleHint': 'Affiché en grand sur la bannière.',
    'banner.text.subtitle': 'Sous-titre / Rôle',
    'banner.text.subtitlePlaceholder': 'Ex: Développeur Full Stack',
    'banner.text.subtitleHint': 'Une brève description ou votre poste actuel.',
    'banner.text.customColor': 'Couleur personnalisée',
    'banner.text.colorHint': 'Choisissez la couleur du texte sur la bannière.',
    'banner.text.addHeading': 'Ajouter un titre',
    'banner.text.addSubheading': 'Ajouter un sous-titre',
    'banner.text.addBody': 'Ajouter du texte',
    'banner.text.defaultHeading': 'Gros Titre',
    'banner.text.defaultSubheading': 'Sous-titre',
    'banner.text.defaultBody': 'Votre texte ici',
    'banner.text.tip': 'Astuce : Vous pouvez déplacer et redimensionner le texte directement sur la bannière.',
    'banner.background.title': 'Fond',
    'banner.background.description': 'Personnalisez l\'arrière-plan de votre bannière.',
    'banner.background.solidColors': 'Couleurs Unies',
    'banner.background.custom': 'Personnalisé',
    'banner.background.gradients': 'Dégradés Premium',
    'banner.icons.title': 'Icônes',
    'banner.icons.description': 'Ajoutez des icônes de technologies à votre bannière.',
    'banner.icons.search': 'Rechercher une icône...',
    'banner.icons.maxReached': 'Maximum 6 icônes autorisées sur la bannière',
    'banner.icons.alreadyAdded': 'Cette icône est déjà ajoutée',
    'banner.properties.text': 'Texte',
    'banner.properties.image': 'Image',
    'banner.properties.element': 'Élément',
    'banner.properties.duplicate': 'Dupliquer',
    'banner.properties.delete': 'Supprimer',
    'banner.properties.x': 'X',
    'banner.properties.y': 'Y',
    'banner.properties.width': 'Largeur',
    'banner.properties.height': 'Hauteur',
    'banner.properties.rotation': 'Rotation',
    'banner.properties.opacity': 'Opacité',
    'banner.properties.content': 'Contenu',
    'banner.properties.color': 'Couleur',
    'banner.properties.fontSize': 'Taille (px)',
    'banner.properties.fontWeight': 'Graisse',
    'banner.properties.weightNormal': 'Normal',
    'banner.properties.weightBold': 'Gras',
    'banner.properties.weightLight': 'Léger',
    'banner.properties.weightSemibold': 'Semi-bold',
    'banner.properties.weightExtrabold': 'Extra-bold',
    'banner.properties.alignment': 'Alignement',
    'banner.properties.layering': 'Disposition',
    'banner.properties.bringToFront': 'Premier plan',
    'banner.properties.sendToBack': 'Arrière plan',

    // Common
    'common.loading': 'Chargement...',
    'common.save': 'Enregistrer',
    'common.cancel': 'Annuler',
    'common.french': 'Français',
    'common.english': 'Anglais',
    'common.close': 'Fermer',
    'common.create': 'Créer',
    'common.back': 'Retour',
    'common.next': 'Suivant',
    'common.previous': 'Précédent',
    'common.done': 'Terminé',
    'common.or': 'ou',
    'common.and': 'et',

    // Sort
    'sort.newest': 'Plus récents',
    'sort.oldest': 'Plus anciens',
    'sort.titleAsc': 'Titre (A-Z)',
    'sort.titleDesc': 'Titre (Z-A)',
    'sort.applied': 'Tri appliqué',
    'sort.sortPortfolios': 'Trier les portfolios',
    'sort.sortResumes': 'Trier les CVs',
    'sort.sortBanners': 'Trier les bannières',

    // Descriptions
    'description.portfolios': 'Créez et gérez vos portfolios professionnels en toute simplicité',
    'description.resumes': 'Créez et gérez vos CVs professionnels pour vos candidatures',
    'description.banners': 'Créez et gérez vos bannières LinkedIn professionnelles',
    'loading.portfolios': 'Chargement de vos portfolios...',
    'loading.resumes': 'Chargement de vos CVs...',
    'loading.banners': 'Chargement de vos bannières...',
    'found.portfolios': 'portfolio(s) trouvé(s)',
    'found.resumes': 'CV(s) trouvé(s)',
    'found.banners': 'bannière(s) trouvée(s)',
    
    // Empty State
    'emptyState.portfolios.title': 'Prêt à créer quelque chose d\'incroyable ?',
    'emptyState.portfolios.subtitle': 'Votre premier portfolio est à un clic. Choisissez un template qui vous ressemble et commencez à impressionner le monde.',
    'emptyState.portfolios.cta': 'Créer mon premier portfolio',
    'emptyState.resumes.title': 'Prêt à créer votre CV professionnel ?',
    'emptyState.resumes.subtitle': 'Votre premier CV est à un clic. Choisissez un template professionnel et démarrez vos candidatures.',
    'emptyState.resumes.cta': 'Créer mon premier CV',
    'emptyState.banners.title': 'Prêt à créer votre bannière LinkedIn ?',
    'emptyState.banners.subtitle': 'Votre première bannière est à un clic. Choisissez un design accrocheur pour vous démarquer.',
    'emptyState.banners.cta': 'Créer ma première bannière',
    'emptyState.features.fast': 'Rapide',
    'emptyState.features.fastDesc': 'Créez votre portfolio en 15 minutes chrono',
    'emptyState.features.professional': 'Professionnel',
    'emptyState.features.professionalDesc': 'Templates conçus par des experts',
    'emptyState.features.responsive': 'Responsive',
    'emptyState.features.responsiveDesc': 'Parfait sur mobile et desktop',
  },
  en: {
    // Navigation
    'nav.home': 'Home',
    'nav.settings': 'Settings',
    'nav.logout': 'Logout',
    'nav.portfolios': 'My Portfolios',
    'nav.resumes': 'My Resumes',
    'nav.banners': 'My Banners',
    'nav.newPortfolio': 'New Portfolio',
    'nav.newResume': 'New Resume',
    'nav.newBanner': 'New Banner',
    'nav.reduce': 'Collapse',
    'nav.expand': 'Expand menu',
    'nav.closeMenu': 'Close menu',
    'nav.openMenu': 'Open menu',

    // Dashboard
    'dashboard.title': 'Dashboard',
    'dashboard.stats.totalCv': 'Total Resumes',
    'dashboard.stats.portfolios': 'Portfolios',
    'dashboard.stats.banners': 'Banners',
    'dashboard.stats.totalViews': 'Total Views',
    'dashboard.stats.published': 'published',
    'dashboard.stats.linkedin': 'LinkedIn',
    'dashboard.stats.downloads': 'downloads',
    'dashboard.quickActions': 'Quick Actions',
    'dashboard.quickActions.newCv': 'New Resume',
    'dashboard.quickActions.newCvDesc': 'Create a professional resume',
    'dashboard.quickActions.newPortfolio': 'New Portfolio',
    'dashboard.quickActions.newPortfolioDesc': 'Showcase your projects',
    'dashboard.quickActions.newBanner': 'New Banner',
    'dashboard.quickActions.newBannerDesc': 'For LinkedIn',
    'dashboard.recentActivity': 'Recent Activity',
    'dashboard.recentActivity.modified': 'modified',
    'dashboard.recentActivity.created': 'created',
    'dashboard.recentActivity.published': 'published',
    'dashboard.recentActivity.ago': 'ago',
    'dashboard.recentActivity.yesterday': 'Yesterday',
    'dashboard.recentActivity.justNow': 'Just now',
    'dashboard.recentActivity.minutesAgo': '{count}min ago',
    'dashboard.recentActivity.hoursAgo': '{count}h ago',
    'dashboard.recentActivity.daysAgo': '{count}d ago',
    'dashboard.recentActivity.empty': 'No recent activity',
    'dashboard.emptyState.title': 'Ready to create your professional resume?',
    'dashboard.emptyState.subtitle': 'Your first resume is just a click away. Choose a professional template and start your applications.',
    'dashboard.emptyState.createFirst': 'Create my first banner',
    'dashboard.features.fast': 'Fast',
    'dashboard.features.professional': 'Professional',
    'dashboard.features.responsive': 'Responsive',

    // Tabs
    'tabs.portfolios': 'My Portfolios',
    'tabs.resumes': 'My Resumes',
    'tabs.banners': 'My Banners',

    // Search & Actions
    'search.placeholder': 'Search...',
    'search.portfolioPlaceholder': 'Search portfolio...',
    'search.resumePlaceholder': 'Search resume...',
    'search.bannerPlaceholder': 'Search banner...',
    'action.edit': 'Edit',
    'action.delete': 'Delete',
    'action.duplicate': 'Duplicate',
    'action.preview': 'Preview',
    'action.export': 'Export',
    'action.exportJson': 'Export as JSON',
    'action.exportPdf': 'Export PDF',
    'action.download': 'Download',
    'action.downloadPdf': 'Download PDF',
    'action.share': 'Share',
    'action.publish': 'Publish',
    'action.save': 'Save',
    'action.saving': 'Saving...',
    'action.add': 'Add',
    'action.close': 'Close',

    // Confirmations
    'confirm.delete.title': 'Confirm deletion',
    'confirm.delete.message': 'Are you sure you want to delete this item?',
    'confirm.logout.title': 'Logout',
    'confirm.logout.message': 'Are you sure you want to logout?',
    'confirm.yes': 'Yes',
    'confirm.no': 'No',

    // Help
    'help.title': 'Help',
    'help.guide': 'Help Guide',

    // Toast messages
    'toast.success.created': 'Created successfully!',
    'toast.success.updated': 'Updated successfully!',
    'toast.success.deleted': 'Deleted successfully!',
    'toast.success.exported': 'Exported successfully!',
    'toast.success.duplicated': 'Duplicated successfully!',
    'toast.success.shared': 'Sharing started!',
    'toast.success.linkCopied': 'Link copied to clipboard!',
    'toast.info.pdfComingSoon': 'PDF export feature coming soon',
    'toast.error.generic': 'An error occurred',
    'toast.error.loading': 'Error loading',
    'toast.error.notLoggedIn': 'You must be logged in',
    'toast.error.notOwner': 'You can only modify your own items',
    'toast.error.permission': 'Permission denied',
    'toast.error.notFound': 'Item not found',
    'toast.error.delete': 'Error deleting',
    'toast.error.duplicate': 'Error duplicating',
    'toast.error.share': 'Error sharing',
    'toast.info.downloadComingSoon': 'Download feature coming soon',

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

    // Banner Editor
    'banner.editor.title': 'Banner Editor',
    'banner.editor.export': 'Export',
    'banner.editor.exporting': 'Exporting...',
    'banner.editor.save': 'Save',
    'banner.editor.saving': 'Saving...',
    'banner.editor.saved': 'Banner saved!',
    'banner.editor.saveError': 'Error saving banner',
    'banner.editor.preview': 'Preview',
    'banner.editor.previewLinkedin': 'LinkedIn Preview',
    'banner.editor.edit': 'Edit',
    'banner.editor.backToDashboard': 'Back to dashboard',
    'banner.editor.undo': 'Undo (Ctrl+Z)',
    'banner.editor.redo': 'Redo (Ctrl+Shift+Z)',
    'banner.editor.autoDraft': 'Auto-saved draft',
    'banner.panel.templates': 'Templates',
    'banner.panel.text': 'Text',
    'banner.panel.background': 'Background',
    'banner.panel.profile': 'Profile',
    'banner.panel.images': 'Images',
    'banner.panel.icons': 'Icons',
    'banner.panel.layers': 'Layers',
    'banner.panel.contacts': 'Contacts',
    'banner.contacts.title': 'Contacts & Social',
    'banner.contacts.subtitle': 'Add your contact links to the banner.',
    'banner.contacts.showOnBanner': 'Show on banner',
    'banner.contacts.iconsWillAppear': 'Contact icons will appear',
    'banner.contacts.tip': 'Filled contacts will appear as clickable icons on your exported banner.',
    'banner.contacts.add': 'Add',
    'banner.images.title': 'Images',
    'banner.images.subtitle': 'Add photos to your design',
    'banner.images.profilePhoto': 'Profile Photo',
    'banner.images.importProfile': 'Import profile photo',
    'banner.images.profileFormat': 'PNG, JPG (square recommended)',
    'banner.images.backgroundImage': 'Background Image',
    'banner.images.importImage': 'Import an image',
    'banner.images.imageFormat': 'PNG, JPG or SVG',
    'banner.images.library': 'Library',
    'banner.images.delete': 'Delete',
    'banner.images.edit': 'Edit',
    'banner.text.color': 'Text Color',
    'banner.text.title': 'Profile & Content',
    'banner.text.description': 'Edit texts and colors on your banner.',
    'banner.text.mainTitle': 'Main Title',
    'banner.text.titlePlaceholder': 'Ex: My Name',
    'banner.text.titleHint': 'Displayed large on the banner.',
    'banner.text.subtitle': 'Subtitle / Role',
    'banner.text.subtitlePlaceholder': 'Ex: Full Stack Developer',
    'banner.text.subtitleHint': 'A brief description or your current position.',
    'banner.text.customColor': 'Custom color',
    'banner.text.colorHint': 'Choose the text color on the banner.',
    'banner.text.addHeading': 'Add heading',
    'banner.text.addSubheading': 'Add subheading',
    'banner.text.addBody': 'Add body text',
    'banner.text.defaultHeading': 'Big Heading',
    'banner.text.defaultSubheading': 'Subheading',
    'banner.text.defaultBody': 'Your text here',
    'banner.text.tip': 'Tip: You can move and resize text directly on the banner.',
    'banner.background.title': 'Background',
    'banner.background.description': 'Customize your banner background.',
    'banner.background.solidColors': 'Solid Colors',
    'banner.background.custom': 'Custom',
    'banner.background.gradients': 'Premium Gradients',
    'banner.icons.title': 'Icons',
    'banner.icons.description': 'Add technology icons to your banner.',
    'banner.icons.search': 'Search for an icon...',
    'banner.icons.maxReached': 'Maximum 6 icons allowed on the banner',
    'banner.icons.alreadyAdded': 'This icon is already added',
    'banner.properties.text': 'Text',
    'banner.properties.image': 'Image',
    'banner.properties.element': 'Element',
    'banner.properties.duplicate': 'Duplicate',
    'banner.properties.delete': 'Delete',
    'banner.properties.x': 'X',
    'banner.properties.y': 'Y',
    'banner.properties.width': 'Width',
    'banner.properties.height': 'Height',
    'banner.properties.rotation': 'Rotation',
    'banner.properties.opacity': 'Opacity',
    'banner.properties.content': 'Content',
    'banner.properties.color': 'Color',
    'banner.properties.fontSize': 'Size (px)',
    'banner.properties.fontWeight': 'Weight',
    'banner.properties.weightNormal': 'Normal',
    'banner.properties.weightBold': 'Bold',
    'banner.properties.weightLight': 'Light',
    'banner.properties.weightSemibold': 'Semi-bold',
    'banner.properties.weightExtrabold': 'Extra-bold',
    'banner.properties.alignment': 'Alignment',
    'banner.properties.layering': 'Layering',
    'banner.properties.bringToFront': 'Bring to front',
    'banner.properties.sendToBack': 'Send to back',

    // Common
    'common.loading': 'Loading...',
    'common.save': 'Save',
    'common.cancel': 'Cancel',
    'common.french': 'French',
    'common.english': 'English',
    'common.close': 'Close',
    'common.create': 'Create',
    'common.back': 'Back',
    'common.next': 'Next',
    'common.previous': 'Previous',
    'common.done': 'Done',
    'common.or': 'or',
    'common.and': 'and',

    // Sort
    'sort.newest': 'Newest',
    'sort.oldest': 'Oldest',
    'sort.titleAsc': 'Title (A-Z)',
    'sort.titleDesc': 'Title (Z-A)',
    'sort.applied': 'Sort applied',
    'sort.sortPortfolios': 'Sort portfolios',
    'sort.sortResumes': 'Sort resumes',
    'sort.sortBanners': 'Sort banners',

    // Descriptions
    'description.portfolios': 'Create and manage your professional portfolios with ease',
    'description.resumes': 'Create and manage your professional resumes for your applications',
    'description.banners': 'Create and manage your professional LinkedIn banners',
    'loading.portfolios': 'Loading your portfolios...',
    'loading.resumes': 'Loading your resumes...',
    'loading.banners': 'Loading your banners...',
    'found.portfolios': 'portfolio(s) found',
    'found.resumes': 'resume(s) found',
    'found.banners': 'banner(s) found',
    
    // Empty State
    'emptyState.portfolios.title': 'Ready to create something amazing?',
    'emptyState.portfolios.subtitle': 'Your first portfolio is just one click away. Choose a template that suits you and start impressing the world.',
    'emptyState.portfolios.cta': 'Create my first portfolio',
    'emptyState.resumes.title': 'Ready to create your professional resume?',
    'emptyState.resumes.subtitle': 'Your first resume is just one click away. Choose a professional template and start your applications.',
    'emptyState.resumes.cta': 'Create my first resume',
    'emptyState.banners.title': 'Ready to create your LinkedIn banner?',
    'emptyState.banners.subtitle': 'Your first banner is just one click away. Choose an eye-catching design to stand out.',
    'emptyState.banners.cta': 'Create my first banner',
    'emptyState.features.fast': 'Fast',
    'emptyState.features.fastDesc': 'Create your portfolio in 15 minutes',
    'emptyState.features.professional': 'Professional',
    'emptyState.features.professionalDesc': 'Templates designed by experts',
    'emptyState.features.responsive': 'Responsive',
    'emptyState.features.responsiveDesc': 'Perfect on mobile and desktop',
  },
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const { i18n, t: i18nT } = useTranslation();
  const [language, setLanguageState] = useState<Language>(() => {
    const saved = localStorage.getItem('app-language');
    return (saved === 'fr' || saved === 'en') ? saved : 'fr';
  });

  useEffect(() => {
    // Synchroniser la langue avec i18next au montage
    i18n.changeLanguage(language);
    localStorage.setItem('app-language', language);
    localStorage.setItem('language', language); // Pour i18next
    document.documentElement.lang = language;
  }, [language, i18n]);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    i18n.changeLanguage(lang);
    localStorage.setItem('app-language', lang);
    localStorage.setItem('language', lang);
    document.documentElement.lang = lang;
  };

  const toggleLanguage = () => {
    const newLang = language === 'fr' ? 'en' : 'fr';
    setLanguage(newLang);
  };

  // Fonction de traduction - utilise le système legacy en priorité pour assurer la cohérence
  const t = (key: string, options?: Record<string, string | number>): string => {
    // Utiliser le système legacy qui est complet et bien synchronisé
    const legacyTranslation = translations[language][key as keyof typeof translations['fr']];
    if (legacyTranslation) {
      // Gérer les interpolations basiques
      if (options && typeof legacyTranslation === 'string') {
        let result = legacyTranslation;
        Object.keys(options).forEach(optKey => {
          result = result.replace(`{{${optKey}}}`, String(options[optKey]));
        });
        return result;
      }
      return legacyTranslation;
    }

    // Fallback sur i18next si pas trouvé dans le système legacy
    const i18nTranslation = i18nT(key, options);
    if (i18nTranslation !== key) {
      return String(i18nTranslation);
    }

    // Retourner la clé si rien trouvé (pour debug)
    console.warn(`[i18n] Missing translation for key: "${key}" in language: "${language}"`);
    return key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, toggleLanguage, t }}>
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
