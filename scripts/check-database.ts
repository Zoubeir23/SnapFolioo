/**
 * Script de vérification de l'état de la base de données
 *
 * Vérifie quelles tables existent et sont accessibles
 *
 * Usage: npx tsx scripts/check-database.ts
 */

import { createClient } from '@supabase/supabase-js';

// Charger les variables d'environnement depuis .env si présent
const supabaseUrl = process.env.VITE_SUPABASE_URL || 'https://vifwjazwfiysucvuffri.supabase.co';
const supabaseKey = process.env.VITE_SUPABASE_ANON_KEY || '';

if (!supabaseKey) {
  console.error('❌ Variable d\'environnement VITE_SUPABASE_ANON_KEY manquante');
  console.error('   Créez un fichier .env.local avec vos clés Supabase');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

interface TableCheck {
  name: string;
  exists: boolean;
  error?: string;
  rowCount?: number;
}

async function checkTable(tableName: string): Promise<TableCheck> {
  try {
    const { data, error, count } = await supabase
      .from(tableName)
      .select('*', { count: 'exact', head: true });

    if (error) {
      if (error.code === 'PGRST116' || error.message.includes('does not exist')) {
        return {
          name: tableName,
          exists: false,
          error: 'Table n\'existe pas'
        };
      }
      return {
        name: tableName,
        exists: false,
        error: error.message
      };
    }

    return {
      name: tableName,
      exists: true,
      rowCount: count || 0
    };
  } catch (err) {
    return {
      name: tableName,
      exists: false,
      error: err instanceof Error ? err.message : 'Erreur inconnue'
    };
  }
}

async function checkAllTables() {
  console.log('🔍 Vérification de l\'état de la base de données Supabase\n');
  console.log('📡 URL:', supabaseUrl);
  console.log('🔑 Anon Key:', supabaseKey.substring(0, 20) + '...\n');

  const tables = [
    'portfolios',
    'resumes',
    'banners',
    'analytics',
    'versions',
    'collaborators'
  ];

  const results: TableCheck[] = [];

  console.log('🔎 Vérification des tables...\n');

  for (const table of tables) {
    const result = await checkTable(table);
    results.push(result);
  }

  // Afficher les résultats
  console.log('📊 Résultats:\n');
  console.log('┌────────────────────┬────────────┬────────────┬──────────────────────────┐');
  console.log('│ Table              │ Existe     │ Lignes     │ Statut                   │');
  console.log('├────────────────────┼────────────┼────────────┼──────────────────────────┤');

  results.forEach(result => {
    const name = result.name.padEnd(18);
    const exists = result.exists ? '✅ Oui'.padEnd(10) : '❌ Non'.padEnd(10);
    const rows = result.rowCount !== undefined ? result.rowCount.toString().padEnd(10) : '-'.padEnd(10);
    const status = result.error ? result.error.substring(0, 24) : 'OK';
    console.log(`│ ${name} │ ${exists} │ ${rows} │ ${status.padEnd(24)} │`);
  });

  console.log('└────────────────────┴────────────┴────────────┴──────────────────────────┘\n');

  // Résumé
  const existingTables = results.filter(r => r.exists);
  const missingTables = results.filter(r => !r.exists);

  console.log('📈 Résumé:');
  console.log(`   ✅ ${existingTables.length}/${tables.length} tables existent`);
  console.log(`   ❌ ${missingTables.length}/${tables.length} tables manquantes\n`);

  if (missingTables.length > 0) {
    console.log('⚠️  Tables manquantes:');
    missingTables.forEach(table => {
      console.log(`   • ${table.name}`);
    });
    console.log('\n💡 Pour créer les tables manquantes, consultez MIGRATIONS_SETUP.md\n');
  }

  // Vérifier l'authentification
  console.log('🔐 Vérification de l\'authentification...');
  const { data: { session } } = await supabase.auth.getSession();
  if (session) {
    console.log(`   ✅ Utilisateur connecté: ${session.user.email}`);
  } else {
    console.log('   ℹ️  Aucun utilisateur connecté (normal pour ce script)');
  }

  console.log('\n✨ Vérification terminée!\n');
}

checkAllTables().catch(err => {
  console.error('❌ Erreur lors de la vérification:', err);
  process.exit(1);
});
