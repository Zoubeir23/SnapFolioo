-- ============================================================================
-- MIGRATION: Ajout système d'analytics et compteur de vues
-- ============================================================================

-- Ajouter les colonnes de compteurs aux portfolios (si elles n'existent pas)
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'portfolios' AND column_name = 'views_count'
  ) THEN
    ALTER TABLE portfolios ADD COLUMN views_count INTEGER DEFAULT 0;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'portfolios' AND column_name = 'shares_count'
  ) THEN
    ALTER TABLE portfolios ADD COLUMN shares_count INTEGER DEFAULT 0;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'portfolios' AND column_name = 'clicks_count'
  ) THEN
    ALTER TABLE portfolios ADD COLUMN clicks_count INTEGER DEFAULT 0;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'portfolios' AND column_name = 'last_viewed_at'
  ) THEN
    ALTER TABLE portfolios ADD COLUMN last_viewed_at TIMESTAMPTZ;
  END IF;
END $$;

-- Fonction RPC pour incrémenter les vues de portfolio de manière atomique
CREATE OR REPLACE FUNCTION increment_portfolio_views(portfolio_id UUID)
RETURNS INTEGER
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
  new_count INTEGER;
BEGIN
  UPDATE portfolios
  SET
    views_count = COALESCE(views_count, 0) + 1,
    last_viewed_at = NOW()
  WHERE id = portfolio_id
  RETURNING views_count INTO new_count;

  RETURN COALESCE(new_count, 0);
END;
$$;

-- Fonction RPC pour incrémenter les partages
CREATE OR REPLACE FUNCTION increment_portfolio_shares(portfolio_id UUID)
RETURNS INTEGER
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
  new_count INTEGER;
BEGIN
  UPDATE portfolios
  SET shares_count = COALESCE(shares_count, 0) + 1
  WHERE id = portfolio_id
  RETURNING shares_count INTO new_count;

  RETURN COALESCE(new_count, 0);
END;
$$;

-- Fonction RPC pour incrémenter les clics
CREATE OR REPLACE FUNCTION increment_portfolio_clicks(portfolio_id UUID)
RETURNS INTEGER
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
  new_count INTEGER;
BEGIN
  UPDATE portfolios
  SET clicks_count = COALESCE(clicks_count, 0) + 1
  WHERE id = portfolio_id
  RETURNING clicks_count INTO new_count;

  RETURN COALESCE(new_count, 0);
END;
$$;

