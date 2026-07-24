-- ============================================================================
-- FIX URGENT: Correction de la récursion infinie dans les politiques RLS
-- ============================================================================
-- Erreur: "infinite recursion detected in policy for relation portfolios"
-- Cause: Politiques RLS en conflit ou fonction récursive
-- Solution: Supprimer toutes les politiques et les recréer proprement
-- ============================================================================

-- 1. Désactiver RLS temporairement (nécessite des droits admin)
-- ALTER TABLE portfolios DISABLE ROW LEVEL SECURITY;

-- 2. Supprimer TOUTES les politiques existantes sur portfolios
DROP POLICY IF EXISTS "Users can view own portfolios" ON portfolios;
DROP POLICY IF EXISTS "Users can create own portfolios" ON portfolios;
DROP POLICY IF EXISTS "Users can update own portfolios" ON portfolios;
DROP POLICY IF EXISTS "Users can delete own portfolios" ON portfolios;
DROP POLICY IF EXISTS "Anyone can view published portfolios" ON portfolios;
DROP POLICY IF EXISTS "Anyone can view published portfolios by slug" ON portfolios;
DROP POLICY IF EXISTS "Public portfolios are viewable by everyone" ON portfolios;
DROP POLICY IF EXISTS "enable_read_access_for_authenticated" ON portfolios;
DROP POLICY IF EXISTS "enable_insert_access_for_authenticated" ON portfolios;
DROP POLICY IF EXISTS "enable_update_access_for_authenticated" ON portfolios;
DROP POLICY IF EXISTS "enable_delete_access_for_authenticated" ON portfolios;

-- 3. Supprimer la fonction problématique qui cause la récursion
DROP FUNCTION IF EXISTS check_portfolio_permission(uuid);

-- 4. Réactiver RLS
ALTER TABLE portfolios ENABLE ROW LEVEL SECURITY;

-- 5. Recréer les politiques de manière SIMPLE et SANS RÉCURSION
-- ============================================================================

-- SELECT: Les utilisateurs peuvent voir leurs propres portfolios
CREATE POLICY "portfolios_select_own"
  ON portfolios FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

-- SELECT: Tout le monde peut voir les portfolios publiés
CREATE POLICY "portfolios_select_published"
  ON portfolios FOR SELECT
  TO anon, authenticated
  USING (is_published = true);

-- INSERT: Les utilisateurs peuvent créer leurs propres portfolios
CREATE POLICY "portfolios_insert_own"
  ON portfolios FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

-- UPDATE: Les utilisateurs peuvent modifier leurs propres portfolios
CREATE POLICY "portfolios_update_own"
  ON portfolios FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- DELETE: Les utilisateurs peuvent supprimer leurs propres portfolios
CREATE POLICY "portfolios_delete_own"
  ON portfolios FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- ============================================================================
-- 6. Vérifier que les index existent (pour de meilleures performances)
-- ============================================================================
CREATE INDEX IF NOT EXISTS idx_portfolios_user_id ON portfolios(user_id);
CREATE INDEX IF NOT EXISTS idx_portfolios_slug ON portfolios(slug);
CREATE INDEX IF NOT EXISTS idx_portfolios_published ON portfolios(is_published);
CREATE INDEX IF NOT EXISTS idx_portfolios_user_published ON portfolios(user_id, is_published)
  WHERE is_published = true;

-- ============================================================================
-- 7. Garder le trigger de protection du user_id (il est sûr)
-- ============================================================================
-- Le trigger prevent_user_id_change_trigger créé dans 007_improve_rls_policies.sql
-- est toujours valide et ne cause pas de récursion

-- ============================================================================
-- Notes importantes:
-- ============================================================================
-- - Les politiques RLS sont évaluées avec OR entre elles
-- - Pour SELECT: (user_id = auth.uid()) OR (is_published = true)
-- - Les autres opérations (INSERT, UPDATE, DELETE) nécessitent auth.uid() = user_id
-- - Aucune fonction ne doit faire de SELECT sur portfolios depuis une politique RLS
-- - Les triggers sont OK car ils s'exécutent APRÈS l'évaluation des politiques
-- ============================================================================
