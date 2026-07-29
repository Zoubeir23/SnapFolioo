import React from 'react';
import { X, Download, Share2, Globe, FileText, ExternalLink, CheckCircle, ArrowRight, Copy, Link as LinkIcon } from 'lucide-react';
import { Portfolio } from '../../lib/supabase';
import { useToast } from '../../contexts/ToastContext';
import { useEscapeKey } from '../../hooks/useEscapeKey';

interface HelpGuideProps {
  portfolio?: Portfolio;
  onClose: () => void;
}

export function HelpGuide({ portfolio, onClose }: HelpGuideProps) {
  const { showToast } = useToast();
  useEscapeKey(onClose);

  const steps = [
    {
      id: 1,
      title: 'Étape 1 : Exporter votre portfolio',
      description: 'Téléchargez votre portfolio en fichier HTML sur votre ordinateur',
      icon: Download,
      details: [
        'Dans l\'éditeur de portfolio, cherchez le bouton "Export HTML" (il est en bas à droite)',
        'Cliquez une fois sur ce bouton',
        'Attendez quelques secondes... Un fichier va se télécharger automatiquement',
        'Le fichier s\'appellera quelque chose comme "portfolio-1234567890.html"',
        'Ce fichier se trouve maintenant dans votre dossier "Téléchargements" sur votre ordinateur',
        '⚠️ Important : Notez où se trouve ce fichier, vous en aurez besoin à l\'étape suivante !'
      ],
      color: 'from-blue-500 to-blue-600',
      imageNote: 'Le fichier téléchargé ressemble à une icône de document avec "HTML" écrit dessus'
    },
    {
      id: 2,
      title: 'Étape 2 : Mettre en ligne avec GitHub Pages (GRATUIT)',
      description: 'Nous allons utiliser GitHub Pages car c\'est 100% gratuit et très simple',
      icon: Globe,
      details: [
        'Allez sur le site : https://github.com (ouvrez dans un nouvel onglet)',
        'Cliquez sur "Sign up" (S\'inscrire) en haut à droite',
        'Remplissez le formulaire : choisissez un nom d\'utilisateur, votre email, et un mot de passe',
        'Validez votre email (GitHub vous enverra un email de confirmation)',
        'Une fois connecté, cliquez sur le "+" en haut à droite, puis sur "New repository"',
        'Donnez un nom à votre dépôt, par exemple "mon-portfolio"',
        'Cochez la case "Public" (important pour que ce soit gratuit)',
        'Cochez la case "Add a README file"',
        'Cliquez sur "Create repository" (créer le dépôt)',
        'Maintenant, sur la page qui s\'ouvre, cliquez sur "uploading an existing file"',
        'Glissez-déposez votre fichier HTML téléchargé (celui de l\'étape 1) dans la zone',
        'En bas de la page, écrivez "Mise en ligne" dans le champ "Commit changes"',
        'Cliquez sur le bouton vert "Commit changes"',
        'Allez dans "Settings" (Paramètres) en haut de la page',
        'Dans le menu de gauche, cliquez sur "Pages"',
        'Sous "Source", choisissez "Deploy from a branch"',
        'Sélectionnez "main" dans le menu déroulant',
        'Cliquez sur "Save" (Enregistrer)',
        'Attendez 1-2 minutes, puis rafraîchissez la page',
        'Vous verrez un lien comme "https://votrenom.github.io/mon-portfolio/"',
        '🎉 Votre portfolio est maintenant en ligne ! Copiez ce lien, c\'est l\'adresse de votre portfolio !'
      ],
      color: 'from-green-500 to-green-600',
      links: [
        { name: 'GitHub (Recommandé - GRATUIT)', url: 'https://github.com', description: '100% gratuit, très fiable' }
      ],
      detailedGuide: true
    },
    {
      id: 3,
      title: 'Étape 3 : Partager votre portfolio',
      description: 'Partagez le lien de votre portfolio avec vos contacts, amis, ou recruteurs',
      icon: Share2,
      details: [
        'Copiez le lien de votre portfolio (celui que vous avez obtenu à l\'étape 2)',
        'Pour copier : cliquez sur le lien avec le bouton droit de la souris, puis "Copier"',
        'Ou bien sélectionnez tout le lien avec la souris, puis appuyez sur Ctrl+C (ou Cmd+C sur Mac)',
        'Vous pouvez maintenant partager ce lien de plusieurs façons :',
        '  • Par email : collez le lien dans votre email (Ctrl+V ou Cmd+V)',
        '  • Par SMS : envoyez le lien par message',
        '  • Par WhatsApp : partagez le lien dans une conversation',
        '  • Sur votre CV : ajoutez le lien dans la section "Portfolio" de votre CV',
        'Quand quelqu\'un clique sur votre lien, il verra votre portfolio complet !'
      ],
      color: 'from-purple-500 to-purple-600'
    },
    {
      id: 4,
      title: 'Étape 4 : Partager sur les réseaux sociaux',
      description: 'Faites connaître votre portfolio sur LinkedIn, Facebook, Twitter, Instagram',
      icon: ExternalLink,
      details: [
        'Copiez le lien de votre portfolio (comme à l\'étape 3)',
        'Choisissez le réseau social où vous voulez partager :',
        '  • LinkedIn : parfait pour les recruteurs et professionnels',
        '  • Facebook : pour partager avec vos amis et votre famille',
        '  • Twitter : pour une audience plus large',
        '  • Instagram : ajoutez le lien dans votre bio ou dans une publication',
        'Collez le lien dans votre publication',
        'Ajoutez un message comme : "Découvrez mon nouveau portfolio professionnel ! [votre lien]"',
        'Publiez ! Vos contacts pourront voir votre travail'
      ],
      color: 'from-pink-500 to-pink-600',
      socialNetworks: [
        { name: 'LinkedIn', iconSrc: '/icons/linkedin-icon.svg', color: 'bg-[#0A66C2]', url: 'https://www.linkedin.com' },
        { name: 'Facebook', iconSrc: '/icons/facebook-icon.svg', color: 'bg-[#0866FF]', url: 'https://www.facebook.com' },
        { name: 'Twitter', iconSrc: '/icons/twitter-icon.svg', color: 'bg-black dark:bg-neutral-900', url: 'https://twitter.com' },
        { name: 'Instagram', iconSrc: '/icons/instagram-icon.svg', color: 'bg-gradient-to-r from-purple-600 to-pink-600', url: 'https://www.instagram.com' }
      ]
    }
  ];

  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      showToast('success', 'Lien copié dans le presse-papiers !');
    } catch {
      showToast('error', 'Erreur lors de la copie du lien');
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Guide d'aide"
      className="fixed inset-0 z-[10000] flex items-center justify-center p-4"
      onClick={onClose}
      style={{
        backgroundColor: 'rgba(0, 0, 0, 0.6)',
        backdropFilter: 'blur(8px)',
      } as React.CSSProperties}
    >
      <div
        className="bg-white dark:bg-neutral-900 rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 z-10 bg-white dark:bg-neutral-900 border-b border-neutral-200 dark:border-neutral-800 px-6 py-4 flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-neutral-900 dark:text-white">
              Guide d'aide : Mettre en ligne et partager votre portfolio
            </h2>
            <p className="text-sm text-neutral-600 dark:text-neutral-400 mt-1">
              Suivez ces étapes simples pour partager votre portfolio avec le monde
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-neutral-100 dark:hover:bg-neutral-800 rounded-lg transition-colors"
            aria-label="Fermer"
          >
            <X size={24} className="text-neutral-600 dark:text-neutral-400" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div
                key={step.id}
                className="border-2 border-neutral-200 dark:border-neutral-800 rounded-xl p-6 hover:border-brand-500 dark:hover:border-brand-400 transition-all"
              >
                {/* Step Header */}
                <div className="flex items-start gap-4 mb-4">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${step.color} flex items-center justify-center flex-shrink-0 shadow-lg`}>
                    <Icon size={24} className="text-white" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs font-bold text-neutral-500 dark:text-neutral-400 uppercase tracking-wider">
                        Étape {step.id}
                      </span>
                      {index < steps.length - 1 && (
                        <ArrowRight size={16} className="text-neutral-400" />
                      )}
                    </div>
                    <h3 className="text-xl font-bold text-neutral-900 dark:text-white mb-2">
                      {step.title}
                    </h3>
                    <p className="text-neutral-600 dark:text-neutral-400">
                      {step.description}
                    </p>
                  </div>
                </div>

                {/* Step Details */}
                <div className="ml-16 space-y-3">
                  <ul className="space-y-2">
                    {step.details.map((detail, i) => (
                      <li key={i} className="flex items-start gap-3 text-neutral-700 dark:text-neutral-300">
                        <CheckCircle size={18} className="text-green-500 mt-0.5 flex-shrink-0" />
                        <span className="text-sm leading-relaxed">{detail}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Links for Step 2 */}
                  {step.links && (
                    <div className="mt-4 pt-4 border-t border-neutral-200 dark:border-neutral-800">
                      <p className="text-sm font-semibold text-neutral-700 dark:text-neutral-300 mb-3">
                        🎯 Nous recommandons GitHub Pages car c'est :
                      </p>
                      <ul className="space-y-2 mb-4 text-sm text-neutral-600 dark:text-neutral-400">
                        <li className="flex items-start gap-2">
                          <span className="text-green-500 mt-1">✓</span>
                          <span><strong>100% GRATUIT</strong> - Aucun coût, même après des années</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="text-green-500 mt-1">✓</span>
                          <span><strong>Très fiable</strong> - Utilisé par des millions de personnes</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="text-green-500 mt-1">✓</span>
                          <span><strong>Simple à utiliser</strong> - Pas besoin de connaissances techniques</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="text-green-500 mt-1">✓</span>
                          <span><strong>Rapide</strong> - Votre portfolio sera en ligne en quelques minutes</span>
                        </li>
                      </ul>
                      <div className="bg-blue-50 dark:bg-blue-900/20 border-2 border-blue-200 dark:border-blue-800 rounded-xl p-4 mb-4">
                        <p className="text-sm font-semibold text-blue-900 dark:text-blue-100 mb-2">
                          📝 Guide détaillé GitHub Pages :
                        </p>
                        <a
                          href="https://github.com"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-all active:scale-95"
                        >
                          <ExternalLink size={18} />
                          Ouvrir GitHub (gratuit)
                        </a>
                        <p className="text-xs text-blue-700 dark:text-blue-300 mt-2">
                          Suivez les instructions détaillées ci-dessus étape par étape
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Social Networks for Step 4 */}
                  {step.socialNetworks && (
                    <div className="mt-4 pt-4 border-t border-neutral-200 dark:border-neutral-800">
                      <p className="text-sm font-semibold text-neutral-700 dark:text-neutral-300 mb-3">
                        Partagez sur vos réseaux :
                      </p>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                        {step.socialNetworks.map((social, i) => {
                          return (
                            <button
                              key={i}
                              onClick={() => {
                                const url = portfolio 
                                  ? `${window.location.origin}/portfolio/${portfolio.slug}`
                                  : 'https://votrenom.netlify.app';
                                const text = portfolio
                                  ? `Découvrez mon portfolio : ${portfolio.title}`
                                  : 'Découvrez mon portfolio professionnel';
                                
                                // Ouvrir le réseau social avec le lien pré-rempli
                                const shareUrls: Record<string, string> = {
                                  'LinkedIn': `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`,
                                  'Facebook': `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
                                  'Twitter': `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`,
                                  'Instagram': 'https://www.instagram.com' // Instagram ne supporte pas le partage direct
                                };
                                
                                if (shareUrls[social.name]) {
                                  window.open(shareUrls[social.name], '_blank');
                                }
                              }}
                              className={`flex flex-col items-center gap-2 p-4 rounded-lg ${social.color} text-white hover:opacity-90 transition-all active:scale-95`}
                            >
                              <img 
                                src={social.iconSrc} 
                                alt={social.name}
                                className="w-7 h-7 object-contain filter brightness-0 invert"
                                style={{ imageRendering: 'crisp-edges' }}
                                width="28"
                                height="28"
                              />
                              <span className="text-xs font-semibold">{social.name}</span>
                            </button>
                          );
                        })}
                      </div>
                      {portfolio && (
                        <div className="mt-4 p-3 bg-neutral-50 dark:bg-neutral-800 rounded-lg flex items-center gap-3">
                          <LinkIcon size={18} className="text-neutral-400" />
                          <div className="flex-1 min-w-0">
                            <p className="text-xs text-neutral-500 dark:text-neutral-400 mb-1">
                              Lien de votre portfolio :
                            </p>
                            <p className="text-sm font-mono text-neutral-900 dark:text-white truncate">
                              {window.location.origin}/portfolio/{portfolio.slug}
                            </p>
                          </div>
                          <button
                            onClick={() => {
                              const url = `${window.location.origin}/portfolio/${portfolio.slug}`;
                              copyToClipboard(url);
                            }}
                            className="p-2 hover:bg-neutral-200 dark:hover:bg-neutral-700 rounded-lg transition-colors"
                            title="Copier le lien"
                          >
                            <Copy size={18} className="text-neutral-600 dark:text-neutral-400" />
                          </button>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            );
          })}

          {/* Important Notes */}
          <div className="mt-8 p-6 bg-yellow-50 dark:bg-yellow-900/20 rounded-xl border-2 border-yellow-200 dark:border-yellow-800">
            <h3 className="text-lg font-bold text-yellow-900 dark:text-yellow-100 mb-3 flex items-center gap-2">
              <FileText size={20} className="text-yellow-600 dark:text-yellow-400" />
              ⚠️ Points importants à retenir
            </h3>
            <ul className="space-y-3 text-sm text-yellow-800 dark:text-yellow-200">
              <li className="flex items-start gap-2">
                <span className="text-yellow-600 dark:text-yellow-400 mt-1 font-bold">1.</span>
                <span><strong>Gardez votre fichier HTML</strong> : Ne le supprimez pas de votre ordinateur, vous pourriez en avoir besoin plus tard</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-yellow-600 dark:text-yellow-400 mt-1 font-bold">2.</span>
                <span><strong>Testez votre lien</strong> : Après avoir mis en ligne, ouvrez le lien dans un nouvel onglet pour vérifier que tout fonctionne</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-yellow-600 dark:text-yellow-400 mt-1 font-bold">3.</span>
                <span><strong>Mettez à jour régulièrement</strong> : Quand vous ajoutez de nouveaux projets, exportez à nouveau et remplacez le fichier sur GitHub</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-yellow-600 dark:text-yellow-400 mt-1 font-bold">4.</span>
                <span><strong>Votre lien ne change pas</strong> : Une fois créé, votre lien GitHub reste le même, même si vous mettez à jour votre portfolio</span>
              </li>
            </ul>
          </div>

          {/* Quick Tips */}
          <div className="mt-6 p-6 bg-gradient-to-r from-brand-50 to-accent-50 dark:from-brand-900/20 dark:to-accent-900/20 rounded-xl border-2 border-brand-200 dark:border-brand-800">
            <h3 className="text-lg font-bold text-neutral-900 dark:text-white mb-3 flex items-center gap-2">
              <FileText size={20} className="text-brand-600 dark:text-brand-400" />
              💡 Conseils pour maximiser votre visibilité
            </h3>
            <ul className="space-y-2 text-sm text-neutral-700 dark:text-neutral-300">
              <li className="flex items-start gap-2">
                <span className="text-brand-600 dark:text-brand-400 mt-1">•</span>
                <span><strong>Ajoutez le lien dans votre signature email</strong> : Tous vos emails contiendront un lien vers votre portfolio</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-brand-600 dark:text-brand-400 mt-1">•</span>
                <span><strong>Partagez sur LinkedIn</strong> : C'est le meilleur endroit pour attirer des recruteurs et des clients</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-brand-600 dark:text-brand-400 mt-1">•</span>
                <span><strong>Mettez-le sur votre CV</strong> : Dans la section "Portfolio" ou "Liens", ajoutez votre lien GitHub</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-brand-600 dark:text-brand-400 mt-1">•</span>
                <span><strong>Partagez avec vos amis</strong> : Demandez-leur de partager votre portfolio s'ils aiment votre travail</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Footer */}
        <div className="sticky bottom-0 bg-white dark:bg-neutral-900 border-t border-neutral-200 dark:border-neutral-800 px-6 py-4 flex items-center justify-end gap-3">
          <button
            onClick={onClose}
            className="px-6 py-2.5 bg-brand-500 hover:bg-brand-600 text-white font-semibold rounded-xl transition-all active:scale-95"
          >
            J'ai compris
          </button>
        </div>
      </div>
    </div>
  );
}

