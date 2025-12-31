import { useState } from 'react';
import { ArrowLeft, Moon, Sun, Globe, FileText, Shield, ChevronRight, Check } from 'lucide-react';
import { useDarkMode } from '../../hooks/useDarkMode';
import { useLanguage } from '../../contexts/LanguageContext';

interface SettingsProps {
  onBack: () => void;
}

export function Settings({ onBack }: SettingsProps) {
  const { isDark, toggle: toggleDarkMode } = useDarkMode();
  const { language, setLanguage, t } = useLanguage();
  const [showTerms, setShowTerms] = useState(false);
  const [showPrivacy, setShowPrivacy] = useState(false);

  return (
    <div className="min-h-screen bg-white dark:bg-black overflow-y-auto">
      {/* Header - Responsive */}
      <div className="sticky top-0 z-50 bg-white/80 dark:bg-black/80 backdrop-blur-lg border-b border-neutral-200 dark:border-neutral-800">
        <div className="max-w-4xl mx-auto px-3 sm:px-4 lg:px-6 py-3 sm:py-4">
          <div className="flex items-center gap-2 sm:gap-4">
            <button
              onClick={onBack}
              className="min-w-[44px] min-h-[44px] p-2 hover:bg-neutral-100 dark:hover:bg-neutral-900 rounded-lg transition-colors flex items-center justify-center"
              aria-label={t('settings.back')}
            >
              <ArrowLeft className="w-5 h-5 sm:w-6 sm:h-6 text-neutral-900 dark:text-white" />
            </button>
            <div className="flex-1 min-w-0">
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-neutral-900 dark:text-white truncate">
                {t('settings.title')}
              </h1>
              <p className="text-xs sm:text-sm text-neutral-500 dark:text-neutral-400 mt-0.5 truncate">
                Gérez vos préférences d'application
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Content - Responsive */}
      <div className="max-w-4xl mx-auto px-3 sm:px-4 lg:px-6 py-4 sm:py-6 lg:py-8 space-y-4 sm:space-y-6">

        {/* Apparence Section - Fully Responsive */}
        <section className="bg-white dark:bg-neutral-900 rounded-xl sm:rounded-2xl border border-neutral-200 dark:border-neutral-800 overflow-hidden transition-all duration-300 hover:border-brand-500/30">
          {/* Section Header */}
          <div className="p-4 sm:p-5 lg:p-6 border-b border-neutral-200 dark:border-neutral-800">
            <div className="flex items-start sm:items-center gap-3">
              <div className="p-2.5 bg-gradient-to-br from-purple-600 to-indigo-600 rounded-lg flex-shrink-0 shadow-md">
                {isDark ? (
                  <Moon className="w-5 h-5 sm:w-6 sm:h-6 text-white" strokeWidth={2.5} />
                ) : (
                  <Sun className="w-5 h-5 sm:w-6 sm:h-6 text-white" strokeWidth={2.5} />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <h2 className="text-lg sm:text-xl font-bold text-neutral-900 dark:text-white">
                  {t('settings.appearance')}
                </h2>
                <p className="text-xs sm:text-sm text-neutral-500 dark:text-neutral-400 mt-1">
                  {t('settings.currentTheme')} : {isDark ? t('settings.darkMode') : t('settings.lightMode')}
                </p>
              </div>
            </div>
          </div>

          {/* Toggle Control - Mobile Optimized */}
          <div className="p-4 sm:p-5 lg:p-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-0 sm:justify-between">
              <div className="flex-1 min-w-0">
                <h3 className="text-sm sm:text-base font-semibold text-neutral-900 dark:text-white mb-1">
                  {isDark ? t('settings.darkMode') : t('settings.lightMode')}
                </h3>
                <p className="text-xs sm:text-sm text-neutral-500 dark:text-neutral-400">
                  Basculer entre le mode clair et sombre
                </p>
              </div>

              {/* Toggle Switch - Enhanced Design */}
              <button
                onClick={toggleDarkMode}
                className={`relative inline-flex min-h-[44px] h-11 w-20 sm:h-10 sm:w-20 items-center rounded-full transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:ring-offset-2 flex-shrink-0 shadow-md ${
                  isDark
                    ? 'bg-gradient-to-r from-purple-600 to-indigo-600'
                    : 'bg-neutral-300 dark:bg-neutral-700'
                }`}
                aria-label="Toggle dark mode"
              >
                <span
                  className={`inline-block h-9 w-9 sm:h-8 sm:w-8 transform rounded-full bg-white shadow-lg transition-all duration-300 flex items-center justify-center ${
                    isDark ? 'translate-x-10 sm:translate-x-11' : 'translate-x-1'
                  }`}
                >
                  {isDark ? (
                    <Moon className="w-4 h-4 text-purple-600" strokeWidth={2.5} />
                  ) : (
                    <Sun className="w-4 h-4 text-amber-500" strokeWidth={2.5} />
                  )}
                </span>
              </button>
            </div>

            {/* Theme Preview - Enhanced Design */}
            <div className="mt-5 sm:mt-6 grid grid-cols-2 gap-3 sm:gap-4">
              <button
                className={`p-4 sm:p-5 rounded-xl border-2 cursor-pointer transition-all duration-200 min-h-[140px] sm:min-h-[160px] relative overflow-hidden ${
                  !isDark
                    ? 'border-purple-500 bg-white shadow-lg'
                    : 'border-neutral-300 dark:border-neutral-700 bg-neutral-100 dark:bg-neutral-800 hover:border-neutral-400 dark:hover:border-neutral-600 active:scale-[0.98]'
                }`}
                onClick={() => !isDark || toggleDarkMode()}
                aria-label="Switch to light mode"
              >
                <div className="flex items-center justify-between mb-3">
                  <Sun className="w-6 h-6 sm:w-7 sm:h-7 text-amber-500" strokeWidth={2.5} />
                  {!isDark && (
                    <div className="absolute top-3 right-3">
                      <Check className="w-5 h-5 sm:w-6 sm:h-6 text-purple-600" strokeWidth={3} />
                    </div>
                  )}
                </div>
                <p className="text-sm sm:text-base font-bold text-neutral-900 mb-3">
                  {t('settings.lightMode')}
                </p>
                <div className="mt-3 space-y-2">
                  <div className="h-2 bg-neutral-300 rounded w-3/4"></div>
                  <div className="h-2 bg-neutral-200 rounded w-1/2"></div>
                </div>
              </button>

              <button
                className={`p-4 sm:p-5 rounded-xl border-2 cursor-pointer transition-all duration-200 min-h-[140px] sm:min-h-[160px] relative overflow-hidden ${
                  isDark
                    ? 'border-purple-500 bg-neutral-900 shadow-lg'
                    : 'border-neutral-300 dark:border-neutral-700 bg-neutral-800 hover:border-neutral-400 dark:hover:border-neutral-600 active:scale-[0.98]'
                }`}
                onClick={() => isDark || toggleDarkMode()}
                aria-label="Switch to dark mode"
              >
                <div className="flex items-center justify-between mb-3">
                  <Moon className="w-6 h-6 sm:w-7 sm:h-7 text-indigo-400" strokeWidth={2.5} />
                  {isDark && (
                    <div className="absolute top-3 right-3">
                      <Check className="w-5 h-5 sm:w-6 sm:h-6 text-purple-400" strokeWidth={3} />
                    </div>
                  )}
                </div>
                <p className="text-sm sm:text-base font-bold text-white mb-3">
                  {t('settings.darkMode')}
                </p>
                <div className="mt-3 space-y-2">
                  <div className="h-2 bg-neutral-700 rounded w-3/4"></div>
                  <div className="h-2 bg-neutral-600 rounded w-1/2"></div>
                </div>
              </button>
            </div>
          </div>
        </section>

        {/* Langue Section - Fully Responsive */}
        <section className="bg-white dark:bg-neutral-900 rounded-xl sm:rounded-2xl border border-neutral-200 dark:border-neutral-800 overflow-hidden transition-all duration-300 hover:border-brand-500/30">
          {/* Section Header */}
          <div className="p-4 sm:p-5 lg:p-6 border-b border-neutral-200 dark:border-neutral-800">
            <div className="flex items-start sm:items-center gap-3">
              <div className="p-2.5 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex-shrink-0 shadow-md">
                <Globe className="w-5 h-5 sm:w-6 sm:h-6 text-white" strokeWidth={2.5} />
              </div>
              <div className="flex-1 min-w-0">
                <h2 className="text-lg sm:text-xl font-bold text-neutral-900 dark:text-white">
                  {t('settings.language')}
                </h2>
                <p className="text-xs sm:text-sm text-neutral-500 dark:text-neutral-400 mt-1">
                  {t('settings.currentLanguage')} : {language === 'fr' ? t('common.french') : t('common.english')}
                </p>
              </div>
            </div>
          </div>

          {/* Language Selection - Mobile Optimized */}
          <div className="p-4 sm:p-5 lg:p-6">
            <p className="text-xs sm:text-sm text-neutral-500 dark:text-neutral-400 mb-4">
              {t('settings.languageDescription')}
            </p>

            {/* Language Buttons - Enhanced Design */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
              <button
                onClick={() => setLanguage('fr')}
                className={`min-h-[100px] p-4 rounded-xl border-2 transition-all duration-200 text-left active:scale-[0.98] relative ${
                  language === 'fr'
                    ? 'border-purple-500 bg-neutral-900 dark:bg-neutral-900 shadow-lg'
                    : 'border-neutral-200 dark:border-neutral-700 bg-neutral-100 dark:bg-neutral-800 hover:border-neutral-300 dark:hover:border-neutral-600'
                }`}
                aria-label="Select French language"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-3xl sm:text-4xl">🇫🇷</span>
                  {language === 'fr' && (
                    <div className="absolute top-3 right-3">
                      <Check className="w-5 h-5 sm:w-6 sm:h-6 text-purple-400" strokeWidth={3} />
                    </div>
                  )}
                </div>
                <p className="text-base sm:text-lg font-bold text-neutral-900 dark:text-white mb-1">
                  {t('common.french')}
                </p>
                <p className="text-xs sm:text-sm text-neutral-500 dark:text-neutral-400">
                  France - Français
                </p>
              </button>

              <button
                onClick={() => setLanguage('en')}
                className={`min-h-[100px] p-4 rounded-xl border-2 transition-all duration-200 text-left active:scale-[0.98] relative ${
                  language === 'en'
                    ? 'border-purple-500 bg-neutral-900 dark:bg-neutral-900 shadow-lg'
                    : 'border-neutral-200 dark:border-neutral-700 bg-neutral-100 dark:bg-neutral-800 hover:border-neutral-300 dark:hover:border-neutral-600'
                }`}
                aria-label="Select English language"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-3xl sm:text-4xl">🇬🇧</span>
                  {language === 'en' && (
                    <div className="absolute top-3 right-3">
                      <Check className="w-5 h-5 sm:w-6 sm:h-6 text-purple-400" strokeWidth={3} />
                    </div>
                  )}
                </div>
                <p className="text-base sm:text-lg font-bold text-neutral-900 dark:text-white mb-1">
                  {t('common.english')}
                </p>
                <p className="text-xs sm:text-sm text-neutral-500 dark:text-neutral-400">
                  English - United Kingdom
                </p>
              </button>
            </div>
          </div>
        </section>

        {/* Légal Section - Fully Responsive */}
        <section className="bg-white dark:bg-neutral-900 rounded-xl sm:rounded-2xl border border-neutral-200 dark:border-neutral-800 overflow-hidden transition-all duration-300 hover:border-brand-500/30">
          {/* Section Header */}
          <div className="p-4 sm:p-5 lg:p-6 border-b border-neutral-200 dark:border-neutral-800">
            <div className="flex items-start sm:items-center gap-3">
              <div className="p-2.5 bg-gradient-to-br from-amber-500 to-orange-500 rounded-lg flex-shrink-0 shadow-md">
                <Shield className="w-5 h-5 sm:w-6 sm:h-6 text-white" strokeWidth={2.5} />
              </div>
              <div className="flex-1 min-w-0">
                <h2 className="text-lg sm:text-xl font-bold text-neutral-900 dark:text-white">
                  {t('settings.legal')}
                </h2>
                <p className="text-xs sm:text-sm text-neutral-500 dark:text-neutral-400 mt-1">
                  Informations légales et confidentialité
                </p>
              </div>
            </div>
          </div>

          {/* Legal Links - Enhanced Design */}
          <div className="p-4 sm:p-5 lg:p-6 space-y-3">
            <button
              onClick={() => setShowTerms(true)}
              className="w-full min-h-[80px] p-4 rounded-xl bg-neutral-100 dark:bg-neutral-800 hover:bg-neutral-200 dark:hover:bg-neutral-700 transition-all duration-200 flex items-center justify-between group active:scale-[0.98]"
              aria-label="View terms of service"
            >
              <div className="flex items-center gap-4 flex-1 min-w-0">
                <div className="p-2.5 bg-white dark:bg-neutral-900 rounded-lg flex-shrink-0">
                  <FileText className="w-5 h-5 text-neutral-600 dark:text-neutral-400" strokeWidth={2} />
                </div>
                <div className="text-left flex-1 min-w-0">
                  <p className="text-base sm:text-lg font-bold text-neutral-900 dark:text-white mb-1">
                    {t('settings.terms')}
                  </p>
                  <p className="text-xs sm:text-sm text-neutral-500 dark:text-neutral-400">
                    Dernière mise à jour : Décembre 2025
                  </p>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-neutral-400 group-hover:text-neutral-600 dark:group-hover:text-neutral-300 transition-colors flex-shrink-0 ml-2" strokeWidth={2.5} />
            </button>

            <button
              onClick={() => setShowPrivacy(true)}
              className="w-full min-h-[80px] p-4 rounded-xl bg-neutral-100 dark:bg-neutral-800 hover:bg-neutral-200 dark:hover:bg-neutral-700 transition-all duration-200 flex items-center justify-between group active:scale-[0.98]"
              aria-label="View privacy policy"
            >
              <div className="flex items-center gap-4 flex-1 min-w-0">
                <div className="p-2.5 bg-white dark:bg-neutral-900 rounded-lg flex-shrink-0">
                  <Shield className="w-5 h-5 text-neutral-600 dark:text-neutral-400" strokeWidth={2} />
                </div>
                <div className="text-left flex-1 min-w-0">
                  <p className="text-base sm:text-lg font-bold text-neutral-900 dark:text-white mb-1">
                    {t('settings.privacy')}
                  </p>
                  <p className="text-xs sm:text-sm text-neutral-500 dark:text-neutral-400">
                    Comment nous protégeons vos données
                  </p>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-neutral-400 group-hover:text-neutral-600 dark:group-hover:text-neutral-300 transition-colors flex-shrink-0 ml-2" strokeWidth={2.5} />
            </button>
          </div>
        </section>

        {/* App Info - Responsive */}
        <div className="text-center py-6 sm:py-8 space-y-2">
          <p className="text-sm sm:text-base text-neutral-500 dark:text-neutral-400 font-medium">
            SnapFolioo v1.0.0
          </p>
          <p className="text-xs sm:text-sm text-neutral-400 dark:text-neutral-500 px-4">
            Créez des portfolios époustouflants en quelques minutes
          </p>
        </div>

        {/* Bottom Safe Area for Mobile */}
        <div className="h-8 sm:h-0" aria-hidden="true"></div>
      </div>

      {/* Terms Modal - Fully Responsive */}
      {showTerms && (
        <LegalModal
          title="Conditions d'utilisation"
          onClose={() => setShowTerms(false)}
        >
          <div className="prose prose-sm sm:prose-base prose-neutral dark:prose-invert max-w-none">
            <h3 className="text-base sm:text-lg">1. Acceptation des conditions</h3>
            <p className="text-sm sm:text-base">
              En accédant et en utilisant SnapFolioo, vous acceptez d'être lié par ces conditions d'utilisation.
              Si vous n'acceptez pas ces conditions, veuillez ne pas utiliser notre service.
            </p>

            <h3 className="text-base sm:text-lg">2. Description du service</h3>
            <p className="text-sm sm:text-base">
              SnapFolioo est une plateforme de création de portfolios professionnels permettant aux utilisateurs
              de concevoir, personnaliser et publier leurs portfolios en ligne. Nous nous réservons le droit de
              modifier, suspendre ou interrompre tout ou partie du service à tout moment.
            </p>

            <h3 className="text-base sm:text-lg">3. Compte utilisateur</h3>
            <p className="text-sm sm:text-base">
              Pour utiliser SnapFolioo, vous devez créer un compte. Vous êtes responsable de :
            </p>
            <ul className="text-sm sm:text-base">
              <li>Maintenir la confidentialité de vos identifiants</li>
              <li>Toutes les activités effectuées sous votre compte</li>
              <li>Nous notifier immédiatement de toute utilisation non autorisée</li>
            </ul>

            <h3 className="text-base sm:text-lg">4. Propriété intellectuelle</h3>
            <p className="text-sm sm:text-base">
              Vous conservez tous les droits sur le contenu que vous créez. Cependant, en publiant votre portfolio,
              vous nous accordez une licence mondiale pour héberger, stocker et afficher votre contenu dans le
              cadre du service.
            </p>

            <h3 className="text-base sm:text-lg">5. Utilisation acceptable</h3>
            <p className="text-sm sm:text-base">
              Vous vous engagez à ne pas :
            </p>
            <ul className="text-sm sm:text-base">
              <li>Publier du contenu illégal, offensant ou inapproprié</li>
              <li>Violer les droits de propriété intellectuelle d'autrui</li>
              <li>Utiliser le service pour du spam ou des activités malveillantes</li>
              <li>Tenter d'accéder de manière non autorisée à nos systèmes</li>
            </ul>

            <h3 className="text-base sm:text-lg">6. Limitation de responsabilité</h3>
            <p className="text-sm sm:text-base">
              SnapFolioo est fourni "tel quel" sans garantie d'aucune sorte. Nous ne sommes pas responsables
              des dommages directs, indirects ou consécutifs résultant de l'utilisation du service.
            </p>

            <h3 className="text-base sm:text-lg">7. Modifications</h3>
            <p className="text-sm sm:text-base">
              Nous nous réservons le droit de modifier ces conditions à tout moment. Les modifications seront
              effectives dès leur publication sur cette page.
            </p>

            <h3 className="text-base sm:text-lg">8. Contact</h3>
            <p className="text-sm sm:text-base">
              Pour toute question concernant ces conditions, contactez-nous à : legal@snapfolioo.com
            </p>
          </div>
        </LegalModal>
      )}

      {/* Privacy Modal - Fully Responsive */}
      {showPrivacy && (
        <LegalModal
          title="Politique de confidentialité"
          onClose={() => setShowPrivacy(false)}
        >
          <div className="prose prose-sm sm:prose-base prose-neutral dark:prose-invert max-w-none">
            <h3 className="text-base sm:text-lg">1. Introduction</h3>
            <p className="text-sm sm:text-base">
              Chez SnapFolioo, nous prenons votre vie privée très au sérieux. Cette politique explique comment
              nous collectons, utilisons et protégons vos informations personnelles.
            </p>

            <h3 className="text-base sm:text-lg">2. Informations collectées</h3>
            <p className="text-sm sm:text-base">
              Nous collectons les informations suivantes :
            </p>
            <ul className="text-sm sm:text-base">
              <li>
                <strong>Informations de compte :</strong> Adresse email, nom d'utilisateur, mot de passe (chiffré)
              </li>
              <li>
                <strong>Contenu du portfolio :</strong> Textes, images, projets que vous créez
              </li>
              <li>
                <strong>Données d'utilisation :</strong> Pages visitées, fonctionnalités utilisées, temps passé
              </li>
              <li>
                <strong>Informations techniques :</strong> Adresse IP, type de navigateur, système d'exploitation
              </li>
            </ul>

            <h3 className="text-base sm:text-lg">3. Utilisation des données</h3>
            <p className="text-sm sm:text-base">
              Nous utilisons vos données pour :
            </p>
            <ul className="text-sm sm:text-base">
              <li>Fournir et améliorer nos services</li>
              <li>Personnaliser votre expérience</li>
              <li>Communiquer avec vous (mises à jour, support)</li>
              <li>Assurer la sécurité et prévenir la fraude</li>
              <li>Analyser l'utilisation du service (de manière anonymisée)</li>
            </ul>

            <h3 className="text-base sm:text-lg">4. Partage des données</h3>
            <p className="text-sm sm:text-base">
              Nous ne vendons jamais vos données personnelles. Nous pouvons partager vos informations uniquement :
            </p>
            <ul className="text-sm sm:text-base">
              <li>Avec votre consentement explicite</li>
              <li>Avec des prestataires de services (hébergement, analytics) sous contrat de confidentialité</li>
              <li>Si requis par la loi ou pour protéger nos droits légaux</li>
            </ul>

            <h3 className="text-base sm:text-lg">5. Sécurité des données</h3>
            <p className="text-sm sm:text-base">
              Nous mettons en œuvre des mesures de sécurité robustes :
            </p>
            <ul className="text-sm sm:text-base">
              <li>Chiffrement SSL/TLS pour toutes les communications</li>
              <li>Stockage sécurisé dans des centres de données certifiés</li>
              <li>Authentification forte et gestion des accès</li>
              <li>Sauvegardes régulières et plans de récupération</li>
              <li>Audits de sécurité périodiques</li>
            </ul>

            <h3 className="text-base sm:text-lg">6. Vos droits</h3>
            <p className="text-sm sm:text-base">
              Conformément au RGPD, vous avez le droit de :
            </p>
            <ul className="text-sm sm:text-base">
              <li>Accéder à vos données personnelles</li>
              <li>Rectifier les informations inexactes</li>
              <li>Supprimer votre compte et vos données</li>
              <li>Exporter vos données (portabilité)</li>
              <li>Vous opposer au traitement de vos données</li>
              <li>Retirer votre consentement à tout moment</li>
            </ul>

            <h3 className="text-base sm:text-lg">7. Cookies</h3>
            <p className="text-sm sm:text-base">
              Nous utilisons des cookies essentiels pour :
            </p>
            <ul className="text-sm sm:text-base">
              <li>Maintenir votre session connectée</li>
              <li>Mémoriser vos préférences (thème, langue)</li>
              <li>Améliorer les performances du site</li>
            </ul>
            <p className="text-sm sm:text-base">
              Vous pouvez désactiver les cookies dans votre navigateur, mais certaines fonctionnalités
              pourraient ne plus fonctionner correctement.
            </p>

            <h3 className="text-base sm:text-lg">8. Conservation des données</h3>
            <p className="text-sm sm:text-base">
              Nous conservons vos données aussi longtemps que votre compte est actif. Après suppression
              de votre compte, vos données sont définitivement effacées sous 30 jours.
            </p>

            <h3 className="text-base sm:text-lg">9. Modifications</h3>
            <p className="text-sm sm:text-base">
              Cette politique peut être mise à jour. Nous vous informerons des changements importants
              par email ou via une notification dans l'application.
            </p>

            <h3 className="text-base sm:text-lg">10. Contact</h3>
            <p className="text-sm sm:text-base">
              Pour toute question concernant vos données personnelles, contactez notre DPO à :
              privacy@snapfolioo.com
            </p>
          </div>
        </LegalModal>
      )}
    </div>
  );
}

// Legal Modal Component - Fully Responsive
function LegalModal({
  title,
  children,
  onClose,
}: {
  title: string;
  children: React.ReactNode;
  onClose: () => void;
}) {
  return (
    <div className="fixed inset-0 z-[9999] flex items-end sm:items-center justify-center bg-black/60 backdrop-blur-sm">
      <div className="bg-white dark:bg-neutral-900 rounded-t-2xl sm:rounded-2xl shadow-2xl w-full sm:max-w-3xl sm:mx-4 max-h-[92vh] sm:max-h-[90vh] overflow-hidden flex flex-col">
        {/* Header - Touch-friendly */}
        <div className="flex items-center justify-between p-4 sm:p-6 border-b border-neutral-200 dark:border-neutral-800 flex-shrink-0">
          <h2 className="text-lg sm:text-2xl font-bold text-neutral-900 dark:text-white pr-2 flex-1 min-w-0">
            {title}
          </h2>
          <button
            onClick={onClose}
            className="min-w-[44px] min-h-[44px] p-2 hover:bg-neutral-100 dark:hover:bg-neutral-800 rounded-lg transition-colors flex items-center justify-center flex-shrink-0"
            aria-label="Fermer"
          >
            <svg
              className="w-6 h-6 text-neutral-600 dark:text-neutral-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        {/* Content - Scrollable */}
        <div className="flex-1 overflow-y-auto overscroll-contain p-4 sm:p-6">
          <div className="text-neutral-700 dark:text-neutral-300">{children}</div>
        </div>

        {/* Footer - Touch-friendly Button */}
        <div className="p-4 sm:p-6 border-t border-neutral-200 dark:border-neutral-800 flex justify-end flex-shrink-0">
          <button
            onClick={onClose}
            className="min-h-[44px] w-full sm:w-auto px-6 py-3 sm:py-2.5 bg-brand-500 hover:bg-brand-600 active:bg-brand-700 text-white rounded-lg font-semibold transition-colors text-sm sm:text-base"
            aria-label="Close modal"
          >
            Fermer
          </button>
        </div>
      </div>
    </div>
  );
}
