/**
 * Script de vérification de sécurité pré-déploiement
 * Vérifie que toutes les variables d'environnement sont correctement configurées
 */

interface SecurityCheckResult {
  passed: boolean;
  errors: string[];
  warnings: string[];
  info: string[];
}

/**
 * Vérifie la configuration de sécurité de l'application
 */
export function checkSecurityConfig(): SecurityCheckResult {
  const errors: string[] = [];
  const warnings: string[] = [];
  const info: string[] = [];

  // 1. Vérifier les variables d'environnement Supabase
  const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
  const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

  if (!supabaseUrl) {
    errors.push('VITE_SUPABASE_URL est manquante');
  } else {
    if (!supabaseUrl.startsWith('https://')) {
      errors.push('VITE_SUPABASE_URL doit utiliser HTTPS en production');
    }
    if (supabaseUrl.includes('localhost') || supabaseUrl.includes('127.0.0.1')) {
      warnings.push('VITE_SUPABASE_URL pointe vers localhost (OK pour développement)');
    }
    info.push(`Supabase URL: ${supabaseUrl.substring(0, 30)}...`);
  }

  if (!supabaseAnonKey) {
    errors.push('VITE_SUPABASE_ANON_KEY est manquante');
  } else {
    if (supabaseAnonKey.length < 20) {
      errors.push('VITE_SUPABASE_ANON_KEY semble invalide (trop courte)');
    }
    // Vérifier que ce n'est pas la clé par défaut ou un placeholder
    if (supabaseAnonKey.includes('placeholder') || supabaseAnonKey.includes('example')) {
      errors.push('VITE_SUPABASE_ANON_KEY semble être un placeholder');
    }
    info.push('Supabase Anon Key: Configurée');
  }

  // 2. Vérifier l'environnement
  const isProduction = import.meta.env.PROD;
  const isDevelopment = import.meta.env.DEV;

  if (isProduction) {
    info.push('Mode: Production');
    
    // En production, vérifier que les variables sont bien définies
    if (!supabaseUrl || !supabaseAnonKey) {
      errors.push('Variables d\'environnement manquantes en production');
    }
  } else if (isDevelopment) {
    info.push('Mode: Développement');
    warnings.push('Assurez-vous que les variables d\'environnement sont correctes pour la production');
  }

  // 3. Vérifier la présence de secrets dans le code
  const codeContent = document.documentElement.outerHTML;
  const dangerousPatterns = [
    /GOCSPX-[a-zA-Z0-9_-]+/g, // Google OAuth Secret
    /sk_live_[a-zA-Z0-9]+/g, // Stripe Live Key
    /AIza[a-zA-Z0-9_-]{35}/g, // Google API Key
  ];

  dangerousPatterns.forEach((pattern, index) => {
    if (pattern.test(codeContent)) {
      warnings.push(`Possible secret détecté dans le code (pattern ${index + 1})`);
    }
  });

  // 4. Vérifier HTTPS
  if (typeof window !== 'undefined') {
    if (window.location.protocol !== 'https:' && isProduction) {
      errors.push('L\'application doit utiliser HTTPS en production');
    } else if (window.location.protocol === 'https:') {
      info.push('HTTPS: Activé');
    }
  }

  // 5. Vérifier les headers de sécurité (si disponibles)
  // Note: Les headers sont généralement configurés au niveau du serveur
  info.push('Headers de sécurité: Vérifiez la configuration du serveur (CSP, HSTS, etc.)');

  return {
    passed: errors.length === 0,
    errors,
    warnings,
    info,
  };
}

/**
 * Affiche le rapport de sécurité dans la console
 */
export function printSecurityReport(): void {
  const result = checkSecurityConfig();

  console.group('🔒 Rapport de Sécurité');
  
  if (result.passed) {
    console.log('%c✅ Configuration de sécurité: OK', 'color: green; font-weight: bold');
  } else {
    console.error('%c❌ Configuration de sécurité: ERREURS DÉTECTÉES', 'color: red; font-weight: bold');
  }

  if (result.errors.length > 0) {
    console.group('%c🚨 Erreurs', 'color: red; font-weight: bold');
    result.errors.forEach((error) => console.error(`  ❌ ${error}`));
    console.groupEnd();
  }

  if (result.warnings.length > 0) {
    console.group('%c⚠️ Avertissements', 'color: orange; font-weight: bold');
    result.warnings.forEach((warning) => console.warn(`  ⚠️ ${warning}`));
    console.groupEnd();
  }

  if (result.info.length > 0) {
    console.group('%cℹ️ Informations', 'color: blue; font-weight: bold');
    result.info.forEach((info) => console.log(`  ℹ️ ${info}`));
    console.groupEnd();
  }

  console.groupEnd();

  // Afficher les recommandations
  if (!result.passed) {
    console.group('%c📋 Actions Requises', 'color: red; font-weight: bold');
    console.log('1. Corrigez toutes les erreurs ci-dessus');
    console.log('2. Vérifiez que les variables d\'environnement sont correctes');
    console.log('3. Consultez SECURITY_AUDIT.md pour plus de détails');
    console.log('4. Ne déployez PAS en production tant que toutes les erreurs ne sont pas corrigées');
    console.groupEnd();
  }
}

/**
 * Vérifie si l'application est prête pour le déploiement
 */
export function isReadyForDeployment(): boolean {
  const result = checkSecurityConfig();
  return result.passed;
}

// Exporter pour utilisation dans les tests
if (import.meta.env.DEV) {
  // En développement, afficher automatiquement le rapport
  if (typeof window !== 'undefined') {
    window.addEventListener('load', () => {
      setTimeout(() => {
        printSecurityReport();
      }, 1000);
    });
  }
}

