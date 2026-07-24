import { SEO } from '../common/SEO';
import { useDarkMode } from '../../hooks/useDarkMode';
import { useLanguage } from '../../contexts/LanguageContext';
import { getLogoPath } from '../../utils/logo';
import { Shield, Lock, Eye, Database, Globe, Mail, CheckCircle, AlertTriangle } from 'lucide-react';

export function PrivacyPolicy() {
  const { isDark } = useDarkMode();
  const { language } = useLanguage();

  const content = {
    fr: {
      title: "Politique de Confidentialité",
      subtitle: "Votre vie privée est notre priorité absolue",
      lastUpdated: "Dernière mise à jour : 29 janvier 2026",
      effectiveDate: "Date d'entrée en vigueur : 29 janvier 2026",
      sections: [
        {
          icon: Globe,
          title: "1. Introduction",
          content: "Chez SnapFolioo, nous prenons votre vie privée très au sérieux. Cette politique de confidentialité explique en détail comment nous collectons, utilisons et protégeons vos informations personnelles lorsque vous utilisez notre plateforme de création de portfolios professionnels, de CVs et de bannières LinkedIn.",
          highlight: "Notre engagement : Transparence totale sur l'utilisation de vos données."
        },
        {
          icon: Database,
          title: "2. Collecte des Informations",
          content: "Nous collectons uniquement les informations nécessaires pour vous offrir la meilleure expérience possible :\n\n• **Informations de compte** : Votre nom, prénom, adresse e-mail et photo de profil\n• **Contenu créé** : Vos portfolios, CVs, bannières LinkedIn, images et textes personnels\n• **Données d'utilisation** : Statistiques d'utilisation, préférences et habitudes de navigation\n• **Informations techniques** : Adresse IP, type de navigateur, système d'exploitation et appareil utilisé\n• **Données d'authentification** : Token d'accès Google pour une connexion sécurisée",
          highlight: "Nous collectons uniquement ce qui est essentiel."
        },
        {
          icon: Lock,
          title: "3. Utilisation des Informations",
          content: "Vos informations sont utilisées exclusivement pour :\n\n• ✅ Fournir et améliorer continuellement nos services\n• ✅ Personnaliser votre expérience utilisateur\n• ✅ Créer et gérer vos portfolios, CVs et bannières\n• ✅ Envoyer des notifications importantes (sécurité, mises à jour)\n• ✅ Analyser l'utilisation pour améliorer nos fonctionnalités\n• ✅ Prévenir les abus et protéger nos services",
          highlight: "Aucune utilisation à des fins publicitaires ou commerciales."
        },
        {
          icon: Eye,
          title: "4. Partage des Données",
          content: "Nous ne vendons JAMAIS vos données personnelles à des tiers. Nous pouvons partager vos informations uniquement dans les cas suivants :\n\n• **Avec votre consentement explicite** : Vous avez le contrôle total\n• **Pour fournir nos services** : Via Supabase pour l'hébergement sécurisé\n• **Obligations légales** : Si requis par la loi pour protéger nos droits\n• **Prestataires de confiance** : Avec des partenaires tiers vérifiés\n• **Transferts d'entreprise** : En cas de fusion ou acquisition",
          highlight: "Vos données ne sont jamais vendues."
        },
        {
          icon: Shield,
          title: "5. Sécurité des Données",
          content: "Nous mettons en œuvre des mesures de sécurité de pointe :\n\n• 🔒 **Chiffrement** : Données chiffrées en transit et au repos\n• 🔐 **Authentification** : Connexion sécurisée via Google OAuth 2.0\n• 🛡️ **Contrôles d'accès** : Accès strictement limité et surveillé\n• 🔍 **Audits réguliers** : Vérifications de sécurité périodiques\n• ✅ **Conformité RGPD** : Respect strict des réglementations européennes",
          highlight: "Sécurité de niveau entreprise pour vos données."
        },
        {
          icon: CheckCircle,
          title: "6. Vos Droits",
          content: "Conformément au RGPD, vous disposez des droits suivants :\n\n• 👁️ **Droit d'accès** : Consulter vos données personnelles\n• ✏️ **Droit de rectification** : Corriger des informations inexactes\n• 🗑️ **Droit à l'effacement** : Supprimer votre compte et vos données\n• 📥 **Droit à la portabilité** : Exporter vos données\n• ⛔ **Droit d'opposition** : S'opposer au traitement de vos données\n• ↩️ **Droit de retrait** : Retirer votre consentement à tout moment\n\nPour exercer ces droits, contactez-nous à : **zoubeiribrahima@gmail.com**",
          highlight: "Contrôle total sur vos données personnelles."
        }
      ]
    },
    en: {
      title: "Privacy Policy",
      subtitle: "Your privacy is our absolute priority",
      lastUpdated: "Last updated: January 29, 2026",
      effectiveDate: "Effective date: January 29, 2026",
      sections: [
        {
          icon: Globe,
          title: "1. Introduction",
          content: "At SnapFolioo, we take your privacy very seriously. This privacy policy explains in detail how we collect, use and protect your personal information when you use our platform for creating professional portfolios, CVs and LinkedIn banners.",
          highlight: "Our commitment: Complete transparency on data usage."
        },
        {
          icon: Database,
          title: "2. Information Collection",
          content: "We only collect information necessary to provide you with the best possible experience:\n\n• **Account information**: Your name, email address and profile photo\n• **Created content**: Your portfolios, CVs, LinkedIn banners, images and personal texts\n• **Usage data**: Usage statistics, preferences and browsing habits\n• **Technical information**: IP address, browser type, operating system and device used\n• **Authentication data**: Google access token for secure login",
          highlight: "We only collect what is essential."
        },
        {
          icon: Lock,
          title: "3. Use of Information",
          content: "Your information is used exclusively for:\n\n• ✅ Providing and continuously improving our services\n• ✅ Personalizing your user experience\n• ✅ Creating and managing your portfolios, CVs and banners\n• ✅ Sending important notifications (security, updates)\n• ✅ Analyzing usage to improve our features\n• ✅ Preventing abuse and protecting our services",
          highlight: "No use for advertising or commercial purposes."
        },
        {
          icon: Eye,
          title: "4. Data Sharing",
          content: "We NEVER sell your personal data to third parties. We may share your information only in the following cases:\n\n• **With your explicit consent**: You have full control\n• **To provide our services**: Via Supabase for secure hosting\n• **Legal obligations**: If required by law to protect our rights\n• **Trusted providers**: With verified third-party partners\n• **Business transfers**: In case of merger or acquisition",
          highlight: "Your data is never sold."
        },
        {
          icon: Shield,
          title: "5. Data Security",
          content: "We implement state-of-the-art security measures:\n\n• 🔒 **Encryption**: Data encrypted in transit and at rest\n• 🔐 **Authentication**: Secure login via Google OAuth 2.0\n• 🛡️ **Access controls**: Strictly limited and monitored access\n• 🔍 **Regular audits**: Periodic security checks\n• ✅ **GDPR compliance**: Strict compliance with European regulations",
          highlight: "Enterprise-level security for your data."
        },
        {
          icon: CheckCircle,
          title: "6. Your Rights",
          content: "Under GDPR, you have the following rights:\n\n• 👁️ **Right of access**: View your personal data\n• ✏️ **Right to rectification**: Correct inaccurate information\n• 🗑️ **Right to erasure**: Delete your account and data\n• 📥 **Right to portability**: Export your data\n• ⛔ **Right to object**: Object to processing of your data\n• ↩️ **Right to withdraw**: Withdraw your consent at any time\n\nTo exercise these rights, contact us at: **zoubeiribrahima@gmail.com**",
          highlight: "Full control over your personal data."
        }
      ]
    }
  };

  const currentContent = content[language as keyof typeof content];

  return (
    <div className="min-h-screen bg-gradient-to-br from-neutral-50 to-neutral-100 dark:from-neutral-950 dark:to-neutral-900 transition-colors">
      <SEO
        title={`${currentContent.title} - SnapFolioo`}
        description={currentContent.subtitle}
        url="https://snapfolioo.com/privacy"
      />

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 dark:bg-neutral-900/90 backdrop-blur-xl border-b border-neutral-200 dark:border-neutral-800 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <a href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity group">
              <img
                src={getLogoPath(isDark)}
                alt="SnapFolioo"
                className="w-8 h-8 object-contain group-hover:scale-105 transition-transform"
              />
              <span className="text-xl font-bold text-neutral-900 dark:text-white">
                SnapFolioo
              </span>
            </a>

            {/* Actions */}
            <div className="flex items-center gap-2 sm:gap-3">
              <a
                href="/"
                className="px-3 sm:px-4 py-2 text-sm font-medium text-neutral-600 dark:text-neutral-300 hover:text-neutral-900 dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-neutral-800 rounded-lg transition-all"
              >
                {language === 'fr' ? 'Accueil' : 'Home'}
              </a>
              <a
                href="/terms"
                className="px-3 sm:px-4 py-2 text-sm font-medium text-neutral-600 dark:text-neutral-300 hover:text-neutral-900 dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-neutral-800 rounded-lg transition-all"
              >
                {language === 'fr' ? 'Conditions' : 'Terms'}
              </a>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="pt-24 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br from-blue-500 to-purple-600 text-white mb-6 shadow-lg shadow-blue-500/25">
              <Shield className="w-10 h-10" />
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-neutral-900 dark:text-white mb-4 tracking-tight">
              {currentContent.title}
            </h1>
            <p className="text-xl sm:text-2xl text-neutral-600 dark:text-neutral-400 mb-6 max-w-2xl mx-auto">
              {currentContent.subtitle}
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 text-sm text-neutral-500 dark:text-neutral-500">
              <span className="inline-flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-500" />
                {currentContent.lastUpdated}
              </span>
              <span className="hidden sm:inline">•</span>
              <span className="inline-flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-blue-500" />
                {currentContent.effectiveDate}
              </span>
            </div>
          </div>

          {/* Sections */}
          <div className="space-y-6 sm:space-y-8">
            {currentContent.sections.map((section, index) => {
              const Icon = section.icon;
              return (
                <div
                  key={index}
                  className="bg-white dark:bg-neutral-800/70 rounded-2xl p-6 sm:p-8 border border-neutral-200 dark:border-neutral-700 hover:border-blue-500/50 dark:hover:border-blue-500/50 hover:shadow-xl hover:shadow-blue-500/10 transition-all duration-300"
                >
                  <div className="flex flex-col sm:flex-row items-start gap-4 sm:gap-6">
                    <div className="flex-shrink-0 w-14 h-14 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center shadow-lg shadow-blue-500/25">
                      <Icon className="w-7 h-7 text-white" />
                    </div>
                    <div className="flex-1">
                      <h2 className="text-xl sm:text-2xl font-bold text-neutral-900 dark:text-white mb-4">
                        {section.title}
                      </h2>
                      <div className="prose prose-neutral dark:prose-invert max-w-none">
                        <p className="text-neutral-600 dark:text-neutral-400 whitespace-pre-line leading-relaxed text-sm sm:text-base">
                          {section.content}
                        </p>
                      </div>
                      {section.highlight && (
                        <div className="mt-4 p-3 bg-blue-50 dark:bg-blue-900/20 border-l-4 border-blue-500 rounded-r-lg">
                          <p className="text-sm font-medium text-blue-700 dark:text-blue-300">
                            {section.highlight}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Contact Section */}
          <div className="mt-12 sm:mt-16 bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600 rounded-2xl p-8 sm:p-10 text-center shadow-2xl shadow-purple-500/25">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-white/20 text-white mb-6">
              <Mail className="w-8 h-8" />
            </div>
            <h3 className="text-2xl sm:text-3xl font-bold text-white mb-4">
              {language === 'fr' ? 'Questions ou préoccupations ?' : 'Questions or concerns?'}
            </h3>
            <p className="text-white/90 mb-8 text-base sm:text-lg max-w-xl mx-auto">
              {language === 'fr'
                ? 'N\'hésitez pas à nous contacter pour toute question concernant cette politique de confidentialité. Notre équipe vous répondra dans les plus brefs délais.'
                : 'Feel free to contact us with any questions about this privacy policy. Our team will respond to you as soon as possible.'}
            </p>
            <a
              href="mailto:zoubeiribrahima@gmail.com"
              className="inline-flex items-center gap-3 px-8 py-4 bg-white text-blue-600 font-bold rounded-xl hover:bg-neutral-100 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1"
            >
              <Mail className="w-5 h-5" />
              <span className="text-lg">zoubeiribrahima@gmail.com</span>
            </a>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="py-12 px-4 sm:px-6 lg:px-8 bg-white dark:bg-neutral-900 border-t border-neutral-200 dark:border-neutral-800">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2">
              <img
                src={getLogoPath(isDark)}
                alt="SnapFolioo"
                className="w-6 h-6 object-contain"
              />
              <span className="text-sm font-bold text-neutral-900 dark:text-white">
                SnapFolioo
              </span>
            </div>
            <div className="flex items-center gap-6 text-sm text-neutral-500 dark:text-neutral-400">
              <a
                href="/"
                className="hover:text-neutral-900 dark:hover:text-white transition-colors"
              >
                {language === 'fr' ? 'Accueil' : 'Home'}
              </a>
              <a
                href="/privacy"
                className="hover:text-neutral-900 dark:hover:text-white transition-colors"
              >
                {language === 'fr' ? 'Confidentialité' : 'Privacy'}
              </a>
              <a
                href="/terms"
                className="hover:text-neutral-900 dark:hover:text-white transition-colors"
              >
                {language === 'fr' ? 'Conditions' : 'Terms'}
              </a>
            </div>
          </div>
          <div className="mt-6 pt-6 border-t border-neutral-200 dark:border-neutral-800 text-center">
            <p className="text-neutral-500 dark:text-neutral-400 text-sm">
              © {new Date().getFullYear()} SnapFolioo. {language === 'fr' ? 'Tous droits réservés.' : 'All rights reserved.'}
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
