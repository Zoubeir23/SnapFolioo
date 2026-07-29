import { SEO } from '../common/SEO';
import { useDarkMode } from '../../hooks/useDarkMode';
import { useLanguage } from '../../contexts/LanguageContext';
import { getLogoPath } from '../../utils/logo';
import { FileText, AlertCircle, CheckCircle, Scale, User, Mail, Shield, Info } from 'lucide-react';

export function TermsOfService() {
  const { isDark } = useDarkMode();
  const { language } = useLanguage();

  const content = {
    fr: {
      title: "Conditions d'Utilisation",
      subtitle: "Règles et directives pour utiliser SnapFolioo de manière responsable",
      lastUpdated: "Dernière mise à jour : 29 janvier 2026",
      effectiveDate: "Date d'entrée en vigueur : 29 janvier 2026",
      sections: [
        {
          icon: User,
          title: "1. Acceptation des Conditions",
          content: "En accédant à et en utilisant SnapFolioo, vous acceptez d'être lié par ces conditions d'utilisation. Si vous n'acceptez pas ces conditions, veuillez ne pas utiliser notre application.",
          highlight: "L'utilisation de SnapFolioo implique l'acceptation de ces conditions."
        },
        {
          icon: CheckCircle,
          title: "2. Description du Service",
          content: "SnapFolioo est une application web professionnelle qui permet aux utilisateurs de :\n\n• ✅ Créer des portfolios en ligne modernes et personnalisés\n• ✅ Générer des CVs professionnels et attrayants\n• ✅ Concevoir des bannières LinkedIn percutantes\n• ✅ Gérer et partager facilement vos créations\n• ✅ Exporter en HTML et PDF pour une utilisation flexible\n\nLe service est fourni « tel quel » sans aucune garantie explicite ou implicite.",
          highlight: "Service gratuit et accessible à tous."
        },
        {
          icon: AlertCircle,
          title: "3. Responsabilités de l'Utilisateur",
          content: "En utilisant SnapFolioo, vous vous engagez à respecter les règles suivantes :\n\n• ✅ **Fournir des informations exactes** : Toutes les données personnelles doivent être véridiques et à jour\n• ✅ **Respecter les droits d'autrui** : Ne pas violer la propriété intellectuelle ou les droits d'auteur\n• ✅ **Utilisation légale uniquement** : Interdiction d'utiliser le service à des fins illégales ou frauduleuses\n• ✅ **Contenu approprié** : Pas de contenu offensant, diffamatoire, haineux ou inapproprié\n• ✅ **Respect de la vie privée** : Ne pas publier d'informations privées de tiers sans consentement\n• ✅ **Sécurité du service** : Ne pas tenter de compromettre ou d'abuser du système",
          highlight: "Respectez les autres et la loi."
        },
        {
          icon: Scale,
          title: "4. Propriété Intellectuelle",
          content: "Les droits de propriété intellectuelle sont clairement définis :\n\n• 📄 **SnapFolioo conserve la propriété** de l'application, de son code source et de ses fonctionnalités\n• 🎨 **Vous conservez la propriété** du contenu que vous créez (portfolios, CVs, bannières)\n• 🔗 **Licence d'hébergement** : Vous nous accordez une licence pour héberger et afficher votre contenu\n• 🖼️ **Templates et éléments** : Les templates et éléments graphiques fournis restent notre propriété\n• 🚫 **Interdiction de reproduction** : Vous ne pouvez pas reproduire, modifier ou distribuer notre application sans autorisation écrite",
          highlight: "Vous possédez votre contenu, nous possédons la plateforme."
        },
        {
          icon: Shield,
          title: "5. Utilisation des Données",
          content: "La gestion de vos données est transparente et sécurisée :\n\n• 🔒 **Collecte et utilisation** : Conformément à notre Politique de Confidentialité\n• ☁️ **Stockage sécurisé** : Vos données sont hébergées de manière sécurisée via Supabase\n• 🗑️ **Droit à la suppression** : Vous pouvez supprimer votre compte et vos données à tout moment\n• 🚫 **Pas de vente** : Nous ne vendons pas vos données personnelles à des tiers\n• 🔐 **Authentification sécurisée** : Connexion via Google OAuth 2.0",
          highlight: "Vos données vous appartiennent, pas de vente à des tiers."
        },
        {
          icon: FileText,
          title: "6. Limitation de Responsabilité",
          content: "SnapFolioo ne peut être tenu responsable des dommages suivants :\n\n• ❌ **Dommages directs ou indirects** : Résultant de l'utilisation ou de l'impossibilité d'utiliser nos services\n• ❌ **Dommages accidentels** : Pertes de données, interruptions de service\n• ❌ **Dommages consécutifs** : Perte de profits, perte d'opportunités\n\nCette limitation s'applique même si SnapFolioo a été informé de la possibilité de tels dommages. Nous nous efforçons de fournir un service fiable mais ne pouvons garantir une disponibilité à 100%.",
          highlight: "Responsabilité limitée conformément aux lois en vigueur."
        },
        {
          icon: Info,
          title: "7. Modifications des Conditions",
          content: "SnapFolioo se réserve le droit de modifier ces conditions d'utilisation à tout moment :\n\n• 📢 **Notification** : Les modifications seront annoncées sur l'application\n• ✅ **Entrée en vigueur** : Les modifications seront effectives dès leur publication\n• 📧 **Notification par email** : Pour les modifications importantes, vous serez notifié par email\n• 🔄 **Consultation régulière** : Il est de votre responsabilité de consulter régulièrement ces conditions\n\nEn continuant à utiliser SnapFolioo après les modifications, vous acceptez les nouvelles conditions.",
          highlight: "Consultez régulièrement les conditions mises à jour."
        },
        {
          icon: Mail,
          title: "8. Contact et Support",
          content: "Pour toute question concernant ces conditions d'utilisation ou notre service :\n\n• 📧 **Email principal** : zoubeiribrahima@gmail.com\n• ⏱️ **Temps de réponse** : Nous nous efforçons de répondre sous 24-48 heures\n• 🌍 **Langues supportées** : Français et Anglais\n• 📋 **Objet de l'email** : Précisez « Conditions d'Utilisation » dans le sujet\n\nNotre équipe est là pour vous aider et répondre à toutes vos questions légitimes.",
          highlight: "Support disponible en français et anglais."
        }
      ]
    },
    en: {
      title: "Terms of Service",
      subtitle: "Rules and guidelines for using SnapFolioo responsibly",
      lastUpdated: "Last updated: January 29, 2026",
      effectiveDate: "Effective date: January 29, 2026",
      sections: [
        {
          icon: User,
          title: "1. Acceptance of Terms",
          content: "By accessing and using SnapFolioo, you agree to be bound by these terms of service. If you do not accept these terms, please do not use our application.",
          highlight: "Using SnapFolioo implies acceptance of these terms."
        },
        {
          icon: CheckCircle,
          title: "2. Service Description",
          content: "SnapFolioo is a professional web application that allows users to:\n\n• ✅ Create modern and personalized online portfolios\n• ✅ Generate professional and attractive CVs\n• ✅ Design impactful LinkedIn banners\n• ✅ Easily manage and share your creations\n• ✅ Export in HTML and PDF for flexible use\n\nThe service is provided \"as is\" without any express or implied warranty.",
          highlight: "Free and accessible service for everyone."
        },
        {
          icon: AlertCircle,
          title: "3. User Responsibilities",
          content: "By using SnapFolioo, you agree to respect the following rules:\n\n• ✅ **Provide accurate information**: All personal data must be truthful and up-to-date\n• ✅ **Respect others' rights**: Do not violate intellectual property or copyright\n• ✅ **Legal use only**: Prohibited to use the service for illegal or fraudulent purposes\n• ✅ **Appropriate content**: No offensive, defamatory, hateful or inappropriate content\n• ✅ **Privacy respect**: Do not publish third parties' private information without consent\n• ✅ **Service security**: Do not attempt to compromise or abuse the system",
          highlight: "Respect others and the law."
        },
        {
          icon: Scale,
          title: "4. Intellectual Property",
          content: "Intellectual property rights are clearly defined:\n\n• 📄 **SnapFolioo retains ownership** of the application, its source code and its features\n• 🎨 **You retain ownership** of the content you create (portfolios, CVs, banners)\n• 🔗 **Hosting license**: You grant us a license to host and display your content\n• 🖼️ **Templates and elements**: Templates and graphic elements provided remain our property\n• 🚫 **Reproduction prohibition**: You may not reproduce, modify or distribute our application without written authorization",
          highlight: "You own your content, we own the platform."
        },
        {
          icon: Shield,
          title: "5. Data Usage",
          content: "Your data management is transparent and secure:\n\n• 🔒 **Collection and use**: In accordance with our Privacy Policy\n• ☁️ **Secure storage**: Your data is hosted securely via Supabase\n• 🗑️ **Right to deletion**: You can delete your account and data at any time\n• 🚫 **No sale**: We do not sell your personal data to third parties\n• 🔐 **Secure authentication**: Login via Google OAuth 2.0",
          highlight: "Your data belongs to you, no sale to third parties."
        },
        {
          icon: FileText,
          title: "6. Limitation of Liability",
          content: "SnapFolioo cannot be held liable for the following damages:\n\n• ❌ **Direct or indirect damages**: Resulting from use or inability to use our services\n• ❌ **Accidental damages**: Data loss, service interruptions\n• ❌ **Consequential damages**: Loss of profits, loss of opportunities\n\nThis limitation applies even if SnapFolioo has been informed of the possibility of such damages. We strive to provide a reliable service but cannot guarantee 100% availability.",
          highlight: "Limited liability in accordance with applicable laws."
        },
        {
          icon: Info,
          title: "7. Modification of Terms",
          content: "SnapFolioo reserves the right to modify these terms of service at any time:\n\n• 📢 **Notification**: Changes will be announced on the application\n• ✅ **Effective date**: Changes will be effective upon publication\n• 📧 **Email notification**: For important changes, you will be notified by email\n• 🔄 **Regular consultation**: It is your responsibility to regularly consult these terms\n\nBy continuing to use SnapFolioo after modifications, you accept the new terms.",
          highlight: "Regularly consult the updated terms."
        },
        {
          icon: Mail,
          title: "8. Contact and Support",
          content: "For any questions regarding these terms of service or our service:\n\n• 📧 **Main email**: zoubeiribrahima@gmail.com\n• ⏱️ **Response time**: We strive to respond within 24-48 hours\n• 🌍 **Supported languages**: French and English\n• 📋 **Email subject**: Specify \"Terms of Service\" in the subject\n\nOur team is here to help and answer all your legitimate questions.",
          highlight: "Support available in French and English."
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
        url="https://snapfolioo.com/terms"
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
                href="/privacy"
                className="px-3 sm:px-4 py-2 text-sm font-medium text-neutral-600 dark:text-neutral-300 hover:text-neutral-900 dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-neutral-800 rounded-lg transition-all"
              >
                {language === 'fr' ? 'Confidentialité' : 'Privacy'}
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
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br from-purple-500 to-pink-600 text-white mb-6 shadow-lg shadow-purple-500/25">
              <FileText className="w-10 h-10" />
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
                <Info className="w-4 h-4 text-blue-500" />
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
                  className="bg-white dark:bg-neutral-800/70 rounded-2xl p-6 sm:p-8 border border-neutral-200 dark:border-neutral-700 hover:border-purple-500/50 dark:hover:border-purple-500/50 hover:shadow-xl hover:shadow-purple-500/10 transition-all duration-300"
                >
                  <div className="flex flex-col sm:flex-row items-start gap-4 sm:gap-6">
                    <div className="flex-shrink-0 w-14 h-14 rounded-xl bg-gradient-to-br from-purple-500 to-pink-600 flex items-center justify-center shadow-lg shadow-purple-500/25">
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
                        <div className="mt-4 p-3 sm:p-4 bg-purple-50 dark:bg-purple-900/20 border-l-4 border-purple-500 rounded-r-lg">
                          <p className="text-sm sm:text-base font-medium text-purple-700 dark:text-purple-300">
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
          <div className="mt-12 sm:mt-16 bg-gradient-to-br from-purple-600 via-pink-600 to-red-600 rounded-2xl p-8 sm:p-10 text-center shadow-2xl shadow-pink-500/25">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-white/20 text-white mb-6">
              <Mail className="w-8 h-8" />
            </div>
            <h3 className="text-2xl sm:text-3xl font-bold text-white mb-4">
              {language === 'fr' ? 'Questions sur les conditions ?' : 'Questions about the terms?'}
            </h3>
            <p className="text-white/90 mb-8 text-base sm:text-lg max-w-xl mx-auto">
              {language === 'fr'
                ? 'N\'hésitez pas à nous contacter pour toute question concernant ces conditions d\'utilisation. Notre équipe vous répondra dans les plus brefs délais.'
                : 'Feel free to contact us with any questions about these terms of service. Our team will respond to you as soon as possible.'}
            </p>
            <a
              href="mailto:zoubeiribrahima@gmail.com"
              className="inline-flex items-center gap-3 px-8 py-4 bg-white text-purple-600 font-bold rounded-xl hover:bg-neutral-100 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1"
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
