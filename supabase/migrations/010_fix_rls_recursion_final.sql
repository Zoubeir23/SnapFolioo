-- ============================================================================
-- Migration 010: Correction finale de la récursion infinie RLS
-- Date: 2026-01-08
-- ============================================================================
-- Problème: infinite recursion detected in policy for relation "portfolios"
-- Cause: Politiques RLS en conflit ou fonction récursive check_portfolio_permission
-- Solution: Suppression complète et recréation des politiques avec noms clairs
-- ============================================================================

-- Étape 1: Supprimer toutes les politiques existantes
DO $$
DECLARE
    r RECORD;
BEGIN
    FOR r IN (SELECT policyname FROM pg_policies WHERE tablename = 'portfolios') LOOP
        EXECUTE 'DROP POLICY IF EXISTS "' || r.policyname || '" ON portfolios';
    END LOOP;
END $$;

-- Étape 2: Supprimer la fonction problématique qui causait la récursion
DROP FUNCTION IF EXISTS check_portfolio_permission(uuid);

-- Étape 3: S'assurer que RLS est activé
ALTER TABLE portfolios ENABLE ROW LEVEL SECURITY;

-- Étape 4: Créer les politiques RLS sécurisées et non-récursives
-- ============================================================================

-- SELECT: Utilisateurs authentifiés peuvent voir leurs propres portfolios
CREATE POLICY "auth_select_own"
  ON portfolios FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

-- SELECT: Tout le monde peut voir les portfolios publiés
CREATE POLICY "public_select_published"
  ON portfolios FOR SELECT
  TO anon, authenticated
  USING (is_published = true);

-- INSERT: Utilisateurs authentifiés peuvent créer leurs propres portfolios
CREATE POLICY "auth_insert_own"
  ON portfolios FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

-- UPDATE: Utilisateurs authentifiés peuvent modifier leurs propres portfolios
CREATE POLICY "auth_update_own"
  ON portfolios FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- DELETE: Utilisateurs authentifiés peuvent supprimer leurs propres portfolios
CREATE POLICY "auth_delete_own"
  ON portfolios FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- ============================================================================
-- Notes importantes
-- ============================================================================
-- 1. Ces politiques utilisent directement auth.uid() sans fonction intermédiaire
-- 2. Pas de SELECT dans les politiques qui pourrait causer une récursion
-- 3. Les politiques SELECT sont combinées avec OR:
--    - Un utilisateur voit ses propres portfolios (auth.uid() = user_id)
--    - OU les portfolios publiés (is_published = true)
-- 4. Le trigger prevent_user_id_change (de migration 007) est conservé
-- ============================================================================
