/*
  # Create Resumes Management System

  1. New Tables
    - `resumes`
      - `id` (uuid, primary key)
      - `user_id` (uuid, references auth.users)
      - `title` (text) - Resume name/title
      - `template_id` (text) - Template identifier
      - `personal_info` (jsonb) - Personal information
      - `professional_summary` (text) - Professional summary/objective
      - `experience` (jsonb) - Array of work experience entries
      - `education` (jsonb) - Array of education entries
      - `skills` (jsonb) - Array of skills
      - `languages` (jsonb) - Array of languages
      - `certifications` (jsonb) - Array of certifications
      - `projects` (jsonb) - Array of projects
      - `interests` (jsonb) - Array of interests/hobbies
      - `references` (jsonb) - Array of references
      - `style_config` (jsonb) - Style configuration (template, colors, fonts, etc.)
      - `created_at` (timestamptz)
      - `updated_at` (timestamptz)

  2. Security
    - Enable RLS on `resumes` table
    - Add policy for users to read their own resumes
    - Add policy for users to create their own resumes
    - Add policy for users to update their own resumes
    - Add policy for users to delete their own resumes

  3. Indexes
    - Index on user_id for faster queries
    - Index on template_id for template filtering
*/

CREATE TABLE IF NOT EXISTS resumes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  title text NOT NULL DEFAULT 'Mon CV',
  template_id text NOT NULL DEFAULT 'modern-classic',
  personal_info jsonb DEFAULT '{}'::jsonb,
  professional_summary text,
  experience jsonb DEFAULT '[]'::jsonb,
  education jsonb DEFAULT '[]'::jsonb,
  skills jsonb DEFAULT '[]'::jsonb,
  languages jsonb DEFAULT '[]'::jsonb,
  certifications jsonb DEFAULT '[]'::jsonb,
  projects jsonb DEFAULT '[]'::jsonb,
  interests jsonb DEFAULT '[]'::jsonb,
  resume_references jsonb DEFAULT '[]'::jsonb,
  style_config jsonb DEFAULT '{}'::jsonb,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE resumes ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own resumes"
  ON resumes FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can create own resumes"
  ON resumes FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own resumes"
  ON resumes FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own resumes"
  ON resumes FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

CREATE INDEX IF NOT EXISTS idx_resumes_user_id ON resumes(user_id);
CREATE INDEX IF NOT EXISTS idx_resumes_template_id ON resumes(template_id);

-- Trigger to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_resumes_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS update_resumes_updated_at_trigger ON resumes;
CREATE TRIGGER update_resumes_updated_at_trigger
  BEFORE UPDATE ON resumes
  FOR EACH ROW
  EXECUTE FUNCTION update_resumes_updated_at();

