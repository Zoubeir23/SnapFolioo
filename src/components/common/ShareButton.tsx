/**
 * ============================================================================
 * BOUTON DE PARTAGE - SNAPFOLIOO
 * ============================================================================
 *
 * Composant pour générer et partager des liens publics vers portfolios/CVs.
 */

import React, { useState } from 'react';
import { Share2, Link2, Check, ExternalLink } from 'lucide-react';
import { useToast } from '../../contexts/ToastContext';

interface ShareButtonProps {
  id: string;
  slug?: string;
  type: 'portfolio' | 'resume';
  title: string;
  className?: string;
  variant?: 'default' | 'icon' | 'text';
}

export function ShareButton({
  id,
  slug,
  type,
  title,
  className = '',
  variant = 'default'
}: ShareButtonProps) {
  const { showToast } = useToast();
  const [copied, setCopied] = useState(false);
  const [showMenu, setShowMenu] = useState(false);

  // Générer l'URL publique
  const generatePublicUrl = () => {
    const baseUrl = window.location.origin;

    if (type === 'portfolio') {
      return slug
        ? `${baseUrl}/?portfolio=${slug}`
        : `${baseUrl}/?p=${id}`;
    } else {
      return `${baseUrl}/?resume=${id}`;
    }
  };

  const publicUrl = generatePublicUrl();

  // Copier le lien dans le presse-papiers
  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(publicUrl);
      setCopied(true);
      showToast('Lien copié dans le presse-papiers', 'success');

      setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch (err) {
      showToast('Erreur lors de la copie du lien', 'error');
    }
  };

  // Partager via l'API Web Share
  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: title,
          text: `Découvrez ${type === 'portfolio' ? 'mon portfolio' : 'mon CV'} : ${title}`,
          url: publicUrl
        });
        showToast('Partagé avec succès', 'success');
      } catch (err) {
        if ((err as Error).name !== 'AbortError') {
          // Si l'API Web Share échoue, copier le lien
          handleCopy();
        }
      }
    } else {
      // Navigateur ne supporte pas Web Share, copier le lien
      handleCopy();
    }
  };

  // Ouvrir dans un nouvel onglet
  const handleOpenInNewTab = () => {
    window.open(publicUrl, '_blank', 'noopener,noreferrer');
    showToast('Ouvert dans un nouvel onglet', 'success');
  };

  // Variant icon (icône seule)
  if (variant === 'icon') {
    return (
      <div className="relative">
        <button
          type="button"
          onClick={() => setShowMenu(!showMenu)}
          className={`p-2 rounded-lg hover:bg-neutral-100 dark:hover:bg-neutral-800 text-neutral-600 dark:text-neutral-400 transition-colors ${className}`}
          title="Partager"
        >
          <Share2 className="w-5 h-5" />
        </button>

        {showMenu && (
          <>
            <div
              className="fixed inset-0 z-40"
              onClick={() => setShowMenu(false)}
            />
            <div className="absolute right-0 mt-2 w-56 bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 rounded-lg shadow-lg z-50 overflow-hidden">
              <button
                type="button"
                onClick={() => {
                  handleCopy();
                  setShowMenu(false);
                }}
                className="w-full flex items-center gap-3 px-4 py-3 hover:bg-neutral-50 dark:hover:bg-neutral-700 text-left text-sm transition-colors"
              >
                <Link2 className="w-4 h-4 text-neutral-600 dark:text-neutral-400" />
                <span className="text-neutral-900 dark:text-white">Copier le lien</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  handleOpenInNewTab();
                  setShowMenu(false);
                }}
                className="w-full flex items-center gap-3 px-4 py-3 hover:bg-neutral-50 dark:hover:bg-neutral-700 text-left text-sm transition-colors"
              >
                <ExternalLink className="w-4 h-4 text-neutral-600 dark:text-neutral-400" />
                <span className="text-neutral-900 dark:text-white">Ouvrir</span>
              </button>
            </div>
          </>
        )}
      </div>
    );
  }

  // Variant text (lien texte)
  if (variant === 'text') {
    return (
      <button
        type="button"
        onClick={handleShare}
        className={`text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 text-sm font-medium transition-colors ${className}`}
      >
        Partager
      </button>
    );
  }

  // Variant default (bouton complet)
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <button
        type="button"
        onClick={handleShare}
        className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors"
      >
        <Share2 className="w-4 h-4" />
        <span>Partager</span>
      </button>

      <button
        type="button"
        onClick={handleCopy}
        className={`px-4 py-2 border ${
          copied
            ? 'border-green-500 bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-300'
            : 'border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300'
        } font-medium rounded-lg transition-all`}
        title="Copier le lien"
      >
        {copied ? (
          <Check className="w-4 h-4" />
        ) : (
          <Link2 className="w-4 h-4" />
        )}
      </button>
    </div>
  );
}

/**
 * ============================================================================
 * COMPOSANT AFFICHAGE LIEN PUBLIC
 * ============================================================================
 */

interface PublicLinkDisplayProps {
  url: string;
  className?: string;
}

export function PublicLinkDisplay({ url, className = '' }: PublicLinkDisplayProps) {
  const { showToast } = useToast();
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      showToast('Lien copié', 'success');

      setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch (err) {
      showToast('Erreur lors de la copie', 'error');
    }
  };

  return (
    <div className={`flex items-center gap-2 bg-neutral-100 dark:bg-neutral-800 rounded-lg p-3 ${className}`}>
      <div className="flex-1 overflow-hidden">
        <p className="text-xs text-neutral-500 dark:text-neutral-400 mb-1">
          Lien public
        </p>
        <p className="text-sm text-neutral-900 dark:text-white font-mono truncate">
          {url}
        </p>
      </div>

      <button
        type="button"
        onClick={handleCopy}
        className={`flex items-center gap-2 px-3 py-2 ${
          copied
            ? 'bg-green-500 text-white'
            : 'bg-white dark:bg-neutral-700 text-neutral-700 dark:text-neutral-300 hover:bg-neutral-50 dark:hover:bg-neutral-600'
        } rounded-lg transition-all font-medium text-sm`}
      >
        {copied ? (
          <>
            <Check className="w-4 h-4" />
            <span className="hidden sm:inline">Copié</span>
          </>
        ) : (
          <>
            <Link2 className="w-4 h-4" />
            <span className="hidden sm:inline">Copier</span>
          </>
        )}
      </button>
    </div>
  );
}
