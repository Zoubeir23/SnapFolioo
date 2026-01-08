/*
  # Create Banners Management System

  1. New Tables
    - `banners`
      - `id` (uuid, primary key)
      - `user_id` (uuid, references auth.users)
      - `title` (text) - Banner name/title
      - `template_id` (text) - Template identifier
      - `data` (jsonb) - Banner content (name, role, tagline, contact, socials, custom_elements)
      - `style_config` (jsonb) - Style configuration (background, colors, fonts, etc.)
      - `created_at` (timestamptz)
      - `updated_at` (timestamptz)

  2. Security
    - Enable RLS on `banners` table
    - Add policy for users to read their own banners
    - Add policy for users to create their own banners
    - Add policy for users to update their own banners
    - Add policy for users to delete their own banners

  3. Indexes
    - Index on user_id for faster queries
    - Index on template_id for template filtering
*/

CREATE TABLE IF NOT EXISTS banners (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  title text NOT NULL DEFAULT 'Ma Bannière',
  template_id text NOT NULL DEFAULT 'linkedin-modern',
  data jsonb DEFAULT '{}'::jsonb,
  style_config jsonb DEFAULT '{}'::jsonb,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE banners ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own banners"
  ON banners FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can create own banners"
  ON banners FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own banners"
  ON banners FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own banners"
  ON banners FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

CREATE INDEX IF NOT EXISTS idx_banners_user_id ON banners(user_id);
CREATE INDEX IF NOT EXISTS idx_banners_template_id ON banners(template_id);

-- Trigger to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_banners_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS update_banners_updated_at_trigger ON banners;
CREATE TRIGGER update_banners_updated_at_trigger
  BEFORE UPDATE ON banners
  FOR EACH ROW
  EXECUTE FUNCTION update_banners_updated_at();

