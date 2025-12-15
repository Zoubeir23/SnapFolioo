/*
  # Create Portfolios Management System

  1. New Tables
    - `portfolios`
      - `id` (uuid, primary key)
      - `user_id` (uuid, references auth.users)
      - `title` (text) - Portfolio name/title
      - `slug` (text, unique) - URL-friendly identifier
      - `hero_data` (jsonb) - Hero section content
      - `profile_data` (jsonb) - Profile information
      - `services` (jsonb) - Array of services
      - `skills` (jsonb) - Array of skills
      - `projects` (jsonb) - Array of projects
      - `experience` (jsonb) - Array of experience entries
      - `testimonials` (jsonb) - Array of testimonials
      - `blog_posts` (jsonb) - Array of blog posts
      - `style_config` (jsonb) - Style configuration
      - `is_published` (boolean) - Publication status
      - `created_at` (timestamptz)
      - `updated_at` (timestamptz)

  2. Security
    - Enable RLS on `portfolios` table
    - Add policy for users to read their own portfolios
    - Add policy for users to create their own portfolios
    - Add policy for users to update their own portfolios
    - Add policy for users to delete their own portfolios
    - Add policy for anyone to view published portfolios by slug
*/

CREATE TABLE IF NOT EXISTS portfolios (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  title text NOT NULL DEFAULT 'Mon Portfolio',
  slug text UNIQUE NOT NULL,
  hero_data jsonb DEFAULT '{}'::jsonb,
  profile_data jsonb DEFAULT '{}'::jsonb,
  services jsonb DEFAULT '[]'::jsonb,
  skills jsonb DEFAULT '[]'::jsonb,
  projects jsonb DEFAULT '[]'::jsonb,
  experience jsonb DEFAULT '[]'::jsonb,
  testimonials jsonb DEFAULT '[]'::jsonb,
  blog_posts jsonb DEFAULT '[]'::jsonb,
  style_config jsonb DEFAULT '{}'::jsonb,
  is_published boolean DEFAULT false,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE portfolios ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own portfolios"
  ON portfolios FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can create own portfolios"
  ON portfolios FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own portfolios"
  ON portfolios FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own portfolios"
  ON portfolios FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Anyone can view published portfolios"
  ON portfolios FOR SELECT
  TO anon, authenticated
  USING (is_published = true);

CREATE INDEX IF NOT EXISTS idx_portfolios_user_id ON portfolios(user_id);
CREATE INDEX IF NOT EXISTS idx_portfolios_slug ON portfolios(slug);
CREATE INDEX IF NOT EXISTS idx_portfolios_published ON portfolios(is_published);
