import { supabase } from '../lib/supabase';

/**
 * Script utilitaire pour vérifier les utilisateurs authentifiés
 * Peut être appelé depuis la console du navigateur
 */
export async function checkAuthUsers() {
  console.log('🔍 Vérification des utilisateurs...\n');

  try {
    // 1. Vérifier la session actuelle
    const { data: sessionData, error: sessionError } = await supabase.auth.getSession();

    if (sessionError) {
      console.error('❌ Erreur session:', sessionError.message);
    } else {
      console.log('📊 Session actuelle:', {
        connecté: !!sessionData.session,
        email: sessionData.session?.user?.email || 'N/A',
        provider: sessionData.session?.user?.app_metadata?.provider || 'N/A',
        créé_le: sessionData.session?.user?.created_at || 'N/A',
      });
    }

    // 2. Vérifier l'utilisateur actuel
    const { data: userData, error: userError } = await supabase.auth.getUser();

    if (userError) {
      console.error('❌ Erreur utilisateur:', userError.message);
    } else {
      console.log('\n👤 Utilisateur actuel:', {
        id: userData.user?.id || 'N/A',
        email: userData.user?.email || 'N/A',
        confirmé: userData.user?.email_confirmed_at ? '✅ Oui' : '❌ Non',
        dernière_connexion: userData.user?.last_sign_in_at || 'N/A',
        provider: userData.user?.app_metadata?.provider || 'email',
      });
    }

    // 3. Compter les portfolios de l'utilisateur
    if (userData.user) {
      const { count, error: countError } = await supabase
        .from('portfolios')
        .select('*', { count: 'exact', head: true })
        .eq('user_id', userData.user.id);

      if (countError) {
        console.error('❌ Erreur comptage portfolios:', countError.message);
      } else {
        console.log('\n📁 Portfolios:', count || 0);
      }
    }

    console.log('\n✅ Vérification terminée!');

    return {
      session: sessionData.session,
      user: userData.user,
    };
  } catch (error: unknown) {
    const errorMessage = error instanceof Error ? error.message : 'Erreur inconnue';
    console.error('❌ Erreur lors de la vérification:', errorMessage);
    throw error;
  }
}

/**
 * Tester la connexion email/mot de passe
 */
export async function testEmailAuth(email: string, password: string) {
  console.log('🧪 Test de connexion email/mot de passe...\n');

  try {
    // Tentative de connexion
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      console.error('❌ Échec de la connexion:', error.message);
      return { success: false, error: error.message };
    }

    console.log('✅ Connexion réussie!', {
      email: data.user?.email,
      provider: data.user?.app_metadata?.provider || 'email',
      session_valide: !!data.session,
    });

    return { success: true, user: data.user, session: data.session };
  } catch (error: unknown) {
    const errorMessage = error instanceof Error ? error.message : 'Erreur inconnue';
    console.error('❌ Erreur inattendue:', errorMessage);
    return { success: false, error: errorMessage };
  }
}

/**
 * Créer un utilisateur de test
 */
export async function createTestUser(email: string, password: string) {
  console.log('🧪 Création d\'un utilisateur de test...\n');

  try {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        emailRedirectTo: window.location.origin,
      },
    });

    if (error) {
      console.error('❌ Échec de la création:', error.message);
      return { success: false, error: error.message };
    }

    const needsConfirmation = !data.session && !!data.user;

    console.log('✅ Utilisateur créé!', {
      email: data.user?.email,
      confirmation_requise: needsConfirmation ? '⚠️ Oui' : '✅ Non',
      session_créée: !!data.session,
    });

    if (needsConfirmation) {
      console.log('\n📧 Vérifiez votre boîte email pour confirmer le compte');
    }

    return { success: true, user: data.user, needsConfirmation };
  } catch (error: unknown) {
    const errorMessage = error instanceof Error ? error.message : 'Erreur inconnue';
    console.error('❌ Erreur inattendue:', errorMessage);
    return { success: false, error: errorMessage };
  }
}

// Interface pour étendre Window avec nos fonctions de debug
interface WindowWithDebug extends Window {
  checkAuthUsers?: typeof checkAuthUsers;
  testEmailAuth?: typeof testEmailAuth;
  createTestUser?: typeof createTestUser;
}

// Exporter les fonctions pour utilisation dans la console
if (typeof window !== 'undefined') {
  const win = window as WindowWithDebug;
  win.checkAuthUsers = checkAuthUsers;
  win.testEmailAuth = testEmailAuth;
  win.createTestUser = createTestUser;

  console.log(`
🔧 Fonctions de debug disponibles dans la console:

- checkAuthUsers()
  Vérifie l'utilisateur actuellement connecté

- testEmailAuth('email@example.com', 'password')
  Teste la connexion avec email/mot de passe

- createTestUser('email@example.com', 'password')
  Crée un utilisateur de test

Exemple:
  await checkAuthUsers()
  `);
}
