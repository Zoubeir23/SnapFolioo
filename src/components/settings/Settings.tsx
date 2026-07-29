import { useState } from 'react';
import { ArrowLeft, Moon, Sun, Globe, FileText, Shield, ChevronRight, Check, Download, Smartphone, Monitor } from 'lucide-react';
import { useDarkMode } from '../../hooks/useDarkMode';
import { useLanguage } from '../../contexts/LanguageContext';
import { APP_VERSION } from '../../config/version';
import { useEscapeKey } from '../../hooks/useEscapeKey';

interface SettingsProps {
  onBack: () => void;
}

export function Settings({ onBack }: SettingsProps) {
  const { isDark, toggle } = useDarkMode();
  const { language, setLanguage } = useLanguage();
  const [showTerms, setShowTerms] = useState(false);
  const [showPrivacy, setShowPrivacy] = useState(false);

  useEscapeKey(() => setShowTerms(false), showTerms);
  useEscapeKey(() => setShowPrivacy(false), showPrivacy);

  return (
    <div className="min-h-screen bg-gradient-to-br from-neutral-50 via-white to-neutral-50 dark:from-neutral-950 dark:via-black dark:to-neutral-950 overflow-y-auto">
      {/* Header - Enhanced with Glassmorphism */}
      <div className="sticky top-0 z-50 bg-white/90 dark:bg-black/90 backdrop-blur-xl border-b border-neutral-200 dark:border-neutral-800 shadow-sm">
        <div className="max-w-4xl mx-auto px-3 sm:px-4 lg:px-6 py-4 sm:py-5">
          <div className="flex items-center gap-3 sm:gap-4">
            <button
              onClick={onBack}
              className="min-w-[44px] min-h-[44px] p-2.5 hover:bg-neutral-100 dark:hover:bg-neutral-900/50 rounded-xl transition-all duration-200 flex items-center justify-center group hover:scale-105 active:scale-95"
              aria-label="Retour"
            >
              <ArrowLeft className="w-5 h-5 sm:w-6 sm:h-6 text-neutral-900 dark:text-white transition-transform group-hover:-translate-x-1" />
            </button>
            <div className="flex-1 min-w-0">
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold bg-gradient-to-r from-neutral-900 to-neutral-700 dark:from-white dark:to-neutral-300 bg-clip-text text-transparent">
                Paramètres
              </h1>
              <p className="text-sm sm:text-base text-neutral-500 dark:text-neutral-400 mt-1.5">
                Personnalisez votre expérience SnapFolioo
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Content - Enhanced spacing and animations */}
      <div className="max-w-4xl mx-auto px-3 sm:px-4 lg:px-6 py-6 sm:py-8 lg:py-10 space-y-6 sm:space-y-8">

        {/* Apparence Section - Premium Design */}
        <section className="group relative bg-white/90 dark:bg-neutral-900/90 backdrop-blur-sm rounded-2xl sm:rounded-3xl border border-neutral-200 dark:border-neutral-800 overflow-hidden transition-all duration-500 hover:border-purple-500/50 dark:hover:border-purple-500/50 hover:shadow-xl hover:shadow-purple-500/10">
          {/* Section Header - Enhanced */}
          <div className="relative p-5 sm:p-6 lg:p-8 border-b border-neutral-200 dark:border-neutral-800 bg-gradient-to-r from-transparent via-neutral-50/50 dark:via-neutral-900/50 to-transparent">
            <div className="flex items-start sm:items-center gap-4">
              <div className="relative p-3 bg-gradient-to-br from-purple-600 via-purple-600 to-indigo-600 rounded-xl flex-shrink-0 shadow-lg shadow-purple-500/30 group-hover:shadow-xl group-hover:shadow-purple-500/40 transition-all duration-300 group-hover:scale-110">
                <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent rounded-xl" />
                {isDark ? (
                  <Moon className="relative w-6 h-6 sm:w-7 sm:h-7 text-white" strokeWidth={2.5} />
                ) : (
                  <Sun className="relative w-6 h-6 sm:w-7 sm:h-7 text-white" strokeWidth={2.5} />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <h2 className="text-xl sm:text-2xl font-bold text-neutral-900 dark:text-white">
                  Apparence
                </h2>
                <p className="text-sm text-neutral-600 dark:text-neutral-300 mt-1.5">
                  Thème actuel : <span className="font-semibold text-purple-600 dark:text-purple-400">{isDark ? 'Mode sombre' : 'Mode clair'}</span>
                </p>
              </div>
            </div>
          </div>

          {/* Toggle Control - Enhanced */}
          <div className="relative p-5 sm:p-6 lg:p-8">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5 sm:gap-0 sm:justify-between mb-6">
              <div className="flex-1 min-w-0">
                <h3 className="text-base sm:text-lg font-semibold text-neutral-900 dark:text-white mb-2">
                  {isDark ? 'Mode sombre' : 'Mode clair'}
                </h3>
                <p className="text-sm text-neutral-600 dark:text-neutral-300">
                  Activez ou désactivez le mode sombre
                </p>
              </div>

              {/* Toggle Switch - Premium Design */}
              <button
                onClick={toggle}
                className={`relative inline-flex min-h-[48px] h-12 w-24 items-center rounded-full transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 focus:ring-offset-white dark:focus:ring-offset-neutral-900 flex-shrink-0 shadow-lg hover:shadow-xl active:scale-95 ${isDark
                  ? 'bg-gradient-to-r from-purple-600 via-purple-600 to-indigo-600 shadow-purple-500/30'
                  : 'bg-neutral-300 dark:bg-neutral-700'
                  }`}
                aria-label="Basculer le mode sombre"
              >
                <span
                  className={`inline-block h-10 w-10 transform rounded-full bg-white shadow-xl transition-all duration-300 flex items-center justify-center ${isDark ? 'translate-x-14' : 'translate-x-1'
                    }`}
                >
                  {isDark ? (
                    <Moon className="w-5 h-5 text-purple-600 transition-transform duration-300" strokeWidth={2.5} />
                  ) : (
                    <Sun className="w-5 h-5 text-amber-500 transition-transform duration-300" strokeWidth={2.5} />
                  )}
                </span>
              </button>
            </div>

            {/* Theme Preview - Enhanced Design */}
            <div className="grid grid-cols-2 gap-4 sm:gap-6">
              {/* Light Mode Card */}
              <button
                className={`group/theme p-5 sm:p-6 rounded-2xl border-2 cursor-pointer transition-all duration-300 min-h-[160px] sm:min-h-[180px] relative overflow-hidden ${!isDark
                  ? 'border-purple-500 dark:border-purple-400 bg-white dark:bg-neutral-900 shadow-xl shadow-purple-500/30 dark:shadow-purple-400/20 scale-105 ring-2 ring-purple-500/20'
                  : 'border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 hover:border-neutral-400 dark:hover:border-neutral-600 hover:scale-105 active:scale-100 hover:shadow-lg'
                  }`}
                onClick={() => !isDark || toggle()}
                aria-label="Passer en mode clair"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-amber-500/0 to-transparent group-hover/theme:from-amber-500/10 transition-all duration-300" />
                <div className="relative z-10 flex flex-col h-full">
                  <div className="flex items-center justify-between mb-4">
                    <div className={`p-2.5 rounded-xl transition-colors ${!isDark
                      ? 'bg-amber-500/20 dark:bg-amber-500/30 group-hover/theme:bg-amber-500/30'
                      : 'bg-amber-500/10 dark:bg-amber-500/20 group-hover/theme:bg-amber-500/20'
                      }`}>
                      <Sun className={`w-6 h-6 sm:w-7 sm:h-7 ${!isDark ? 'text-amber-600 dark:text-amber-400' : 'text-amber-500 dark:text-amber-400'}`} strokeWidth={2.5} />
                    </div>
                    {!isDark && (
                      <div className="absolute top-4 right-4 animate-in fade-in zoom-in duration-300">
                        <div className="p-1.5 bg-purple-600 dark:bg-purple-500 rounded-full shadow-lg">
                          <Check className="w-4 h-4 sm:w-5 sm:h-5 text-white" strokeWidth={3} />
                        </div>
                      </div>
                    )}
                  </div>
                  <p className={`text-base sm:text-lg font-bold mb-4 ${!isDark
                    ? 'text-neutral-900 dark:text-white'
                    : 'text-neutral-700 dark:text-neutral-300'
                    }`}>
                    Mode clair
                  </p>
                  <div className="mt-auto space-y-2.5">
                    <div className={`h-2.5 rounded-full w-3/4 ${!isDark ? 'bg-neutral-200 dark:bg-neutral-700' : 'bg-neutral-100 dark:bg-neutral-700'}`}></div>
                    <div className={`h-2.5 rounded-full w-1/2 ${!isDark ? 'bg-neutral-100 dark:bg-neutral-800' : 'bg-neutral-50 dark:bg-neutral-800'}`}></div>
                    <div className={`h-2.5 rounded-full w-2/3 ${!isDark ? 'bg-neutral-50 dark:bg-neutral-900' : 'bg-neutral-100 dark:bg-neutral-900'}`}></div>
                  </div>
                </div>
              </button>

              {/* Dark Mode Card */}
              <button
                className={`group/theme p-5 sm:p-6 rounded-2xl border-2 cursor-pointer transition-all duration-300 min-h-[160px] sm:min-h-[180px] relative overflow-hidden ${isDark
                  ? 'border-purple-500 dark:border-purple-400 bg-neutral-900 dark:bg-black shadow-xl shadow-purple-500/30 dark:shadow-purple-400/20 scale-105 ring-2 ring-purple-500/20'
                  : 'border-neutral-300 dark:border-neutral-700 bg-neutral-800 dark:bg-neutral-900 hover:border-neutral-400 dark:hover:border-neutral-600 hover:scale-105 active:scale-100 hover:shadow-lg'
                  }`}
                onClick={() => isDark || toggle()}
                aria-label="Passer en mode sombre"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/0 to-transparent group-hover/theme:from-indigo-500/10 transition-all duration-300" />
                <div className="relative z-10 flex flex-col h-full">
                  <div className="flex items-center justify-between mb-4">
                    <div className={`p-2.5 rounded-xl transition-colors ${isDark
                      ? 'bg-indigo-500/30 dark:bg-indigo-500/40 group-hover/theme:bg-indigo-500/40'
                      : 'bg-indigo-500/20 dark:bg-indigo-500/30 group-hover/theme:bg-indigo-500/30'
                      }`}>
                      <Moon className={`w-6 h-6 sm:w-7 sm:h-7 ${isDark ? 'text-indigo-300 dark:text-indigo-400' : 'text-indigo-400 dark:text-indigo-400'}`} strokeWidth={2.5} />
                    </div>
                    {isDark && (
                      <div className="absolute top-4 right-4 animate-in fade-in zoom-in duration-300">
                        <div className="p-1.5 bg-purple-600 dark:bg-purple-500 rounded-full shadow-lg">
                          <Check className="w-4 h-4 sm:w-5 sm:h-5 text-white" strokeWidth={3} />
                        </div>
                      </div>
                    )}
                  </div>
                  <p className={`text-base sm:text-lg font-bold mb-4 ${isDark
                    ? 'text-white dark:text-white'
                    : 'text-neutral-200 dark:text-neutral-300'
                    }`}>
                    Mode sombre
                  </p>
                  <div className="mt-auto space-y-2.5">
                    <div className={`h-2.5 rounded-full w-3/4 ${isDark ? 'bg-neutral-700 dark:bg-neutral-800' : 'bg-neutral-700 dark:bg-neutral-800'}`}></div>
                    <div className={`h-2.5 rounded-full w-1/2 ${isDark ? 'bg-neutral-600 dark:bg-neutral-700' : 'bg-neutral-600 dark:bg-neutral-700'}`}></div>
                    <div className={`h-2.5 rounded-full w-2/3 ${isDark ? 'bg-neutral-700/70 dark:bg-neutral-800' : 'bg-neutral-700/50 dark:bg-neutral-800'}`}></div>
                  </div>
                </div>
              </button>
            </div>
          </div>
        </section>

        {/* Langue Section - Premium Design */}
        <section className="group relative bg-white/90 dark:bg-neutral-900/90 backdrop-blur-sm rounded-2xl sm:rounded-3xl border border-neutral-200 dark:border-neutral-800 overflow-hidden transition-all duration-500 hover:border-blue-500/50 dark:hover:border-blue-500/50 hover:shadow-xl hover:shadow-blue-500/10">
          {/* Section Header - Enhanced */}
          <div className="relative p-5 sm:p-6 lg:p-8 border-b border-neutral-200 dark:border-neutral-800 bg-gradient-to-r from-transparent via-neutral-50/50 dark:via-neutral-900/50 to-transparent">
            <div className="flex items-start sm:items-center gap-4">
              <div className="relative p-3 bg-gradient-to-br from-blue-500 via-blue-600 to-cyan-600 rounded-xl flex-shrink-0 shadow-lg shadow-blue-500/30 group-hover:shadow-xl group-hover:shadow-blue-500/40 transition-all duration-300 group-hover:scale-110">
                <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent rounded-xl" />
                <Globe className="relative w-6 h-6 sm:w-7 sm:h-7 text-white" strokeWidth={2.5} />
              </div>
              <div className="flex-1 min-w-0">
                <h2 className="text-xl sm:text-2xl font-bold text-neutral-900 dark:text-white">
                  Langue
                </h2>
                <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-1.5">
                  Langue actuelle : <span className="font-semibold text-blue-600 dark:text-blue-400">{language === 'fr' ? 'Français' : 'Anglais'}</span>
                </p>
              </div>
            </div>
          </div>

          {/* Language Selection - Enhanced */}
          <div className="relative p-5 sm:p-6 lg:p-8">
            <p className="text-sm text-neutral-500 dark:text-neutral-400 mb-6">
              Sélectionnez votre langue préférée
            </p>

            {/* Language Buttons - Ultra Premium Design */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-7">
              <button
                onClick={() => setLanguage('fr')}
                className={`group/lang min-h-[150px] sm:min-h-[170px] p-6 rounded-3xl border-3 transition-all duration-500 text-left relative overflow-hidden ${language === 'fr'
                  ? 'border-blue-600 bg-gradient-to-br from-blue-50 via-blue-100/50 to-blue-50 dark:from-blue-950/40 dark:via-blue-900/30 dark:to-blue-950/40 shadow-2xl shadow-blue-500/40 scale-105 ring-4 ring-blue-500/20'
                  : 'border-neutral-300 dark:border-neutral-600 bg-gradient-to-br from-neutral-50 via-white to-neutral-50 dark:from-neutral-800/70 dark:via-neutral-800/50 dark:to-neutral-800/70 hover:border-blue-400 dark:hover:border-blue-600 hover:scale-105 hover:shadow-2xl hover:shadow-blue-500/20 active:scale-100'
                  }`}
                aria-label="Sélectionner le français"
              >
                <div className={`absolute inset-0 transition-all duration-500 ${language === 'fr'
                  ? 'bg-gradient-to-br from-blue-500/10 via-blue-600/5 to-blue-500/10'
                  : 'bg-gradient-to-br from-blue-500/0 via-transparent to-blue-500/0 group-hover/lang:from-blue-500/10 group-hover/lang:to-blue-500/5'
                  }`} />

                <div className="relative z-10 flex flex-col h-full">
                  <div className="flex items-center justify-between mb-5">
                    <div className={`text-6xl sm:text-7xl transition-transform duration-500 ${language === 'fr' ? 'scale-110' : 'group-hover/lang:scale-110'}`}>
                      🇫🇷
                    </div>
                    {language === 'fr' && (
                      <div className="absolute top-5 right-5 animate-in fade-in zoom-in duration-500">
                        <div className="p-2 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full shadow-xl shadow-blue-500/50 ring-4 ring-white dark:ring-neutral-900">
                          <Check className="w-6 h-6 sm:w-7 sm:h-7 text-white" strokeWidth={3.5} />
                        </div>
                      </div>
                    )}
                  </div>
                  <div className="mt-auto">
                    <p className={`text-2xl sm:text-3xl font-bold mb-2 transition-colors ${language === 'fr'
                      ? 'text-blue-700 dark:text-blue-400'
                      : 'text-neutral-900 dark:text-white group-hover/lang:text-blue-600 dark:group-hover/lang:text-blue-400'
                      }`}>
                      Français
                    </p>
                    <p className={`text-base sm:text-lg font-semibold transition-colors ${language === 'fr'
                      ? 'text-blue-600 dark:text-blue-300'
                      : 'text-neutral-500 dark:text-neutral-400 group-hover/lang:text-blue-500 dark:group-hover/lang:text-blue-300'
                      }`}>
                      France
                    </p>
                  </div>
                </div>
              </button>

              <button
                onClick={() => setLanguage('en')}
                className={`group/lang min-h-[150px] sm:min-h-[170px] p-6 rounded-3xl border-3 transition-all duration-500 text-left relative overflow-hidden ${language === 'en'
                  ? 'border-blue-600 bg-gradient-to-br from-blue-50 via-blue-100/50 to-blue-50 dark:from-blue-950/40 dark:via-blue-900/30 dark:to-blue-950/40 shadow-2xl shadow-blue-500/40 scale-105 ring-4 ring-blue-500/20'
                  : 'border-neutral-300 dark:border-neutral-600 bg-gradient-to-br from-neutral-50 via-white to-neutral-50 dark:from-neutral-800/70 dark:via-neutral-800/50 dark:to-neutral-800/70 hover:border-blue-400 dark:hover:border-blue-600 hover:scale-105 hover:shadow-2xl hover:shadow-blue-500/20 active:scale-100'
                  }`}
                aria-label="Sélectionner l'anglais"
              >
                <div className={`absolute inset-0 transition-all duration-500 ${language === 'en'
                  ? 'bg-gradient-to-br from-blue-500/10 via-blue-600/5 to-blue-500/10'
                  : 'bg-gradient-to-br from-blue-500/0 via-transparent to-blue-500/0 group-hover/lang:from-blue-500/10 group-hover/lang:to-blue-500/5'
                  }`} />

                <div className="relative z-10 flex flex-col h-full">
                  <div className="flex items-center justify-between mb-5">
                    <div className={`text-6xl sm:text-7xl transition-transform duration-500 ${language === 'en' ? 'scale-110' : 'group-hover/lang:scale-110'}`}>
                      🇬🇧
                    </div>
                    {language === 'en' && (
                      <div className="absolute top-5 right-5 animate-in fade-in zoom-in duration-500">
                        <div className="p-2 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full shadow-xl shadow-blue-500/50 ring-4 ring-white dark:ring-neutral-900">
                          <Check className="w-6 h-6 sm:w-7 sm:h-7 text-white" strokeWidth={3.5} />
                        </div>
                      </div>
                    )}
                  </div>
                  <div className="mt-auto">
                    <p className={`text-2xl sm:text-3xl font-bold mb-2 transition-colors ${language === 'en'
                      ? 'text-blue-700 dark:text-blue-400'
                      : 'text-neutral-900 dark:text-white group-hover/lang:text-blue-600 dark:group-hover/lang:text-blue-400'
                      }`}>
                      English
                    </p>
                    <p className={`text-base sm:text-lg font-semibold transition-colors ${language === 'en'
                      ? 'text-blue-600 dark:text-blue-300'
                      : 'text-neutral-500 dark:text-neutral-400 group-hover/lang:text-blue-500 dark:group-hover/lang:text-blue-300'
                      }`}>
                      United Kingdom
                    </p>
                  </div>
                </div>
              </button>
            </div>
          </div>
        </section>

        {/* Installation Section - Premium Design */}
        <section className="group relative bg-white/90 dark:bg-neutral-900/90 backdrop-blur-sm rounded-2xl sm:rounded-3xl border border-neutral-200 dark:border-neutral-800 overflow-hidden transition-all duration-500 hover:border-green-500/50 dark:hover:border-green-500/50 hover:shadow-xl hover:shadow-green-500/10">
          {/* Section Header - Enhanced */}
          <div className="relative p-5 sm:p-6 lg:p-8 border-b border-neutral-200 dark:border-neutral-800 bg-gradient-to-r from-transparent via-neutral-50/50 dark:via-neutral-900/50 to-transparent">
            <div className="flex items-start sm:items-center gap-4">
              <div className="relative p-3 bg-gradient-to-br from-green-500 via-emerald-500 to-teal-500 rounded-xl flex-shrink-0 shadow-lg shadow-green-500/30 group-hover:shadow-xl group-hover:shadow-green-500/40 transition-all duration-300 group-hover:scale-110">
                <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent rounded-xl" />
                <Download className="relative w-6 h-6 sm:w-7 sm:h-7 text-white" strokeWidth={2.5} />
              </div>
              <div className="flex-1 min-w-0">
                <h2 className="text-xl sm:text-2xl font-bold text-neutral-900 dark:text-white">
                  Installation
                </h2>
                <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-1.5">
                  Installez SnapFolioo sur votre appareil
                </p>
              </div>
            </div>
          </div>

          {/* Installation Instructions - Enhanced Design */}
          <div className="relative p-5 sm:p-6 lg:p-8 space-y-6">
            {/* iPhone Instructions */}
            <div className="bg-gradient-to-br from-blue-50/50 to-purple-50/50 dark:from-blue-950/20 dark:to-purple-950/20 rounded-2xl p-5 sm:p-6 border border-blue-200/50 dark:border-blue-800/50">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2.5 bg-blue-500 rounded-xl shadow-md">
                  <Smartphone className="w-5 h-5 sm:w-6 sm:h-6 text-white" strokeWidth={2.5} />
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-neutral-900 dark:text-white">
                  iPhone / iPad
                </h3>
              </div>
              <ol className="space-y-3 ml-2">
                <li className="flex items-start gap-3 text-sm sm:text-base text-neutral-700 dark:text-neutral-300">
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-500 text-white font-bold flex items-center justify-center text-xs mt-0.5">1</span>
                  <span>Ouvrez Safari sur votre appareil</span>
                </li>
                <li className="flex items-start gap-3 text-sm sm:text-base text-neutral-700 dark:text-neutral-300">
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-500 text-white font-bold flex items-center justify-center text-xs mt-0.5">2</span>
                  <span>Accédez à snapfolioo.com</span>
                </li>
                <li className="flex items-start gap-3 text-sm sm:text-base text-neutral-700 dark:text-neutral-300">
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-500 text-white font-bold flex items-center justify-center text-xs mt-0.5">3</span>
                  <span>Appuyez sur le bouton « Partager »</span>
                </li>
                <li className="flex items-start gap-3 text-sm sm:text-base text-neutral-700 dark:text-neutral-300">
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-500 text-white font-bold flex items-center justify-center text-xs mt-0.5">4</span>
                  <span>Faites défiler vers le bas et sélectionnez « Sur l'écran d'accueil »</span>
                </li>
              </ol>
            </div>

            {/* Android Instructions */}
            <div className="bg-gradient-to-br from-green-50/50 to-emerald-50/50 dark:from-green-950/20 dark:to-emerald-950/20 rounded-2xl p-5 sm:p-6 border border-green-200/50 dark:border-green-800/50">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2.5 bg-green-500 rounded-xl shadow-md">
                  <Smartphone className="w-5 h-5 sm:w-6 sm:h-6 text-white" strokeWidth={2.5} />
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-neutral-900 dark:text-white">
                  Android
                </h3>
              </div>
              <ol className="space-y-3 ml-2">
                <li className="flex items-start gap-3 text-sm sm:text-base text-neutral-700 dark:text-neutral-300">
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-green-500 text-white font-bold flex items-center justify-center text-xs mt-0.5">1</span>
                  <span>Ouvrez Chrome sur votre appareil</span>
                </li>
                <li className="flex items-start gap-3 text-sm sm:text-base text-neutral-700 dark:text-neutral-300">
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-green-500 text-white font-bold flex items-center justify-center text-xs mt-0.5">2</span>
                  <span>Accédez à snapfolioo.com</span>
                </li>
                <li className="flex items-start gap-3 text-sm sm:text-base text-neutral-700 dark:text-neutral-300">
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-green-500 text-white font-bold flex items-center justify-center text-xs mt-0.5">3</span>
                  <span>Appuyez sur le menu (⋮)</span>
                </li>
                <li className="flex items-start gap-3 text-sm sm:text-base text-neutral-700 dark:text-neutral-300">
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-green-500 text-white font-bold flex items-center justify-center text-xs mt-0.5">4</span>
                  <span>Sélectionnez « Ajouter à l'écran d'accueil »</span>
                </li>
              </ol>
            </div>

            {/* Desktop Instructions */}
            <div className="bg-gradient-to-br from-purple-50/50 to-pink-50/50 dark:from-purple-950/20 dark:to-pink-950/20 rounded-2xl p-5 sm:p-6 border border-purple-200/50 dark:border-purple-800/50">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2.5 bg-purple-500 rounded-xl shadow-md">
                  <Monitor className="w-5 h-5 sm:w-6 sm:h-6 text-white" strokeWidth={2.5} />
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-neutral-900 dark:text-white">
                  Ordinateur
                </h3>
              </div>
              <ol className="space-y-3 ml-2">
                <li className="flex items-start gap-3 text-sm sm:text-base text-neutral-700 dark:text-neutral-300">
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-purple-500 text-white font-bold flex items-center justify-center text-xs mt-0.5">1</span>
                  <span>Ouvrez votre navigateur préféré</span>
                </li>
                <li className="flex items-start gap-3 text-sm sm:text-base text-neutral-700 dark:text-neutral-300">
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-purple-500 text-white font-bold flex items-center justify-center text-xs mt-0.5">2</span>
                  <span>Accédez à snapfolioo.com</span>
                </li>
                <li className="flex items-start gap-3 text-sm sm:text-base text-neutral-700 dark:text-neutral-300">
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-purple-500 text-white font-bold flex items-center justify-center text-xs mt-0.5">3</span>
                  <span>Appuyez sur Ctrl+D (Windows) ou ⌘+D (Mac)</span>
                </li>
                <li className="flex items-start gap-3 text-sm sm:text-base text-neutral-700 dark:text-neutral-300">
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-purple-500 text-white font-bold flex items-center justify-center text-xs mt-0.5">4</span>
                  <span>Sélectionnez « Ajouter aux favoris »</span>
                </li>
              </ol>
            </div>
          </div>
        </section>

        {/* Légal Section - Premium Design */}
        <section className="group relative bg-white/90 dark:bg-neutral-900/90 backdrop-blur-sm rounded-2xl sm:rounded-3xl border border-neutral-200 dark:border-neutral-800 overflow-hidden transition-all duration-500 hover:border-amber-500/50 dark:hover:border-amber-500/50 hover:shadow-xl hover:shadow-amber-500/10">
          {/* Section Header - Enhanced */}
          <div className="relative p-5 sm:p-6 lg:p-8 border-b border-neutral-200 dark:border-neutral-800 bg-gradient-to-r from-transparent via-neutral-50/50 dark:via-neutral-900/50 to-transparent">
            <div className="flex items-start sm:items-center gap-4">
              <div className="relative p-3 bg-gradient-to-br from-amber-500 via-orange-500 to-red-500 rounded-xl flex-shrink-0 shadow-lg shadow-amber-500/30 group-hover:shadow-xl group-hover:shadow-amber-500/40 transition-all duration-300 group-hover:scale-110">
                <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent rounded-xl" />
                <Shield className="relative w-6 h-6 sm:w-7 sm:h-7 text-white" strokeWidth={2.5} />
              </div>
              <div className="flex-1 min-w-0">
                <h2 className="text-xl sm:text-2xl font-bold text-neutral-900 dark:text-white">
                  Légal
                </h2>
                <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-1.5">
                  Informations légales et politiques
                </p>
              </div>
            </div>
          </div>

          {/* Legal Links - Enhanced Design */}
          <div className="relative p-5 sm:p-6 lg:p-8 space-y-4">
            <button
              onClick={() => setShowTerms(true)}
              className="group/legal w-full min-h-[90px] p-5 rounded-2xl bg-neutral-50 dark:bg-neutral-800/50 hover:bg-neutral-100 dark:hover:bg-neutral-700/50 transition-all duration-300 flex items-center justify-between active:scale-95 hover:scale-[1.02] border border-transparent hover:border-neutral-200 dark:hover:border-neutral-700 shadow-sm hover:shadow-lg"
              aria-label="Voir les conditions d'utilisation"
            >
              <div className="flex items-center gap-4 flex-1 min-w-0">
                <div className="p-3 bg-white dark:bg-neutral-900 rounded-xl flex-shrink-0 shadow-md group-hover/legal:shadow-lg transition-all duration-300 group-hover/legal:scale-110">
                  <FileText className="w-6 h-6 text-amber-600 dark:text-amber-400" strokeWidth={2} />
                </div>
                <div className="text-left flex-1 min-w-0">
                  <p className="text-lg sm:text-xl font-bold text-neutral-900 dark:text-white mb-1.5">
                    Conditions d'Utilisation
                  </p>
                  <p className="text-sm text-neutral-500 dark:text-neutral-400">
                    Règles et directives d'utilisation
                  </p>
                </div>
              </div>
              <ChevronRight className="w-6 h-6 text-neutral-400 group-hover/legal:text-amber-600 dark:group-hover/legal:text-amber-400 transition-all duration-300 flex-shrink-0 ml-2 group-hover/legal:translate-x-1" strokeWidth={2.5} />
            </button>

            <button
              onClick={() => setShowPrivacy(true)}
              className="group/legal w-full min-h-[90px] p-5 rounded-2xl bg-neutral-50 dark:bg-neutral-800/50 hover:bg-neutral-100 dark:hover:bg-neutral-700/50 transition-all duration-300 flex items-center justify-between active:scale-95 hover:scale-[1.02] border border-transparent hover:border-neutral-200 dark:hover:border-neutral-700 shadow-sm hover:shadow-lg"
              aria-label="Voir la politique de confidentialité"
            >
              <div className="flex items-center gap-4 flex-1 min-w-0">
                <div className="p-3 bg-white dark:bg-neutral-900 rounded-xl flex-shrink-0 shadow-md group-hover/legal:shadow-lg transition-all duration-300 group-hover/legal:scale-110">
                  <Shield className="w-6 h-6 text-amber-600 dark:text-amber-400" strokeWidth={2} />
                </div>
                <div className="text-left flex-1 min-w-0">
                  <p className="text-lg sm:text-xl font-bold text-neutral-900 dark:text-white mb-1.5">
                    Politique de Confidentialité
                  </p>
                  <p className="text-sm text-neutral-500 dark:text-neutral-400">
                    Protection de vos données personnelles
                  </p>
                </div>
              </div>
              <ChevronRight className="w-6 h-6 text-neutral-400 group-hover/legal:text-amber-600 dark:group-hover/legal:text-amber-400 transition-all duration-300 flex-shrink-0 ml-2 group-hover/legal:translate-x-1" strokeWidth={2.5} />
            </button>
          </div>
        </section>

        {/* App Info - Enhanced */}
        <div className="text-center py-8 sm:py-10 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-neutral-100 dark:bg-neutral-900/50 rounded-full">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
          </div>
          <div className="text-sm text-neutral-600 dark:text-neutral-400">
            <p className="mb-1">SnapFolioo v{APP_VERSION}</p>
            <p>© {new Date().getFullYear()} SnapFolioo. Tous droits réservés.</p>
          </div>
        </div>
      </div>

      {/* Modals */}
      {showTerms && (
        <div role="dialog" aria-modal="true" aria-labelledby="terms-modal-title" className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm" onClick={() => setShowTerms(false)}>
          <div className="relative max-w-4xl w-full max-h-[90vh] overflow-y-auto bg-white dark:bg-neutral-900 rounded-2xl shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <button
              onClick={() => setShowTerms(false)}
              className="absolute top-4 right-4 p-2 hover:bg-neutral-100 dark:hover:bg-neutral-800 rounded-lg transition-colors"
              aria-label="Fermer"
            >
              <span className="sr-only">Fermer</span>
              <span className="text-2xl font-bold text-neutral-900 dark:text-white">×</span>
            </button>
            <div className="p-6 sm:p-8">
              <h2 id="terms-modal-title" className="text-2xl font-bold text-neutral-900 dark:text-white mb-4">
                Conditions d'Utilisation
              </h2>
              <p className="text-neutral-600 dark:text-neutral-400 mb-6">
                Pour consulter les conditions d'utilisation complètes, visitez la page dédiée :
              </p>
              <a
                href="/terms"
                className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition-colors"
                onClick={(e) => e.stopPropagation()}
              >
                <FileText className="w-5 h-5" />
                Voir les Conditions d'Utilisation
              </a>
            </div>
          </div>
        </div>
      )}

      {showPrivacy && (
        <div role="dialog" aria-modal="true" aria-labelledby="privacy-modal-title" className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm" onClick={() => setShowPrivacy(false)}>
          <div className="relative max-w-4xl w-full max-h-[90vh] overflow-y-auto bg-white dark:bg-neutral-900 rounded-2xl shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <button
              onClick={() => setShowPrivacy(false)}
              className="absolute top-4 right-4 p-2 hover:bg-neutral-100 dark:hover:bg-neutral-800 rounded-lg transition-colors"
              aria-label="Fermer"
            >
              <span className="sr-only">Fermer</span>
              <span className="text-2xl font-bold text-neutral-900 dark:text-white">×</span>
            </button>
            <div className="p-6 sm:p-8">
              <h2 id="privacy-modal-title" className="text-2xl font-bold text-neutral-900 dark:text-white mb-4">
                Politique de Confidentialité
              </h2>
              <p className="text-neutral-600 dark:text-neutral-400 mb-6">
                Pour consulter la politique de confidentialité complète, visitez la page dédiée :
              </p>
              <a
                href="/privacy"
                className="inline-flex items-center gap-2 px-6 py-3 bg-purple-600 text-white font-semibold rounded-xl hover:bg-purple-700 transition-colors"
                onClick={(e) => e.stopPropagation()}
              >
                <Shield className="w-5 h-5" />
                Voir la Politique de Confidentialité
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
