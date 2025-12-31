-- Fix: S'assurer que la politique DELETE fonctionne pour TOUS les portfolios (publiés ou non)
-- Le problème peut venir d'un conflit entre les politiques SELECT et DELETE

-- 1. Supprimer et recréer la politique DELETE pour être sûr qu'elle est correcte
DROP POLICY IF EXISTS "Users can delete own portfolios" ON portfolios;

-- 2. Recréer la politique DELETE - elle doit fonctionner pour TOUS les portfolios du user
-- IMPORTANT: Pas de condition sur is_published - on peut supprimer n'importe quel portfolio
CREATE POLICY "Users can delete own portfolios"
  ON portfolios FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- 3. Vérifier qu'il n'y a pas de conflit avec les politiques SELECT
-- Les politiques SELECT ne doivent PAS interférer avec DELETE
-- La politique "Anyone can view published portfolios" est uniquement pour SELECT, pas DELETE

-- 4. S'assurer que la politique DELETE a la priorité
-- En PostgreSQL/Supabase, les politiques sont évaluées avec OR entre elles
-- Pour DELETE, seule la politique DELETE s'applique

-- Note: Si la suppression échoue encore, c'est probablement un problème de:
-- - auth.uid() qui retourne NULL (utilisateur non authentifié)
-- - user_id qui ne correspond pas à auth.uid()
-- - Un trigger ou une contrainte qui bloque la suppression

