/*
  # Add Resume Workflow Columns
  
  Ajoute les colonnes nécessaires pour le système de workflow des CV :
  - Statut (draft/published/archived)
  - Versioning
  - Analytics (vues, téléchargements)
  - Timestamps enrichis
  
  ## Modifications
  
  1. Nouvelles colonnes `resumes`
    - `status` (text) - Statut du CV : 'draft' | 'published' | 'archived'
    - `version` (integer) - Numéro de version du CV
    - `views_count` (integer) - Nombre de vues
    - `downloads_count` (integer) - Nombre de téléchargements
    - `published_at` (timestamptz) - Date de publication
    - `archived_at` (timestamptz) - Date d'archivage
    - `last_viewed_at` (timestamptz) - Dernière vue
  
  2. Index pour performances
    - Index sur status pour filtrage rapide
    - Index composé sur user_id + status
    - Index sur published_at pour tri
  
  3. Fonction de validation du statut
    - Garantit que le statut est valide
  
  4. Trigger pour gérer les timestamps automatiques
    - Met à jour published_at lors du passage en 'published'
    - Met à jour archived_at lors du passage en 'archived'
*/

-- Ajouter les colonnes de workflow
ALTER TABLE resumes 
  ADD COLUMN IF NOT EXISTS status text NOT NULL DEFAULT 'draft',
  ADD COLUMN IF NOT EXISTS version integer NOT NULL DEFAULT 1,
  ADD COLUMN IF NOT EXISTS views_count integer NOT NULL DEFAULT 0,
  ADD COLUMN IF NOT EXISTS downloads_count integer NOT NULL DEFAULT 0,
  ADD COLUMN IF NOT EXISTS published_at timestamptz,
  ADD COLUMN IF NOT EXISTS archived_at timestamptz,
  ADD COLUMN IF NOT EXISTS last_viewed_at timestamptz;

-- Ajouter une contrainte pour valider le statut
ALTER TABLE resumes 
  DROP CONSTRAINT IF EXISTS valid_resume_status,
  ADD CONSTRAINT valid_resume_status 
  CHECK (status IN ('draft', 'published', 'archived'));

-- Créer des index pour améliorer les performances des requêtes
CREATE INDEX IF NOT EXISTS idx_resumes_status ON resumes(status);
CREATE INDEX IF NOT EXISTS idx_resumes_user_status ON resumes(user_id, status);
CREATE INDEX IF NOT EXISTS idx_resumes_published_at ON resumes(published_at DESC) WHERE published_at IS NOT NULL;
CREATE INDEX IF NOT EXISTS idx_resumes_views ON resumes(views_count DESC);

-- Fonction pour gérer automatiquement les timestamps lors du changement de statut
CREATE OR REPLACE FUNCTION handle_resume_status_change()
RETURNS TRIGGER AS $$
BEGIN
  -- Si le statut passe à 'published', mettre à jour published_at
  IF NEW.status = 'published' AND OLD.status != 'published' THEN
    NEW.published_at = NOW();
    NEW.archived_at = NULL;
  END IF;
  
  -- Si le statut passe à 'archived', mettre à jour archived_at
  IF NEW.status = 'archived' AND OLD.status != 'archived' THEN
    NEW.archived_at = NOW();
  END IF;
  
  -- Si le statut repasse à 'draft', réinitialiser les timestamps
  IF NEW.status = 'draft' AND OLD.status != 'draft' THEN
    NEW.published_at = NULL;
    NEW.archived_at = NULL;
  END IF;
  
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Créer le trigger pour appeler la fonction automatiquement
DROP TRIGGER IF EXISTS resume_status_change_trigger ON resumes;
CREATE TRIGGER resume_status_change_trigger
  BEFORE UPDATE OF status ON resumes
  FOR EACH ROW
  EXECUTE FUNCTION handle_resume_status_change();

-- Fonction pour incrémenter le compteur de vues
CREATE OR REPLACE FUNCTION increment_resume_views(resume_id uuid)
RETURNS void AS $$
BEGIN
  UPDATE resumes 
  SET 
    views_count = views_count + 1,
    last_viewed_at = NOW()
  WHERE id = resume_id;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Fonction pour incrémenter le compteur de téléchargements
CREATE OR REPLACE FUNCTION increment_resume_downloads(resume_id uuid)
RETURNS void AS $$
BEGIN
  UPDATE resumes 
  SET downloads_count = downloads_count + 1
  WHERE id = resume_id;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Accorder les permissions nécessaires
GRANT EXECUTE ON FUNCTION increment_resume_views(uuid) TO authenticated;
GRANT EXECUTE ON FUNCTION increment_resume_downloads(uuid) TO authenticated;

-- Commentaires pour la documentation
COMMENT ON COLUMN resumes.status IS 'Statut du CV : draft (brouillon), published (publié), archived (archivé)';
COMMENT ON COLUMN resumes.version IS 'Numéro de version du CV, incrémenté à chaque modification majeure';
COMMENT ON COLUMN resumes.views_count IS 'Nombre total de vues du CV';
COMMENT ON COLUMN resumes.downloads_count IS 'Nombre total de téléchargements du CV';
COMMENT ON COLUMN resumes.published_at IS 'Date et heure de publication du CV';
COMMENT ON COLUMN resumes.archived_at IS 'Date et heure d''archivage du CV';
COMMENT ON COLUMN resumes.last_viewed_at IS 'Date et heure de la dernière vue du CV';
