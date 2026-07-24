import React from 'react';
import { Search, AlertCircle, CheckCircle, Lightbulb, TrendingUp } from 'lucide-react';
import { Portfolio } from '../../lib/supabase';
import { analyzeSEO, generateSEO } from '../../utils/seoGenerator';
import { useDarkMode } from '../../hooks/useDarkMode';

interface SEOPanelProps {
  portfolio: Portfolio;
}

export function SEOPanel({ portfolio }: SEOPanelProps) {
  const { isDark } = useDarkMode();
  const analysis = analyzeSEO(portfolio);
  const seo = generateSEO(portfolio);

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800';
    if (score >= 60) return 'text-orange-600 dark:text-orange-400 bg-orange-50 dark:bg-orange-900/20 border-orange-200 dark:border-orange-800';
    return 'text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800';
  };

  const getScoreLabel = (score: number) => {
    if (score >= 80) return 'Excellent';
    if (score >= 60) return 'Moyen';
    return 'À améliorer';
  };

  return (
    <div className="space-y-6">
      {/* Score SEO */}
      <div className={`p-6 rounded-xl border-2 ${getScoreColor(analysis.score)}`}>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-white dark:bg-neutral-800 flex items-center justify-center shadow-sm">
              <Search className={`w-6 h-6 ${analysis.score >= 80 ? 'text-green-600 dark:text-green-400' : analysis.score >= 60 ? 'text-orange-600 dark:text-orange-400' : 'text-red-600 dark:text-red-400'}`} />
            </div>
            <div>
              <h3 className="text-lg font-bold text-neutral-900 dark:text-white">Score SEO</h3>
              <p className="text-sm opacity-80 text-neutral-700 dark:text-neutral-300">Optimisation pour les moteurs de recherche</p>
            </div>
          </div>
          <div className="text-right">
            <div className="text-4xl font-bold text-neutral-900 dark:text-white">{analysis.score}</div>
            <div className="text-sm font-semibold text-neutral-700 dark:text-neutral-300">{getScoreLabel(analysis.score)}</div>
          </div>
        </div>
        <div className="w-full bg-white dark:bg-neutral-800 rounded-full h-3 overflow-hidden">
          <div
            className="h-full transition-all duration-500"
            style={{
              width: `${analysis.score}%`,
              backgroundColor: analysis.score >= 80 ? '#16a34a' : analysis.score >= 60 ? '#ea580c' : '#dc2626',
            }}
          />
        </div>
      </div>

      {/* Aperçu Google */}
      <div className="border-2 border-neutral-200 dark:border-neutral-700 rounded-xl p-6 bg-white dark:bg-neutral-800">
        <div className="flex items-center gap-2 mb-4">
          <TrendingUp className="w-5 h-5 text-blue-600 dark:text-blue-400" />
          <h3 className="text-lg font-bold text-neutral-900 dark:text-white">Aperçu Google</h3>
        </div>
        <div className="bg-neutral-50 dark:bg-neutral-900 p-4 rounded-lg border border-neutral-200 dark:border-neutral-700">
          <div className="text-sm text-blue-600 dark:text-blue-400 mb-1 font-mono">
            {portfolio.slug}.snapfolio.io
          </div>
          <div className="text-xl text-blue-800 dark:text-blue-300 font-medium mb-2 hover:underline cursor-pointer">
            {seo.title}
          </div>
          <div className="text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">
            {seo.description}
          </div>
        </div>
        <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-2">
          Aperçu de comment votre portfolio apparaîtra dans les résultats de recherche Google
        </p>
      </div>

      {/* Meta Tags */}
      <div className="border-2 border-neutral-200 dark:border-neutral-700 rounded-xl p-6 bg-white dark:bg-neutral-800">
        <h3 className="text-lg font-bold text-neutral-900 dark:text-white mb-4">Meta Tags Générés</h3>
        <div className="space-y-3">
          <div>
            <label className="text-xs font-bold text-neutral-600 dark:text-neutral-400 mb-1 block">Title</label>
            <div className="bg-neutral-50 dark:bg-neutral-900 p-3 rounded border border-neutral-200 dark:border-neutral-700 text-sm font-mono break-all text-neutral-900 dark:text-neutral-100">
              {seo.title}
            </div>
          </div>
          <div>
            <label className="text-xs font-bold text-neutral-600 dark:text-neutral-400 mb-1 block">Description</label>
            <div className="bg-neutral-50 dark:bg-neutral-900 p-3 rounded border border-neutral-200 dark:border-neutral-700 text-sm font-mono break-all text-neutral-900 dark:text-neutral-100">
              {seo.description}
            </div>
          </div>
          <div>
            <label className="text-xs font-bold text-neutral-600 dark:text-neutral-400 mb-1 block">Keywords</label>
            <div className="bg-neutral-50 dark:bg-neutral-900 p-3 rounded border border-neutral-200 dark:border-neutral-700">
              <div className="flex flex-wrap gap-2">
                {seo.keywords.map((keyword, i) => (
                  <span
                    key={i}
                    className="px-2 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 text-xs font-semibold rounded"
                  >
                    {keyword}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Problèmes */}
      {analysis.issues.length > 0 && (
        <div className="border-2 border-red-200 dark:border-red-800 bg-red-50 dark:bg-red-900/20 rounded-xl p-6">
          <div className="flex items-center gap-2 mb-4">
            <AlertCircle className="w-5 h-5 text-red-600 dark:text-red-400" />
            <h3 className="text-lg font-bold text-red-900 dark:text-red-300">Problèmes détectés</h3>
          </div>
          <ul className="space-y-2">
            {analysis.issues.map((issue, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-red-800 dark:text-red-300">
                <span className="text-red-600 dark:text-red-400 mt-0.5">•</span>
                {issue}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Recommandations */}
      {analysis.recommendations.length > 0 && (
        <div className="border-2 border-blue-200 dark:border-blue-800 bg-blue-50 dark:bg-blue-900/20 rounded-xl p-6">
          <div className="flex items-center gap-2 mb-4">
            <Lightbulb className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            <h3 className="text-lg font-bold text-blue-900 dark:text-blue-300">Recommandations</h3>
          </div>
          <ul className="space-y-2">
            {analysis.recommendations.map((rec, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-blue-800 dark:text-blue-300">
                <span className="text-blue-600 dark:text-blue-400 mt-0.5">•</span>
                {rec}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Tout est bon */}
      {analysis.issues.length === 0 && analysis.recommendations.length === 0 && (
        <div className="border-2 border-green-200 dark:border-green-800 bg-green-50 dark:bg-green-900/20 rounded-xl p-6">
          <div className="flex items-center gap-3">
            <CheckCircle className="w-6 h-6 text-green-600 dark:text-green-400" />
            <div>
              <h3 className="text-lg font-bold text-green-900 dark:text-green-300">Excellent travail !</h3>
              <p className="text-sm text-green-700 dark:text-green-400 mt-1">
                Votre portfolio est parfaitement optimisé pour le référencement.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