-- Table d'analytics détaillés (optionnel - pour tracking avancé)
CREATE TABLE IF NOT EXISTS portfolio_analytics (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  portfolio_id UUID REFERENCES portfolios(id) ON DELETE CASCADE,
  event_type VARCHAR(50) NOT NULL, -- 'view', 'share', 'click', 'contact'
  event_data JSONB, -- Données additionnelles (referer, device, etc.)
  ip_hash VARCHAR(64), -- Hash de l'IP pour privacy
  user_agent TEXT,
  country VARCHAR(2),
  city VARCHAR(100),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Index pour améliorer les performances des requêtes analytics
CREATE INDEX IF NOT EXISTS idx_portfolio_analytics_portfolio_id
  ON portfolio_analytics(portfolio_id);

CREATE INDEX IF NOT EXISTS idx_portfolio_analytics_event_type
  ON portfolio_analytics(event_type);

CREATE INDEX IF NOT EXISTS idx_portfolio_analytics_created_at
  ON portfolio_analytics(created_at DESC);

-- Fonction pour enregistrer un événement analytics
CREATE OR REPLACE FUNCTION track_portfolio_event(
  portfolio_id UUID,
  event_type VARCHAR(50),
  event_data JSONB DEFAULT '{}'::JSONB,
  ip_hash VARCHAR(64) DEFAULT NULL,
  user_agent TEXT DEFAULT NULL
)
RETURNS UUID
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
  event_id UUID;
BEGIN
  INSERT INTO portfolio_analytics (
    portfolio_id,
    event_type,
    event_data,
    ip_hash,
    user_agent
  ) VALUES (
    portfolio_id,
    event_type,
    event_data,
    ip_hash,
    user_agent
  )
  RETURNING id INTO event_id;

  RETURN event_id;
END;
$$;

-- Vue pour obtenir les statistiques agrégées par portfolio
CREATE OR REPLACE VIEW portfolio_stats AS
SELECT
  p.id,
  p.title,
  p.slug,
  p.user_id,
  COALESCE(p.views_count, 0) AS total_views,
  COALESCE(p.shares_count, 0) AS total_shares,
  COALESCE(p.clicks_count, 0) AS total_clicks,
  p.last_viewed_at,
  -- Stats des 7 derniers jours
  (
    SELECT COUNT(*)
    FROM portfolio_analytics
    WHERE portfolio_id = p.id
      AND event_type = 'view'
      AND created_at >= NOW() - INTERVAL '7 days'
  ) AS views_last_7_days,
  (
    SELECT COUNT(*)
    FROM portfolio_analytics
    WHERE portfolio_id = p.id
      AND event_type = 'share'
      AND created_at >= NOW() - INTERVAL '7 days'
  ) AS shares_last_7_days,
  -- Stats des 30 derniers jours
  (
    SELECT COUNT(*)
    FROM portfolio_analytics
    WHERE portfolio_id = p.id
      AND event_type = 'view'
      AND created_at >= NOW() - INTERVAL '30 days'
  ) AS views_last_30_days,
  p.created_at,
  p.updated_at
FROM portfolios p;

-- Permissions RLS (Row Level Security)
ALTER TABLE portfolio_analytics ENABLE ROW LEVEL SECURITY;

-- Policy: Les utilisateurs peuvent voir les analytics de leurs propres portfolios
CREATE POLICY "Users can view their own portfolio analytics"
  ON portfolio_analytics
  FOR SELECT
  USING (
    portfolio_id IN (
      SELECT id FROM portfolios WHERE user_id = auth.uid()
    )
  );

-- Policy: Tout le monde peut créer des événements analytics (anonyme)
CREATE POLICY "Anyone can create analytics events"
  ON portfolio_analytics
  FOR INSERT
  WITH CHECK (true);

-- Commentaires
COMMENT ON FUNCTION increment_portfolio_views IS 'Incrémente le compteur de vues d''un portfolio de manière atomique';
COMMENT ON FUNCTION increment_portfolio_shares IS 'Incrémente le compteur de partages d''un portfolio';
COMMENT ON FUNCTION increment_portfolio_clicks IS 'Incrémente le compteur de clics d''un portfolio';
COMMENT ON FUNCTION track_portfolio_event IS 'Enregistre un événement analytics pour tracking détaillé';
COMMENT ON TABLE portfolio_analytics IS 'Table de tracking détaillé des événements sur les portfolios';
COMMENT ON VIEW portfolio_stats IS 'Vue agrégée des statistiques par portfolio';

-- Ajouter les mêmes colonnes pour les CVs (resumes)
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'resumes' AND column_name = 'views_count'
  ) THEN
    ALTER TABLE resumes ADD COLUMN views_count INTEGER DEFAULT 0;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'resumes' AND column_name = 'downloads_count'
  ) THEN
    ALTER TABLE resumes ADD COLUMN downloads_count INTEGER DEFAULT 0;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'resumes' AND column_name = 'shares_count'
  ) THEN
    ALTER TABLE resumes ADD COLUMN shares_count INTEGER DEFAULT 0;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'resumes' AND column_name = 'last_viewed_at'
  ) THEN
    ALTER TABLE resumes ADD COLUMN last_viewed_at TIMESTAMPTZ;
  END IF;
END $$;

-- Fonctions similaires pour les CVs
CREATE OR REPLACE FUNCTION increment_resume_views(resume_id UUID)
RETURNS INTEGER
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
  new_count INTEGER;
BEGIN
  UPDATE resumes
  SET
    views_count = COALESCE(views_count, 0) + 1,
    last_viewed_at = NOW()
  WHERE id = resume_id
  RETURNING views_count INTO new_count;

  RETURN COALESCE(new_count, 0);
END;
$$;

CREATE OR REPLACE FUNCTION increment_resume_downloads(resume_id UUID)
RETURNS INTEGER
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
  new_count INTEGER;
BEGIN
  UPDATE resumes
  SET downloads_count = COALESCE(downloads_count, 0) + 1
  WHERE id = resume_id
  RETURNING downloads_count INTO new_count;

  RETURN COALESCE(new_count, 0);
END;
$$;

COMMENT ON FUNCTION increment_resume_views IS 'Incrémente le compteur de vues d''un CV';
COMMENT ON FUNCTION increment_resume_downloads IS 'Incrémente le compteur de téléchargements d''un CV';
