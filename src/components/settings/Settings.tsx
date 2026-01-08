import React, { useState } from 'react';
import { ArrowLeft, Moon, Sun, Globe, FileText, Shield, ChevronRight, Check, Download, Smartphone, Monitor } from 'lucide-react';
import { useDarkMode } from '../../hooks/useDarkMode';
import { useLanguage } from '../../contexts/LanguageContext';
import { APP_VERSION } from '../../config/version';

interface SettingsProps {
  onBack: () => void;
}

export function Settings({ onBack }: SettingsProps) {
  const { isDark, toggle: toggleDarkMode } = useDarkMode();
  const { language, setLanguage, t } = useLanguage();
  const [showTerms, setShowTerms] = useState(false);
  const [showPrivacy, setShowPrivacy] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-neutral-50 via-white to-neutral-50 dark:from-neutral-950 dark:via-black dark:to-neutral-950 overflow-y-auto">
      {/* Header - Enhanced with Glassmorphism */}
      <div className="sticky top-0 z-50 bg-white/70 dark:bg-black/70 backdrop-blur-xl border-b border-neutral-200/50 dark:border-neutral-800/50 shadow-sm">
        <div className="max-w-4xl mx-auto px-3 sm:px-4 lg:px-6 py-4 sm:py-5">
          <div className="flex items-center gap-3 sm:gap-4">
            <button
              onClick={onBack}
              className="min-w-[44px] min-h-[44px] p-2.5 hover:bg-neutral-100 dark:hover:bg-neutral-900/50 rounded-xl transition-all duration-200 flex items-center justify-center group hover:scale-105 active:scale-95"
              aria-label={t('settings.back')}
            >
              <ArrowLeft className="w-5 h-5 sm:w-6 sm:h-6 text-neutral-900 dark:text-white transition-transform group-hover:-translate-x-1" />
            </button>
            <div className="flex-1 min-w-0">
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold bg-gradient-to-r from-neutral-900 to-neutral-700 dark:from-white dark:to-neutral-300 bg-clip-text text-transparent">
                {t('settings.title')}
              </h1>
              <p className="text-sm sm:text-base text-neutral-500 dark:text-neutral-400 mt-1.5">
                {t('settings.subtitle')}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Content - Enhanced spacing and animations */}
      <div className="max-w-4xl mx-auto px-3 sm:px-4 lg:px-6 py-6 sm:py-8 lg:py-10 space-y-6 sm:space-y-8">

        {/* Apparence Section - Premium Design */}
        <section className="group relative bg-white/80 dark:bg-neutral-900/80 backdrop-blur-sm rounded-2xl sm:rounded-3xl border border-neutral-200/60 dark:border-neutral-800/60 overflow-hidden transition-all duration-500 hover:border-purple-500/40 dark:hover:border-purple-500/40 hover:shadow-2xl hover:shadow-purple-500/10">
          {/* Gradient overlay on hover */}
          <div className="absolute inset-0 bg-gradient-to-br from-purple-500/0 via-purple-500/0 to-indigo-500/0 group-hover:from-purple-500/5 group-hover:via-purple-500/3 group-hover:to-indigo-500/5 transition-all duration-500 pointer-events-none" />

          {/* Section Header - Enhanced */}
          <div className="relative p-5 sm:p-6 lg:p-8 border-b border-neutral-200/60 dark:border-neutral-800/60 bg-gradient-to-r from-transparent via-neutral-50/50 dark:via-neutral-900/50 to-transparent">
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
                  {t('settings.appearance')}
                </h2>
                <p className="text-sm text-neutral-600 dark:text-neutral-300 mt-1.5">
                  {t('settings.currentTheme')} : <span className="font-semibold text-purple-600 dark:text-purple-400">{isDark ? t('settings.darkMode') : t('settings.lightMode')}</span>
                </p>
              </div>
            </div>
          </div>

          {/* Toggle Control - Enhanced */}
          <div className="relative p-5 sm:p-6 lg:p-8">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5 sm:gap-0 sm:justify-between mb-6">
              <div className="flex-1 min-w-0">
                <h3 className="text-base sm:text-lg font-semibold text-neutral-900 dark:text-white mb-2">
                  {isDark ? t('settings.darkMode') : t('settings.lightMode')}
                </h3>
                <p className="text-sm text-neutral-600 dark:text-neutral-300">
                  {t('settings.toggleDescription')}
                </p>
              </div>

              {/* Toggle Switch - Premium Design */}
              <button
                onClick={toggleDarkMode}
                className={`relative inline-flex min-h-[48px] h-12 w-24 items-center rounded-full transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 focus:ring-offset-white dark:focus:ring-offset-neutral-900 flex-shrink-0 shadow-lg hover:shadow-xl active:scale-95 ${isDark
                  ? 'bg-gradient-to-r from-purple-600 via-purple-600 to-indigo-600 shadow-purple-500/30'
                  : 'bg-neutral-300 dark:bg-neutral-700'
                  }`}
                aria-label={t('settings.toggleDarkMode')}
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
                onClick={() => !isDark || toggleDarkMode()}
                aria-label={t('settings.switchLightMode')}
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
                    {t('settings.lightMode')}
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
                onClick={() => isDark || toggleDarkMode()}
                aria-label={t('settings.switchDarkMode')}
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
                    {t('settings.darkMode')}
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
        <section className="group relative bg-white/80 dark:bg-neutral-900/80 backdrop-blur-sm rounded-2xl sm:rounded-3xl border border-neutral-200/60 dark:border-neutral-800/60 overflow-hidden transition-all duration-500 hover:border-blue-500/40 dark:hover:border-blue-500/40 hover:shadow-2xl hover:shadow-blue-500/10">
          {/* Gradient overlay on hover */}
          <div className="absolute inset-0 bg-gradient-to-br from-blue-500/0 via-blue-500/0 to-cyan-500/0 group-hover:from-blue-500/5 group-hover:via-blue-500/3 group-hover:to-cyan-500/5 transition-all duration-500 pointer-events-none" />

          {/* Section Header - Enhanced */}
          <div className="relative p-5 sm:p-6 lg:p-8 border-b border-neutral-200/60 dark:border-neutral-800/60 bg-gradient-to-r from-transparent via-neutral-50/50 dark:via-neutral-900/50 to-transparent">
            <div className="flex items-start sm:items-center gap-4">
              <div className="relative p-3 bg-gradient-to-br from-blue-500 via-blue-600 to-cyan-600 rounded-xl flex-shrink-0 shadow-lg shadow-blue-500/30 group-hover:shadow-xl group-hover:shadow-blue-500/40 transition-all duration-300 group-hover:scale-110">
                <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent rounded-xl" />
                <Globe className="relative w-6 h-6 sm:w-7 sm:h-7 text-white" strokeWidth={2.5} />
              </div>
              <div className="flex-1 min-w-0">
                <h2 className="text-xl sm:text-2xl font-bold text-neutral-900 dark:text-white">
                  {t('settings.language')}
                </h2>
                <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-1.5">
                  {t('settings.currentLanguage')} : <span className="font-semibold text-blue-600 dark:text-blue-400">{language === 'fr' ? t('common.french') : t('common.english')}</span>
                </p>
              </div>
            </div>
          </div>

          {/* Language Selection - Enhanced */}
          <div className="relative p-5 sm:p-6 lg:p-8">
            <p className="text-sm text-neutral-500 dark:text-neutral-400 mb-6">
              {t('settings.languageDescriptionDetail')}
            </p>

            {/* Language Buttons - Ultra Premium Design */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-7">
              <button
                onClick={() => setLanguage('fr')}
                className={`group/lang min-h-[150px] sm:min-h-[170px] p-6 rounded-3xl border-3 transition-all duration-500 text-left relative overflow-hidden ${language === 'fr'
                  ? 'border-blue-600 bg-gradient-to-br from-blue-50 via-blue-100/50 to-blue-50 dark:from-blue-950/40 dark:via-blue-900/30 dark:to-blue-950/40 shadow-2xl shadow-blue-500/40 scale-105 ring-4 ring-blue-500/20'
                  : 'border-neutral-300 dark:border-neutral-600 bg-gradient-to-br from-neutral-50 via-white to-neutral-50 dark:from-neutral-800/70 dark:via-neutral-800/50 dark:to-neutral-800/70 hover:border-blue-400 dark:hover:border-blue-600 hover:scale-105 hover:shadow-2xl hover:shadow-blue-500/20 active:scale-100'
                  }`}
                aria-label={t('settings.selectFrench')}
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
                    <p className={`text-2xl sm:text-3xl font-black mb-2 transition-colors ${language === 'fr'
                      ? 'text-blue-700 dark:text-blue-400'
                      : 'text-neutral-900 dark:text-white group-hover/lang:text-blue-600 dark:group-hover/lang:text-blue-400'
                      }`}>
                      {t('common.french')}
                    </p>
                    <p className={`text-base sm:text-lg font-semibold transition-colors ${language === 'fr'
                      ? 'text-blue-600 dark:text-blue-300'
                      : 'text-neutral-500 dark:text-neutral-400 group-hover/lang:text-blue-500 dark:group-hover/lang:text-blue-300'
                      }`}>
                      {t('settings.france')}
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
                aria-label={t('settings.selectEnglish')}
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
                    <p className={`text-2xl sm:text-3xl font-black mb-2 transition-colors ${language === 'en'
                      ? 'text-blue-700 dark:text-blue-400'
                      : 'text-neutral-900 dark:text-white group-hover/lang:text-blue-600 dark:group-hover/lang:text-blue-400'
                      }`}>
                      {t('common.english')}
                    </p>
                    <p className={`text-base sm:text-lg font-semibold transition-colors ${language === 'en'
                      ? 'text-blue-600 dark:text-blue-300'
                      : 'text-neutral-500 dark:text-neutral-400 group-hover/lang:text-blue-500 dark:group-hover/lang:text-blue-300'
                      }`}>
                      {t('settings.uk')}
                    </p>
                  </div>
                </div>
              </button>
            </div>
          </div>
        </section>

        {/* Installation Section - Premium Design */}
        <section className="group relative bg-white/80 dark:bg-neutral-900/80 backdrop-blur-sm rounded-2xl sm:rounded-3xl border border-neutral-200/60 dark:border-neutral-800/60 overflow-hidden transition-all duration-500 hover:border-green-500/40 dark:hover:border-green-500/40 hover:shadow-2xl hover:shadow-green-500/10">
          {/* Gradient overlay on hover */}
          <div className="absolute inset-0 bg-gradient-to-br from-green-500/0 via-emerald-500/0 to-teal-500/0 group-hover:from-green-500/5 group-hover:via-emerald-500/3 group-hover:to-teal-500/5 transition-all duration-500 pointer-events-none" />

          {/* Section Header - Enhanced */}
          <div className="relative p-5 sm:p-6 lg:p-8 border-b border-neutral-200/60 dark:border-neutral-800/60 bg-gradient-to-r from-transparent via-neutral-50/50 dark:via-neutral-900/50 to-transparent">
            <div className="flex items-start sm:items-center gap-4">
              <div className="relative p-3 bg-gradient-to-br from-green-500 via-emerald-500 to-teal-500 rounded-xl flex-shrink-0 shadow-lg shadow-green-500/30 group-hover:shadow-xl group-hover:shadow-green-500/40 transition-all duration-300 group-hover:scale-110">
                <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent rounded-xl" />
                <Download className="relative w-6 h-6 sm:w-7 sm:h-7 text-white" strokeWidth={2.5} />
              </div>
              <div className="flex-1 min-w-0">
                <h2 className="text-xl sm:text-2xl font-bold text-neutral-900 dark:text-white">
                  {t('settings.install')}
                </h2>
                <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-1.5">
                  {t('settings.installDescription')}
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
                  {t('settings.installIphone')}
                </h3>
              </div>
              <ol className="space-y-3 ml-2">
                <li className="flex items-start gap-3 text-sm sm:text-base text-neutral-700 dark:text-neutral-300">
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-500 text-white font-bold flex items-center justify-center text-xs mt-0.5">1</span>
                  <span>{t('settings.installIphoneStep1')}</span>
                </li>
                <li className="flex items-start gap-3 text-sm sm:text-base text-neutral-700 dark:text-neutral-300">
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-500 text-white font-bold flex items-center justify-center text-xs mt-0.5">2</span>
                  <span>{t('settings.installIphoneStep2')}</span>
                </li>
                <li className="flex items-start gap-3 text-sm sm:text-base text-neutral-700 dark:text-neutral-300">
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-500 text-white font-bold flex items-center justify-center text-xs mt-0.5">3</span>
                  <span>{t('settings.installIphoneStep3')}</span>
                </li>
                <li className="flex items-start gap-3 text-sm sm:text-base text-neutral-700 dark:text-neutral-300">
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-500 text-white font-bold flex items-center justify-center text-xs mt-0.5">4</span>
                  <span>{t('settings.installIphoneStep4')}</span>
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
                  {t('settings.installAndroid')}
                </h3>
              </div>
              <ol className="space-y-3 ml-2">
                <li className="flex items-start gap-3 text-sm sm:text-base text-neutral-700 dark:text-neutral-300">
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-green-500 text-white font-bold flex items-center justify-center text-xs mt-0.5">1</span>
                  <span>{t('settings.installAndroidStep1')}</span>
                </li>
                <li className="flex items-start gap-3 text-sm sm:text-base text-neutral-700 dark:text-neutral-300">
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-green-500 text-white font-bold flex items-center justify-center text-xs mt-0.5">2</span>
                  <span>{t('settings.installAndroidStep2')}</span>
                </li>
                <li className="flex items-start gap-3 text-sm sm:text-base text-neutral-700 dark:text-neutral-300">
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-green-500 text-white font-bold flex items-center justify-center text-xs mt-0.5">3</span>
                  <span>{t('settings.installAndroidStep3')}</span>
                </li>
                <li className="flex items-start gap-3 text-sm sm:text-base text-neutral-700 dark:text-neutral-300">
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-green-500 text-white font-bold flex items-center justify-center text-xs mt-0.5">4</span>
                  <span>{t('settings.installAndroidStep4')}</span>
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
                  {t('settings.installDesktop')}
                </h3>
              </div>
              <ol className="space-y-3 ml-2">
                <li className="flex items-start gap-3 text-sm sm:text-base text-neutral-700 dark:text-neutral-300">
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-purple-500 text-white font-bold flex items-center justify-center text-xs mt-0.5">1</span>
                  <span>{t('settings.installDesktopStep1')}</span>
                </li>
                <li className="flex items-start gap-3 text-sm sm:text-base text-neutral-700 dark:text-neutral-300">
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-purple-500 text-white font-bold flex items-center justify-center text-xs mt-0.5">2</span>
                  <span>{t('settings.installDesktopStep2')}</span>
                </li>
                <li className="flex items-start gap-3 text-sm sm:text-base text-neutral-700 dark:text-neutral-300">
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-purple-500 text-white font-bold flex items-center justify-center text-xs mt-0.5">3</span>
                  <span>{t('settings.installDesktopStep3')}</span>
                </li>
                <li className="flex items-start gap-3 text-sm sm:text-base text-neutral-700 dark:text-neutral-300">
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-purple-500 text-white font-bold flex items-center justify-center text-xs mt-0.5">4</span>
                  <span>{t('settings.installDesktopStep4')}</span>
                </li>
              </ol>
            </div>
          </div>
        </section>

        {/* Légal Section - Premium Design */}
        <section className="group relative bg-white/80 dark:bg-neutral-900/80 backdrop-blur-sm rounded-2xl sm:rounded-3xl border border-neutral-200/60 dark:border-neutral-800/60 overflow-hidden transition-all duration-500 hover:border-amber-500/40 dark:hover:border-amber-500/40 hover:shadow-2xl hover:shadow-amber-500/10">
          {/* Gradient overlay on hover */}
          <div className="absolute inset-0 bg-gradient-to-br from-amber-500/0 via-orange-500/0 to-red-500/0 group-hover:from-amber-500/5 group-hover:via-orange-500/3 group-hover:to-red-500/5 transition-all duration-500 pointer-events-none" />

          {/* Section Header - Enhanced */}
          <div className="relative p-5 sm:p-6 lg:p-8 border-b border-neutral-200/60 dark:border-neutral-800/60 bg-gradient-to-r from-transparent via-neutral-50/50 dark:via-neutral-900/50 to-transparent">
            <div className="flex items-start sm:items-center gap-4">
              <div className="relative p-3 bg-gradient-to-br from-amber-500 via-orange-500 to-red-500 rounded-xl flex-shrink-0 shadow-lg shadow-amber-500/30 group-hover:shadow-xl group-hover:shadow-amber-500/40 transition-all duration-300 group-hover:scale-110">
                <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent rounded-xl" />
                <Shield className="relative w-6 h-6 sm:w-7 sm:h-7 text-white" strokeWidth={2.5} />
              </div>
              <div className="flex-1 min-w-0">
                <h2 className="text-xl sm:text-2xl font-bold text-neutral-900 dark:text-white">
                  {t('settings.legal')}
                </h2>
                <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-1.5">
                  {t('settings.legalInfo')}
                </p>
              </div>
            </div>
          </div>

          {/* Legal Links - Enhanced Design */}
          <div className="relative p-5 sm:p-6 lg:p-8 space-y-4">
            <button
              onClick={() => setShowTerms(true)}
              className="group/legal w-full min-h-[90px] p-5 rounded-2xl bg-neutral-50 dark:bg-neutral-800/50 hover:bg-neutral-100 dark:hover:bg-neutral-700/50 transition-all duration-300 flex items-center justify-between active:scale-95 hover:scale-[1.02] border border-transparent hover:border-neutral-200 dark:hover:border-neutral-700 shadow-sm hover:shadow-lg"
              aria-label={t('settings.viewTerms')}
            >
              <div className="flex items-center gap-4 flex-1 min-w-0">
                <div className="p-3 bg-white dark:bg-neutral-900 rounded-xl flex-shrink-0 shadow-md group-hover/legal:shadow-lg transition-all duration-300 group-hover/legal:scale-110">
                  <FileText className="w-6 h-6 text-amber-600 dark:text-amber-400" strokeWidth={2} />
                </div>
                <div className="text-left flex-1 min-w-0">
                  <p className="text-lg sm:text-xl font-bold text-neutral-900 dark:text-white mb-1.5">
                    {t('settings.terms')}
                  </p>
                  <p className="text-sm text-neutral-500 dark:text-neutral-400">
                    {t('settings.termsDescription')}
                  </p>
                </div>
              </div>
              <ChevronRight className="w-6 h-6 text-neutral-400 group-hover/legal:text-amber-600 dark:group-hover/legal:text-amber-400 transition-all duration-300 flex-shrink-0 ml-2 group-hover/legal:translate-x-1" strokeWidth={2.5} />
            </button>

            <button
              onClick={() => setShowPrivacy(true)}
              className="group/legal w-full min-h-[90px] p-5 rounded-2xl bg-neutral-50 dark:bg-neutral-800/50 hover:bg-neutral-100 dark:hover:bg-neutral-700/50 transition-all duration-300 flex items-center justify-between active:scale-95 hover:scale-[1.02] border border-transparent hover:border-neutral-200 dark:hover:border-neutral-700 shadow-sm hover:shadow-lg"
              aria-label={t('settings.viewPrivacy')}
            >
              <div className="flex items-center gap-4 flex-1 min-w-0">
                <div className="p-3 bg-white dark:bg-neutral-900 rounded-xl flex-shrink-0 shadow-md group-hover/legal:shadow-lg transition-all duration-300 group-hover/legal:scale-110">
                  <Shield className="w-6 h-6 text-amber-600 dark:text-amber-400" strokeWidth={2} />
                </div>
                <div className="text-left flex-1 min-w-0">
                  <p className="text-lg sm:text-xl font-bold text-neutral-900 dark:text-white mb-1.5">
                    {t('settings.privacy')}
                  </p>
                  <p className="text-sm text-neutral-500 dark:text-neutral-400">
                    {t('settings.privacyDescription')}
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
            <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-400 font-medium">
              SnapFolioo v{APP_VERSION}
            </p>
          </div>
          <p className="text-sm text-neutral-400 dark:text-neutral-500 px-4">
            {t('settings.appDescription')}
          </p>

          {/* Copyright */}
          <div className="pt-4 border-t border-neutral-200 dark:border-neutral-800">
            <p className="text-xs sm:text-sm text-neutral-500 dark:text-neutral-400">
              © {new Date().getFullYear()} SnapFolioo. {t('settings.copyright')}
            </p>
            <p className="text-xs text-neutral-400 dark:text-neutral-500 mt-1">
              {t('settings.appCreatedBy')} <span className="font-semibold">Zoubeir</span>
            </p>
            <p className="text-xs text-neutral-400 dark:text-neutral-500 mt-2">
              {t('settings.copyrightWarning')}
            </p>
          </div>
        </div>

        {/* Bottom Safe Area for Mobile */}
        <div className="h-8 sm:h-0" aria-hidden="true"></div>
      </div>

      {/* Terms Modal - Enhanced */}
      {showTerms && (
        <LegalModal
          title={t('settings.terms')}
          onClose={() => setShowTerms(false)}
        >
          <div className="prose prose-sm sm:prose-base prose-neutral dark:prose-invert max-w-none">
            <h3 className="text-base sm:text-lg font-semibold">1. Acceptation des conditions</h3>
            <p className="text-sm sm:text-base">
              En accédant et en utilisant SnapFolioo, vous acceptez d'être lié par ces conditions d'utilisation.
              Si vous n'acceptez pas ces conditions, veuillez ne pas utiliser notre service.
            </p>

            <h3 className="text-base sm:text-lg font-semibold mt-6">2. Description du service</h3>
            <p className="text-sm sm:text-base">
              SnapFolioo est une plateforme de création de portfolios professionnels permettant aux utilisateurs
              de concevoir, personnaliser et publier leurs portfolios en ligne. Nous nous réservons le droit de
              modifier, suspendre ou interrompre tout ou partie du service à tout moment.
            </p>

            <h3 className="text-base sm:text-lg font-semibold mt-6">3. Compte utilisateur</h3>
            <p className="text-sm sm:text-base">
              Pour utiliser SnapFolioo, vous devez créer un compte. Vous êtes responsable de :
            </p>
            <ul className="text-sm sm:text-base list-disc list-inside space-y-1 mt-2">
              <li>Maintenir la confidentialité de vos identifiants</li>
              <li>Toutes les activités effectuées sous votre compte</li>
              <li>Nous notifier immédiatement de toute utilisation non autorisée</li>
            </ul>

            <h3 className="text-base sm:text-lg font-semibold mt-6">4. Propriété intellectuelle</h3>
            <p className="text-sm sm:text-base">
              Vous conservez tous les droits sur le contenu que vous créez. Cependant, en publiant votre portfolio,
              vous nous accordez une licence mondiale pour héberger, stocker et afficher votre contenu dans le
              cadre du service.
            </p>

            <h3 className="text-base sm:text-lg font-semibold mt-6">5. Utilisation acceptable</h3>
            <p className="text-sm sm:text-base">
              Vous vous engagez à ne pas :
            </p>
            <ul className="text-sm sm:text-base list-disc list-inside space-y-1 mt-2">
              <li>Publier du contenu illégal, offensant ou inapproprié</li>
              <li>Violer les droits de propriété intellectuelle d'autrui</li>
              <li>Utiliser le service pour du spam ou des activités malveillantes</li>
              <li>Tenter d'accéder de manière non autorisée à nos systèmes</li>
            </ul>

            <h3 className="text-base sm:text-lg font-semibold mt-6">6. Limitation de responsabilité</h3>
            <p className="text-sm sm:text-base">
              SnapFolioo est fourni "tel quel" sans garantie d'aucune sorte. Nous ne sommes pas responsables
              des dommages directs, indirects ou consécutifs résultant de l'utilisation du service.
            </p>

            <h3 className="text-base sm:text-lg font-semibold mt-6">7. Modifications</h3>
            <p className="text-sm sm:text-base">
              Nous nous réservons le droit de modifier ces conditions à tout moment. Les modifications seront
              effectives dès leur publication sur cette page.
            </p>

            <h3 className="text-base sm:text-lg font-semibold mt-6">8. Contact</h3>
            <p className="text-sm sm:text-base">
              Pour toute question concernant ces conditions, contactez-nous à : legal@snapfolioo.com
            </p>
          </div>
        </LegalModal>
      )}

      {/* Privacy Modal - Enhanced */}
      {showPrivacy && (
        <LegalModal
          title={t('settings.privacy')}
          onClose={() => setShowPrivacy(false)}
        >
          <div className="prose prose-sm sm:prose-base prose-neutral dark:prose-invert max-w-none">
            <h3 className="text-base sm:text-lg font-semibold">1. Introduction</h3>
            <p className="text-sm sm:text-base">
              Chez SnapFolioo, nous prenons votre vie privée très au sérieux. Cette politique explique comment
              nous collectons, utilisons et protégons vos informations personnelles.
            </p>

            <h3 className="text-base sm:text-lg font-semibold mt-6">2. Informations collectées</h3>
            <p className="text-sm sm:text-base">
              Nous collectons les informations suivantes :
            </p>
            <ul className="text-sm sm:text-base list-disc list-inside space-y-1 mt-2">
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

            <h3 className="text-base sm:text-lg font-semibold mt-6">3. Utilisation des données</h3>
            <p className="text-sm sm:text-base">
              Nous utilisons vos données pour :
            </p>
            <ul className="text-sm sm:text-base list-disc list-inside space-y-1 mt-2">
              <li>Fournir et améliorer nos services</li>
              <li>Personnaliser votre expérience</li>
              <li>Communiquer avec vous (mises à jour, support)</li>
              <li>Assurer la sécurité et prévenir la fraude</li>
              <li>Analyser l'utilisation du service (de manière anonymisée)</li>
            </ul>

            <h3 className="text-base sm:text-lg font-semibold mt-6">4. Partage des données</h3>
            <p className="text-sm sm:text-base">
              Nous ne vendons jamais vos données personnelles. Nous pouvons partager vos informations uniquement :
            </p>
            <ul className="text-sm sm:text-base list-disc list-inside space-y-1 mt-2">
              <li>Avec votre consentement explicite</li>
              <li>Avec des prestataires de services (hébergement, analytics) sous contrat de confidentialité</li>
              <li>Si requis par la loi ou pour protéger nos droits légaux</li>
            </ul>

            <h3 className="text-base sm:text-lg font-semibold mt-6">5. Sécurité des données</h3>
            <p className="text-sm sm:text-base">
              Nous mettons en œuvre des mesures de sécurité robustes :
            </p>
            <ul className="text-sm sm:text-base list-disc list-inside space-y-1 mt-2">
              <li>Chiffrement SSL/TLS pour toutes les communications</li>
              <li>Stockage sécurisé dans des centres de données certifiés</li>
              <li>Authentification forte et gestion des accès</li>
              <li>Sauvegardes régulières et plans de récupération</li>
              <li>Audits de sécurité périodiques</li>
            </ul>

            <h3 className="text-base sm:text-lg font-semibold mt-6">6. Vos droits</h3>
            <p className="text-sm sm:text-base">
              Conformément au RGPD, vous avez le droit de :
            </p>
            <ul className="text-sm sm:text-base list-disc list-inside space-y-1 mt-2">
              <li>Accéder à vos données personnelles</li>
              <li>Rectifier les informations inexactes</li>
              <li>Supprimer votre compte et vos données</li>
              <li>Exporter vos données (portabilité)</li>
              <li>Vous opposer au traitement de vos données</li>
              <li>Retirer votre consentement à tout moment</li>
            </ul>

            <h3 className="text-base sm:text-lg font-semibold mt-6">7. Cookies</h3>
            <p className="text-sm sm:text-base">
              Nous utilisons des cookies essentiels pour :
            </p>
            <ul className="text-sm sm:text-base list-disc list-inside space-y-1 mt-2">
              <li>Maintenir votre session connectée</li>
              <li>Mémoriser vos préférences (thème, langue)</li>
              <li>Améliorer les performances du site</li>
            </ul>
            <p className="text-sm sm:text-base mt-4">
              Vous pouvez désactiver les cookies dans votre navigateur, mais certaines fonctionnalités
              pourraient ne plus fonctionner correctement.
            </p>

            <h3 className="text-base sm:text-lg font-semibold mt-6">8. Conservation des données</h3>
            <p className="text-sm sm:text-base">
              Nous conservons vos données aussi longtemps que votre compte est actif. Après suppression
              de votre compte, vos données sont définitivement effacées sous 30 jours.
            </p>

            <h3 className="text-base sm:text-lg font-semibold mt-6">9. Modifications</h3>
            <p className="text-sm sm:text-base">
              Cette politique peut être mise à jour. Nous vous informerons des changements importants
              par email ou via une notification dans l'application.
            </p>

            <h3 className="text-base sm:text-lg font-semibold mt-6">10. Contact</h3>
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

// Legal Modal Component - Enhanced
function LegalModal({
  title,
  children,
  onClose,
}: {
  title: string;
  children: React.ReactNode;
  onClose: () => void;
}) {
  const { t } = useLanguage();

  return (
    <div className="fixed inset-0 z-[9999] flex items-end sm:items-center justify-center bg-black/70 backdrop-blur-sm animate-in fade-in duration-300">
      <div className="bg-white dark:bg-neutral-900 rounded-t-3xl sm:rounded-3xl shadow-2xl w-full sm:max-w-3xl sm:mx-4 max-h-[92vh] sm:max-h-[90vh] overflow-hidden flex flex-col animate-in slide-in-from-bottom sm:slide-in-from-bottom-4 zoom-in-95 duration-300">
        {/* Header - Enhanced */}
        <div className="flex items-center justify-between p-5 sm:p-6 border-b border-neutral-200 dark:border-neutral-800 flex-shrink-0 bg-gradient-to-r from-neutral-50/50 dark:from-neutral-900/50 to-transparent">
          <h2 className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-neutral-900 to-neutral-700 dark:from-white dark:to-neutral-300 bg-clip-text text-transparent pr-2 flex-1 min-w-0">
            {title}
          </h2>
          <button
            onClick={onClose}
            className="min-w-[44px] min-h-[44px] p-2.5 hover:bg-neutral-100 dark:hover:bg-neutral-800 rounded-xl transition-all duration-200 flex items-center justify-center group hover:scale-110 active:scale-95"
            aria-label={t('common.close')}
          >
            <svg
              className="w-6 h-6 text-neutral-600 dark:text-neutral-400 transition-transform group-hover:rotate-90"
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

        {/* Content - Scrollable with enhanced styling */}
        <div className="flex-1 overflow-y-auto overscroll-contain p-5 sm:p-6 custom-scrollbar">
          <div className="text-neutral-700 dark:text-neutral-300">{children}</div>
        </div>

        {/* Footer - Enhanced */}
        <div className="p-5 sm:p-6 border-t border-neutral-200 dark:border-neutral-800 flex justify-end flex-shrink-0 bg-gradient-to-r from-transparent to-neutral-50/50 dark:to-neutral-900/50">
          <button
            onClick={onClose}
            className="min-h-[48px] w-full sm:w-auto px-8 py-3 bg-gradient-to-r from-brand-500 to-brand-600 hover:from-brand-600 hover:to-brand-700 active:from-brand-700 active:to-brand-800 text-white rounded-xl font-semibold transition-all duration-200 text-base shadow-lg hover:shadow-xl active:scale-95"
            aria-label={t('common.close')}
          >
            {t('common.close')}
          </button>
        </div>
      </div>
    </div>
  );
}
