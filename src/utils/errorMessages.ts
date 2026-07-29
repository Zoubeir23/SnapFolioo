/**
 * Système de messages d'erreur empathiques et actionnables
 * Transforme les erreurs techniques en messages compréhensibles par l'utilisateur
 */

export interface ErrorMessage {
  icon: string;
  title: string;
  message: string;
  action?: string;
  helpLink?: string;
}

export const errorMessages: Record<string, ErrorMessage> = {
  // Erreurs d'authentification
  'auth/user-not-found': {
    icon: '🔐',
    title: 'Compte introuvable',
    message: 'Aucun compte ne correspond à cet email. Créez un compte d\'abord.',
    action: 'Créer un compte'
  },

  'auth/wrong-password': {
    icon: '🔑',
    title: 'Mot de passe incorrect',
    message: 'Le mot de passe ne correspond pas. Réessayez ou réinitialisez votre mot de passe.',
    action: 'Mot de passe oublié ?'
  },

  'auth/email-already-in-use': {
    icon: '📧',
    title: 'Email déjà utilisé',
    message: 'Ce compte existe déjà. Connectez-vous ou utilisez un autre email.',
    action: 'Se connecter'
  },

  'auth/invalid-email': {
    icon: '✉️',
    title: 'Email invalide',
    message: 'L\'adresse email semble incorrecte. Vérifiez l\'orthographe et réessayez.',
    action: 'Corriger l\'email'
  },

  'auth/popup-closed-by-user': {
    icon: '❌',
    title: 'Connexion annulée',
    message: 'Vous avez fermé la fenêtre de connexion. Voulez-vous réessayer ?',
    action: 'Réessayer'
  },

  'auth/network-request-failed': {
    icon: '📡',
    title: 'Problème de connexion',
    message: 'Impossible de se connecter au serveur. Vérifiez votre connexion Internet.',
    action: 'Réessayer'
  },

  // Erreurs de stockage (images)
  'storage/unauthorized': {
    icon: '🚫',
    title: 'Téléversement impossible',
    message: 'Vous n\'avez pas l\'autorisation d\'uploader ce fichier. Reconnectez-vous.',
    action: 'Se reconnecter'
  },

  'storage/object-not-found': {
    icon: '📁',
    title: 'Fichier introuvable',
    message: 'L\'image que vous cherchez n\'existe plus. Elle a peut-être été supprimée.',
    action: 'Choisir une autre image'
  },

  'storage/quota-exceeded': {
    icon: '💾',
    title: 'Espace de stockage plein',
    message: 'Vous avez atteint la limite de stockage. Supprimez des images ou passez à un plan supérieur.',
    action: 'Gérer le stockage'
  },

  'storage/unauthenticated': {
    icon: '🔓',
    title: 'Session expirée',
    message: 'Votre session a expiré. Reconnectez-vous pour continuer.',
    action: 'Se reconnecter'
  },

  // Erreurs réseau générales
  'network-error': {
    icon: '🌐',
    title: 'Connexion perdue',
    message: 'Votre connexion Internet semble instable. Vérifiez votre Wi-Fi ou données mobiles.',
    action: 'Réessayer'
  },

  'timeout': {
    icon: '⏱️',
    title: 'Délai dépassé',
    message: 'L\'opération prend trop de temps. Le serveur est peut-être surchargé.',
    action: 'Réessayer'
  },

  // Erreurs de validation
  'validation/title-required': {
    icon: '📝',
    title: 'Titre manquant',
    message: 'Donnez un titre à votre portfolio pour le sauvegarder.',
    action: 'Ajouter un titre'
  },

  'validation/name-required': {
    icon: '👤',
    title: 'Nom manquant',
    message: 'Renseignez votre nom dans la section Profil pour publier.',
    action: 'Ajouter votre nom'
  },

  'validation/slug-exists': {
    icon: '🔗',
    title: 'URL déjà utilisée',
    message: 'Cette URL de portfolio existe déjà. Choisissez un nom unique.',
    action: 'Modifier l\'URL'
  },

  // Erreurs de fichier
  'file/too-large': {
    icon: '📦',
    title: 'Fichier trop volumineux',
    message: 'Votre image dépasse 5 MB. Compressez-la avant de l\'uploader.',
    action: 'Compresser l\'image',
    helpLink: 'https://tinypng.com'
  },

  'file/invalid-type': {
    icon: '🖼️',
    title: 'Format non supporté',
    message: 'Seuls les formats JPG, PNG et WebP sont acceptés.',
    action: 'Choisir une autre image'
  },

  // Erreurs de sauvegarde
  'save-failed': {
    icon: '💾',
    title: 'Sauvegarde échouée',
    message: 'Impossible de sauvegarder vos modifications. Vérifiez votre connexion.',
    action: 'Réessayer'
  },

  'delete-failed': {
    icon: '🗑️',
    title: 'Suppression impossible',
    message: 'Le portfolio n\'a pas pu être supprimé. Réessayez ou contactez le support.',
    action: 'Réessayer'
  },

  // Erreurs de publication
  'publish/incomplete-profile': {
    icon: '✏️',
    title: 'Profil incomplet',
    message: 'Remplissez au minimum : Nom, Titre professionnel et Photo de profil.',
    action: 'Compléter le profil'
  },

  'publish/no-projects': {
    icon: '💼',
    title: 'Aucun projet',
    message: 'Ajoutez au moins un projet avant de publier votre portfolio.',
    action: 'Ajouter un projet'
  },

  // Erreur générique
  'generic-error': {
    icon: '⚠️',
    title: 'Une erreur est survenue',
    message: 'Quelque chose s\'est mal passé. Réessayez dans quelques instants.',
    action: 'Réessayer'
  }
};

