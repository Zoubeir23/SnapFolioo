-- Migration: Ajout de fonctions de validation pour la sécurité
-- Date: 2024-12-XX
-- Description: Validation côté serveur des données JSONB et des slugs

-- ============================================================================
-- 1. Fonction de validation des slugs
-- ============================================================================
CREATE OR REPLACE FUNCTION validate_slug(slug_text text)
RETURNS boolean AS $$
BEGIN
  -- Slug valide : lettres minuscules, chiffres, tirets et underscores uniquement
  -- Longueur entre 3 et 50 caractères
  IF slug_text IS NULL OR length(slug_text) < 3 OR length(slug_text) > 50 THEN
    RETURN false;
  END IF;
  
  -- Vérifier le format avec regex
  IF NOT slug_text ~ '^[a-z0-9_-]+$' THEN
    RETURN false;
  END IF;
  
  -- Empêcher les slugs réservés
  IF slug_text IN ('admin', 'api', 'auth', 'dashboard', 'login', 'signup', 'settings', 'profile') THEN
    RETURN false;
  END IF;
  
  RETURN true;
END;
$$ LANGUAGE plpgsql IMMUTABLE;

-- ============================================================================
-- 2. Fonction de validation des données hero_data
-- ============================================================================
CREATE OR REPLACE FUNCTION validate_hero_data(data jsonb)
RETURNS boolean AS $$
BEGIN
  -- Vérifier que c'est un objet JSON
  IF data IS NULL OR jsonb_typeof(data) != 'object' THEN
    RETURN false;
  END IF;
  
  -- Vérifier les champs requis (optionnels mais avec validation de type)
  IF data ? 'title' AND jsonb_typeof(data->'title') != 'string' THEN
    RETURN false;
  END IF;
  
  IF data ? 'subtitle' AND jsonb_typeof(data->'subtitle') != 'string' THEN
    RETURN false;
  END IF;
  
  -- Limiter la longueur des champs texte
  IF data ? 'title' AND length(data->>'title') > 200 THEN
    RETURN false;
  END IF;
  
  IF data ? 'subtitle' AND length(data->>'subtitle') > 500 THEN
    RETURN false;
  END IF;
  
  RETURN true;
END;
$$ LANGUAGE plpgsql IMMUTABLE;

-- ============================================================================
-- 3. Fonction de validation des données profile_data
-- ============================================================================
CREATE OR REPLACE FUNCTION validate_profile_data(data jsonb)
RETURNS boolean AS $$
BEGIN
  IF data IS NULL OR jsonb_typeof(data) != 'object' THEN
    RETURN false;
  END IF;
  
  -- Valider l'email si présent
  IF data ? 'email' THEN
    IF jsonb_typeof(data->'email') != 'string' THEN
      RETURN false;
    END IF;
    
    -- Validation basique de l'email (format)
    IF NOT (data->>'email') ~ '^[^@]+@[^@]+\.[^@]+$' THEN
      RETURN false;
    END IF;
    
    -- Limiter la longueur
    IF length(data->>'email') > 255 THEN
      RETURN false;
    END IF;
  END IF;
  
  -- Limiter la longueur des autres champs
  IF data ? 'name' AND length(data->>'name') > 100 THEN
    RETURN false;
  END IF;
  
  IF data ? 'role' AND length(data->>'role') > 100 THEN
    RETURN false;
  END IF;
  
  IF data ? 'bio' AND length(data->>'bio') > 2000 THEN
    RETURN false;
  END IF;
  
  RETURN true;
END;
$$ LANGUAGE plpgsql IMMUTABLE;

