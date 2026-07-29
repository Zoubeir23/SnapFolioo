/**
 * Détecte si l'application est ouverte dans une webview (navigateur intégré)
 * Les webviews sont utilisées par LinkedIn, Snapchat, Facebook, Instagram, etc.
 * Google OAuth bloque ces navigateurs pour des raisons de sécurité
 */
export function isWebView(): boolean {
  if (typeof window === 'undefined') {
    return false;
  }

  const userAgent = navigator.userAgent.toLowerCase();
  
  // Détecter les applications avec webviews connues
  const webviewPatterns = [
    // LinkedIn
    /linkedinapp/i,
    // Facebook
    /fban/i,
    /fbav/i,
    /fbios/i,
    // Instagram
    /instagram/i,
    // Snapchat
    /snapchat/i,
    // Twitter
    /twitter/i,
    // TikTok
    /tiktok/i,
    // WhatsApp
    /whatsapp/i,
    // Messenger
    /messenger/i,
    // WeChat
    /wechat/i,
    // Line
    /line/i,
    // Application génériques (webview)
    /wv/i, // Android WebView
    /webview/i,
    /; wv\)/i, // Pattern spécifique Android
  ];

  // Vérifier les patterns
  if (webviewPatterns.some(pattern => pattern.test(userAgent))) {
    return true;
  }

  // Détecter Android WebView (pattern plus spécifique)
  if (/android/i.test(userAgent) && /wv/i.test(userAgent)) {
    return true;
  }

  // Détecter iOS WebView (pas de Safari mais pas de Chrome/Firefox)
  if (/iphone|ipad|ipod/i.test(userAgent)) {
    const isSafari = /safari/i.test(userAgent) && !/crios|fxios/i.test(userAgent);
    const hasWebView = /(iphone|ipad|ipod).*applewebkit/i.test(userAgent) && !isSafari;
    if (hasWebView) {
      return true;
    }
  }

  return false;
}

/**
 * Génère un message d'erreur personnalisé pour les webviews
 */
export function getWebViewErrorMessage(): string {
  const userAgent = navigator.userAgent.toLowerCase();

  if (/linkedin/i.test(userAgent)) {
    return 'LinkedIn';
  } else if (/snapchat/i.test(userAgent)) {
    return 'Snapchat';
  } else if (/instagram/i.test(userAgent)) {
    return 'Instagram';
  } else if (/facebook|fb/i.test(userAgent)) {
    return 'Facebook';
  } else if (/twitter/i.test(userAgent)) {
    return 'Twitter';
  } else if (/tiktok/i.test(userAgent)) {
    return 'TikTok';
  }

  return 'cette application';
}

/**
 * Ouvre l'URL dans le navigateur externe par défaut
 * Utilise différentes méthodes selon la plateforme détectée
 */
export function openInExternalBrowser(url?: string): void {
  const targetUrl = url || window.location.href;

  // Créer un lien invisible pour forcer l'ouverture externe
  const link = document.createElement('a');
  link.href = targetUrl;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';

  // Ajouter au DOM temporairement
  document.body.appendChild(link);

  // Cliquer sur le lien
  link.click();

  // Nettoyer
  setTimeout(() => {
    document.body.removeChild(link);
  }, 100);

  // Afficher un message de fallback (construit via DOM APIs, jamais via innerHTML,
  // car targetUrl peut provenir de window.location.href et donc être contrôlé par l'attaquant)
  setTimeout(() => {
    renderExternalBrowserFallbackMessage(targetUrl);
  }, 500);
}

function renderExternalBrowserFallbackMessage(targetUrl: string): void {
  const message = document.createElement('div');
  message.style.cssText = `
    position: fixed;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    background: white;
    padding: 2rem;
    border-radius: 1rem;
    box-shadow: 0 20px 50px rgba(0,0,0,0.3);
    z-index: 10000;
    max-width: 90%;
    text-align: center;
    font-family: system-ui, -apple-system, sans-serif;
  `;

  const title = document.createElement('h2');
  title.style.cssText = 'margin: 0 0 1rem 0; font-size: 1.25rem; color: #1f2937;';
  title.textContent = 'Ouvrir dans le navigateur';

  const description = document.createElement('p');
  description.style.cssText = 'margin: 0 0 1rem 0; color: #6b7280;';
  description.textContent = "Si le navigateur ne s'ouvre pas automatiquement, copiez le lien ci-dessous :";

  const urlInput = document.createElement('input');
  urlInput.type = 'text';
  urlInput.value = targetUrl;
  urlInput.readOnly = true;
  urlInput.style.cssText = 'width: 100%; padding: 0.75rem; border: 1px solid #d1d5db; border-radius: 0.5rem; font-size: 0.875rem; margin-bottom: 1rem;';

  const buttonRow = document.createElement('div');
  buttonRow.style.cssText = 'display: flex; gap: 0.5rem;';

  const copyButton = document.createElement('button');
  copyButton.style.cssText = 'flex: 1; padding: 0.75rem; background: #2563eb; color: white; border: none; border-radius: 0.5rem; font-weight: 600; cursor: pointer;';
  copyButton.textContent = 'Copier le lien';
  copyButton.addEventListener('click', () => {
    navigator.clipboard.writeText(targetUrl).then(() => alert('Lien copié !'));
    message.remove();
  });

  const closeButton = document.createElement('button');
  closeButton.style.cssText = 'flex: 1; padding: 0.75rem; background: #f3f4f6; color: #1f2937; border: none; border-radius: 0.5rem; font-weight: 600; cursor: pointer;';
  closeButton.textContent = 'Fermer';
  closeButton.addEventListener('click', () => {
    message.remove();
  });

  buttonRow.appendChild(copyButton);
  buttonRow.appendChild(closeButton);
  message.appendChild(title);
  message.appendChild(description);
  message.appendChild(urlInput);
  message.appendChild(buttonRow);

  document.body.appendChild(message);
}

/**
 * Vérifie si on est dans une WebView et propose d'ouvrir dans le navigateur
 * Retourne true si on est dans une WebView, false sinon
 */
export function handleWebViewRedirect(): boolean {
  if (!isWebView()) {
    return false;
  }

  // On est dans une WebView
  console.warn('WebView détectée. Redirection vers le navigateur externe recommandée.');

  // Pour les URLs d'authentification spécifiquement, afficher un message clair
  if (window.location.pathname.includes('/auth') || window.location.pathname === '/') {
    // La page Auth affichera déjà un avertissement
    return true;
  }

  return true;
}

