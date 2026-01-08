/**
 * Script pour appliquer les migrations Supabase
 *
 * Usage:
 * 1. Assurez-vous que vos variables d'environnement VITE_SUPABASE_URL et VITE_SUPABASE_ANON_KEY sont configurées
 * 2. Exécutez: npx tsx scripts/apply-migrations.ts
 *
 * Note: Ce script nécessite les droits d'admin pour créer des tables.
 * Si vous obtenez des erreurs de permissions, utilisez le Dashboard Supabase pour appliquer les migrations manuellement.
 */

import { createClient } from '@supabase/supabase-js';
import { readFileSync, readdirSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const supabaseUrl = process.env.VITE_SUPABASE_URL;
const supabaseKey = process.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseKey) {
  console.error('❌ Variables d\'environnement manquantes:');
  console.error('   VITE_SUPABASE_URL:', supabaseUrl ? '✓' : '✗');
  console.error('   VITE_SUPABASE_ANON_KEY:', supabaseKey ? '✓' : '✗');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

async function applyMigrations() {
  console.log('🚀 Application des migrations Supabase\n');

  const migrationsDir = join(__dirname, '..', 'supabase', 'migrations');
  const migrationFiles = readdirSync(migrationsDir)
    .filter(file => file.endsWith('.sql'))
    .sort();

  console.log(`📁 ${migrationFiles.length} migrations trouvées:\n`);

  for (const file of migrationFiles) {
    console.log(`📄 ${file}`);
    const filePath = join(migrationsDir, file);
    const sql = readFileSync(filePath, 'utf-8');

    console.log(`   Contenu SQL (${sql.split('\n').length} lignes):`);
    console.log('   ' + '-'.repeat(60));
    console.log(sql.split('\n').map(line => `   ${line}`).join('\n'));
    console.log('   ' + '-'.repeat(60));
    console.log();
  }

  console.log('\n⚠️  IMPORTANT:');
  console.log('   La clé ANON_KEY ne permet généralement pas de créer des tables.');
  console.log('   Vous devez appliquer ces migrations via le Dashboard Supabase:\n');
  console.log('   1. Allez sur https://supabase.com/dashboard');
  console.log('   2. Sélectionnez votre projet');
  console.log('   3. Allez dans "SQL Editor"');
  console.log('   4. Copiez et exécutez chaque migration ci-dessus\n');

  // Vérifier quelles tables existent déjà
  console.log('🔍 Vérification des tables existantes:\n');

  const tables = [
    'portfolios',
    'analytics',
    'versions',
    'collaborators',
    'resumes',
    'banners'
  ];

  for (const table of tables) {
    try {
      const { error } = await supabase
        .from(table)
        .select('id')
        .limit(1);

      if (error) {
        if (error.code === 'PGRST116' || error.message.includes('does not exist')) {
          console.log(`   ❌ ${table.padEnd(15)} - Table non trouvée`);
        } else {
          console.log(`   ⚠️  ${table.padEnd(15)} - Erreur: ${error.message}`);
        }
      } else {
        console.log(`   ✅ ${table.padEnd(15)} - Table existe`);
      }
    } catch (err) {
      console.log(`   ❌ ${table.padEnd(15)} - Erreur réseau`);
    }
  }

  console.log('\n✨ Pour appliquer automatiquement les migrations, vous devez:');
  console.log('   1. Installer Supabase CLI: npm install -g supabase');
  console.log('   2. Se connecter: npx supabase login');
  console.log('   3. Lier le projet: npx supabase link --project-ref [votre-ref]');
  console.log('   4. Appliquer: npx supabase db push\n');
}

applyMigrations().catch(console.error);