-- ============================================================================
-- 4. Fonction de validation générale des données de portfolio
-- ============================================================================
CREATE OR REPLACE FUNCTION validate_portfolio_data(
  hero_data jsonb,
  profile_data jsonb,
  services jsonb,
  skills jsonb,
  projects jsonb,
  experience jsonb,
  testimonials jsonb,
  blog_posts jsonb,
  style_config jsonb
)
RETURNS boolean AS $$
BEGIN
  -- Valider hero_data
  IF NOT validate_hero_data(hero_data) THEN
    RAISE EXCEPTION 'Invalid hero_data format';
  END IF;
  
  -- Valider profile_data
  IF NOT validate_profile_data(profile_data) THEN
    RAISE EXCEPTION 'Invalid profile_data format';
  END IF;
  
  -- Valider que les arrays sont bien des arrays
  IF services IS NOT NULL AND jsonb_typeof(services) != 'array' THEN
    RAISE EXCEPTION 'services must be an array';
  END IF;
  
  IF skills IS NOT NULL AND jsonb_typeof(skills) != 'array' THEN
    RAISE EXCEPTION 'skills must be an array';
  END IF;
  
  IF projects IS NOT NULL AND jsonb_typeof(projects) != 'array' THEN
    RAISE EXCEPTION 'projects must be an array';
  END IF;
  
  -- Limiter la taille des arrays pour éviter les abus
  IF services IS NOT NULL AND jsonb_array_length(services) > 20 THEN
    RAISE EXCEPTION 'services array too large (max 20 items)';
  END IF;
  
  IF skills IS NOT NULL AND jsonb_array_length(skills) > 50 THEN
    RAISE EXCEPTION 'skills array too large (max 50 items)';
  END IF;
  
  IF projects IS NOT NULL AND jsonb_array_length(projects) > 100 THEN
    RAISE EXCEPTION 'projects array too large (max 100 items)';
  END IF;
  
  RETURN true;
END;
$$ LANGUAGE plpgsql;

-- ============================================================================
-- 5. Trigger pour valider les données avant INSERT/UPDATE
-- ============================================================================
CREATE OR REPLACE FUNCTION validate_portfolio_before_save()
RETURNS TRIGGER AS $$
BEGIN
  -- Valider le slug
  IF NOT validate_slug(NEW.slug) THEN
    RAISE EXCEPTION 'Invalid slug format. Slug must be 3-50 characters, lowercase letters, numbers, hyphens and underscores only.';
  END IF;
  
  -- Valider les données JSONB
  PERFORM validate_portfolio_data(
    NEW.hero_data,
    NEW.profile_data,
    NEW.services,
    NEW.skills,
    NEW.projects,
    NEW.experience,
    NEW.testimonials,
    NEW.blog_posts,
    NEW.style_config
  );
  
  -- S'assurer que user_id correspond à l'utilisateur authentifié
  IF NEW.user_id != auth.uid() THEN
    RAISE EXCEPTION 'user_id must match authenticated user';
  END IF;
  
  -- Mettre à jour updated_at
  NEW.updated_at = now();
  
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Créer le trigger
DROP TRIGGER IF EXISTS validate_portfolio_trigger ON portfolios;
CREATE TRIGGER validate_portfolio_trigger
  BEFORE INSERT OR UPDATE ON portfolios
  FOR EACH ROW
  EXECUTE FUNCTION validate_portfolio_before_save();

-- ============================================================================
-- 6. Fonction pour nettoyer et valider les URLs (prévention XSS)
-- ============================================================================
CREATE OR REPLACE FUNCTION validate_url(url_text text)
RETURNS boolean AS $$
BEGIN
  IF url_text IS NULL OR url_text = '' THEN
    RETURN true; -- URL vide est valide (optionnel)
  END IF;
  
  -- Vérifier que l'URL commence par http:// ou https://
  IF NOT (url_text ~ '^https?://') THEN
    RETURN false;
  END IF;
  
  -- Limiter la longueur
  IF length(url_text) > 2048 THEN
    RETURN false;
  END IF;
  
  -- Empêcher les protocoles dangereux
  IF url_text ~* '^(javascript|data|vbscript):' THEN
    RETURN false;
  END IF;
  
  RETURN true;
END;
$$ LANGUAGE plpgsql IMMUTABLE;

-- ============================================================================
-- 7. Index pour améliorer les performances des requêtes
-- ============================================================================
CREATE INDEX IF NOT EXISTS idx_portfolios_user_id_updated ON portfolios(user_id, updated_at DESC);
CREATE INDEX IF NOT EXISTS idx_portfolios_published_slug ON portfolios(is_published, slug) WHERE is_published = true;