/**
 * Obtient un message d'erreur utilisateur-friendly
 * @param errorCode Code d'erreur technique
 * @param fallbackMessage Message par défaut si le code n'est pas trouvé
 * @returns Message d'erreur formaté
 */
export function getErrorMessage(errorCode: string, fallbackMessage?: string): ErrorMessage {
  // Vérifier si un message personnalisé existe
  if (errorMessages[errorCode]) {
    return errorMessages[errorCode];
  }

  // Vérifier les erreurs Firebase/Supabase communes
  const firebaseMatch = errorCode.match(/auth\/(.*)/);
  if (firebaseMatch && errorMessages[errorCode]) {
    return errorMessages[errorCode];
  }

  // Vérifier les erreurs de fichier (taille)
  if (errorCode.includes('too large') || errorCode.includes('file-size')) {
    return errorMessages['file/too-large'];
  }

  // Vérifier les erreurs réseau
  if (errorCode.includes('network') || errorCode.includes('Network')) {
    return errorMessages['network-error'];
  }

  // Vérifier les erreurs de timeout
  if (errorCode.includes('timeout') || errorCode.includes('Timeout')) {
    return errorMessages['timeout'];
  }

  // Message générique en dernier recours
  return {
    icon: '⚠️',
    title: 'Erreur',
    message: fallbackMessage || 'Une erreur inattendue est survenue. Réessayez ou contactez le support.',
    action: 'Réessayer'
  };
}

/**
 * Formate un message d'erreur pour l'affichage
 * @param error Objet Error ou string
 * @returns Message formaté
 */
export function formatError(error: unknown): ErrorMessage {
  if (error instanceof Error) {
    return getErrorMessage(error.message, error.message);
  }

  if (typeof error === 'string') {
    return getErrorMessage(error);
  }

  if (error && typeof error === 'object' && 'code' in error) {
    const errorWithCode = error as { code: unknown; message?: unknown };
    const errorCode = String(errorWithCode.code);
    const errorDetail = typeof errorWithCode.message === 'string' ? errorWithCode.message : undefined;
    return getErrorMessage(errorCode, errorDetail);
  }

  return errorMessages['generic-error'];
}
