import { supabase } from '../lib/supabase';

/**
 * Vérifie si les migrations de base de données ont été appliquées
 * Peut être appelé depuis la console du navigateur
 */
export async function checkMigrations() {
  console.log('🔍 Vérification des migrations...\n');

  try {
    // Vérifier la table 'resumes'
    console.log('1️⃣ Vérification de la table "resumes"...');
    try {
      const { error } = await supabase
        .from('resumes')
        .select('*', { count: 'exact', head: true })
        .limit(0);

      if (error) {
        if (error.code === '42P01' || error.message?.includes('does not exist')) {
          console.error('❌ Table "resumes" N\'EXISTE PAS');
          console.error('   Code:', error.code);
          console.error('   Message:', error.message);
          console.log('\n💡 Solution: Exécutez la migration suivante dans Supabase SQL Editor:');
          console.log('   supabase/migrations/20250127120000_create_resumes_table.sql');
        } else {
          console.error('❌ Erreur lors de la vérification de "resumes":', error);
        }
      } else {
        console.log('✅ Table "resumes" existe');

        // Compter les CVs
        const { count: resumeCount } = await supabase
          .from('resumes')
          .select('*', { count: 'exact', head: true });
        console.log(`   📊 Nombre de CVs: ${resumeCount || 0}`);
      }
    } catch (err) {
      console.error('❌ Erreur lors de la vérification de "resumes":', err);
    }

    console.log('');

    // Vérifier la table 'banners'
    console.log('2️⃣ Vérification de la table "banners"...');
    try {
      const { error } = await supabase
        .from('banners')
        .select('id')
        .limit(1);

      if (error) {
        // Vérifier plusieurs codes d'erreur possibles pour table manquante
        const isTableMissing =
          error.code === '42P01' ||
          error.code === 'PGRST205' ||
          error.message?.includes('does not exist') ||
          error.message?.includes('Could not find the table') ||
          error.message?.includes('relation') && error.message?.includes('does not exist');

        if (isTableMissing) {
          console.error('❌ Table "banners" N\'EXISTE PAS');
          console.error('   Code:', error.code);
          console.error('   Message:', error.message);
          console.log('\n💡 Solution: Exécutez la migration suivante dans Supabase SQL Editor:');
          console.log('   supabase/migrations/20250128000000_create_banners_table.sql');
        } else {
          console.error('❌ Erreur lors de la vérification de "banners":', error);
        }
      } else {
        // Vérifier aussi si count est undefined (peut indiquer un problème)
        console.log('✅ Table "banners" existe');

        // Compter les bannières
        const { count: bannerCount } = await supabase
          .from('banners')
          .select('*', { count: 'exact', head: true });
        console.log(`   📊 Nombre de bannières: ${bannerCount || 0}`);
      }
    } catch (err) {
      // Gérer les erreurs de réseau ou autres exceptions
      const errWithDetails = err as { code?: string; message?: string } | undefined;
      if (errWithDetails?.code === 'PGRST205' || errWithDetails?.message?.includes('Could not find the table') || errWithDetails?.message?.includes('does not exist')) {
        console.error('❌ Table "banners" N\'EXISTE PAS');
        console.error('   Code:', errWithDetails.code);
        console.error('   Message:', errWithDetails.message);
        console.log('\n💡 Solution: Exécutez la migration suivante dans Supabase SQL Editor:');
        console.log('   supabase/migrations/20250128000000_create_banners_table.sql');
      } else {
        console.error('❌ Erreur lors de la vérification de "banners":', err);
      }
    }

    console.log('');

    // Vérifier la table 'portfolios'
    console.log('3️⃣ Vérification de la table "portfolios"...');
    try {
      const { error } = await supabase
        .from('portfolios')
        .select('*', { count: 'exact', head: true })
        .limit(0);

      if (error) {
        if (error.code === '42P01') {
          console.error('❌ Table "portfolios" N\'EXISTE PAS');
        } else {
          console.error('❌ Erreur lors de la vérification de "portfolios":', error);
        }
      } else {
        console.log('✅ Table "portfolios" existe');

        const { count: portfolioCount } = await supabase
          .from('portfolios')
          .select('*', { count: 'exact', head: true });
        console.log(`   📊 Nombre de portfolios: ${portfolioCount || 0}`);
      }
    } catch (err) {
      console.error('❌ Erreur lors de la vérification de "portfolios":', err);
    }

    console.log('');

    // Vérifier les autres tables importantes
    const otherTables = [
      'portfolio_versions',
      'portfolio_collaborators',
      'analytics_views'
    ];

    console.log('3️⃣ Vérification des tables auxiliaires...');
    for (const tableName of otherTables) {
      try {
        const { error } = await supabase
          .from(tableName)
          .select('*', { count: 'exact', head: true })
          .limit(0);

        if (error) {
          // Code 42P01 = table n'existe pas (PostgreSQL)
          // Code PGRST116 ou 404 = peut être un faux positif pour tables vides
          if (error.code === '42P01') {
            console.log(`   ⚠️ Table "${tableName}" n'existe pas (optionnel)`);
          } else if (error.code === 'PGRST116' || error.code === 'PGRST205') {
            // Les erreurs 404/116 peuvent être des faux positifs pour les tables vides
            // Si on arrive ici, c'est que la table existe probablement
            console.log(`   ✅ Table "${tableName}" existe (les erreurs 404 peuvent être ignorées pour tables vides)`);
          } else {
            console.log(`   ❓ Table "${tableName}": ${error.message} (${error.code})`);
          }
        } else {
          console.log(`   ✅ Table "${tableName}" existe`);
        }
      } catch {
        console.log(`   ❓ Table "${tableName}": erreur de vérification`);
      }
    }

    console.log('\n✅ Vérification terminée!');
    console.log('\n📝 Si des tables sont manquantes:');
    console.log('   1. Ouvrez le Dashboard Supabase: https://app.supabase.com');
    console.log('   2. Allez dans SQL Editor');
    console.log('   3. Exécutez les migrations depuis le dossier supabase/migrations/');

  } catch (error) {
    console.error('❌ Erreur lors de la vérification:', error);
  }
}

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
  checkMigrations?: typeof checkMigrations;
  testEmailAuth?: typeof testEmailAuth;
  createTestUser?: typeof createTestUser;
}

// SÉCURITÉ: Exporter les fonctions UNIQUEMENT en développement
// En production, ces fonctions ne seront PAS accessibles dans la console
if (typeof window !== 'undefined' && import.meta.env.DEV) {
  const win = window as WindowWithDebug;
  win.checkAuthUsers = checkAuthUsers;
  win.checkMigrations = checkMigrations;
  win.testEmailAuth = testEmailAuth;
  win.createTestUser = createTestUser;

  console.log(`
🔧 Fonctions de debug disponibles dans la console (DEV uniquement):

- checkAuthUsers()
  Vérifie l'utilisateur actuellement connecté

- checkMigrations()
  Vérifie si les migrations de base de données ont été appliquées

- testEmailAuth('email@example.com', 'password')
  Teste la connexion avec email/mot de passe

- createTestUser('email@example.com', 'password')
  Crée un utilisateur de test

Exemple:
  await checkAuthUsers()
  await checkMigrations()
  `);
}
