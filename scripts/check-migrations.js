/**
 * Script de Vérification des Migrations - Navigateur
 * Exécutez ce script dans la console du navigateur (F12)
 * pour vérifier si les tables Supabase existent
 */

// Vérifier que Supabase est disponible
if (typeof window === 'undefined' || !window.supabase) {
  console.error('❌ Supabase n\'est pas disponible dans le contexte actuel.');
  console.log('💡 Assurez-vous d\'exécuter ce script depuis la console du navigateur de votre application.');
} else {
  console.log('🔍 Début de la vérification des migrations...\n');
  
  async function checkMigrations() {
    try {
      // Import de supabase depuis l'application
      const { supabase } = await import('/src/lib/supabase.js');
      
      console.log('📋 Vérification des tables principales:\n');
      
      // 1. Vérifier la table 'resumes'
      console.log('1️⃣ Vérification de la table "resumes"...');
      try {
        const { data: resumesData, error: resumesError } = await supabase
          .from('resumes')
          .select('*', { count: 'exact', head: true })
          .limit(0);
        
        if (resumesError) {
          if (resumesError.code === '42P01' || resumesError.message?.includes('does not exist')) {
            console.error('❌ Table "resumes" N\'EXISTE PAS');
            console.error('   Code:', resumesError.code);
            console.error('   Message:', resumesError.message);
            console.log('\n💡 Solution: Exécutez la migration suivante:');
            console.log('   supabase/migrations/20250127120000_create_resumes_table.sql');
          } else {
            console.error('❌ Erreur lors de la vérification de "resumes":', resumesError);
          }
        } else {
          console.log('✅ Table "resumes" existe');
          
          // Compter les CVs
          const { count } = await supabase
            .from('resumes')
            .select('*', { count: 'exact', head: true });
          console.log(`   Nombre de CVs: ${count || 0}`);
        }
      } catch (err) {
        console.error('❌ Erreur lors de la vérification de "resumes":', err);
      }
      
      console.log('');
      
      // 2. Vérifier la table 'portfolios'
      console.log('2️⃣ Vérification de la table "portfolios"...');
      try {
        const { data: portfoliosData, error: portfoliosError } = await supabase
          .from('portfolios')
          .select('*', { count: 'exact', head: true })
          .limit(0);
        
        if (portfoliosError) {
          if (portfoliosError.code === '42P01' || portfoliosError.message?.includes('does not exist')) {
            console.error('❌ Table "portfolios" N\'EXISTE PAS');
          } else {
            console.error('❌ Erreur lors de la vérification de "portfolios":', portfoliosError);
          }
        } else {
          console.log('✅ Table "portfolios" existe');
          
          // Compter les portfolios
          const { count } = await supabase
            .from('portfolios')
            .select('*', { count: 'exact', head: true });
          console.log(`   Nombre de portfolios: ${count || 0}`);
        }
      } catch (err) {
        console.error('❌ Erreur lors de la vérification de "portfolios":', err);
      }
      
      console.log('');
      
      // 3. Vérifier les autres tables importantes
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
            if (error.code === '42P01') {
              console.log(`   ⚠️ Table "${tableName}" n'existe pas (optionnel)`);
            } else {
              console.log(`   ❓ Table "${tableName}": erreur inconnue`);
            }
          } else {
            console.log(`   ✅ Table "${tableName}" existe`);
          }
        } catch (err) {
          console.log(`   ❓ Table "${tableName}": erreur de vérification`);
        }
      }
      
      console.log('\n✅ Vérification terminée!');
      console.log('\n📝 Si des tables sont manquantes:');
      console.log('   1. Ouvrez le Dashboard Supabase');
      console.log('   2. Allez dans SQL Editor');
      console.log('   3. Exécutez les migrations depuis le dossier supabase/migrations/');
      
    } catch (error) {
      console.error('❌ Erreur lors de la vérification:', error);
    }
  }
  
  // Exécuter la vérification
  checkMigrations();
}

// Export pour utilisation dans la console
if (typeof window !== 'undefined') {
  window.checkMigrations = checkMigrations;
  console.log('💡 Pour exécuter la vérification, tapez: checkMigrations()');
}

