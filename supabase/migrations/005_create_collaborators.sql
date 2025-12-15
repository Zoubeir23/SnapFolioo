-- Create collaborators table
CREATE TABLE IF NOT EXISTS portfolio_collaborators (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  portfolio_id UUID REFERENCES portfolios(id) ON DELETE CASCADE,
  user_email TEXT NOT NULL,
  role TEXT NOT NULL CHECK (role IN ('viewer', 'editor', 'admin')),
  invited_by UUID REFERENCES auth.users(id),
  accepted BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes
CREATE INDEX portfolio_collaborators_portfolio_id_idx ON portfolio_collaborators(portfolio_id);
CREATE INDEX portfolio_collaborators_user_email_idx ON portfolio_collaborators(user_email);

-- RLS policies
ALTER TABLE portfolio_collaborators ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Portfolio owners can manage collaborators"
ON portfolio_collaborators FOR ALL
USING (
  EXISTS (
    SELECT 1 FROM portfolios
    WHERE portfolios.id = portfolio_collaborators.portfolio_id
    AND portfolios.user_id = auth.uid()
  )
);

CREATE POLICY "Collaborators can view their invitations"
ON portfolio_collaborators FOR SELECT
USING (
  user_email = (SELECT email FROM auth.users WHERE id = auth.uid())
);

-- Update portfolios RLS to allow collaborator access
CREATE POLICY "Collaborators can view portfolios"
ON portfolios FOR SELECT
USING (
  EXISTS (
    SELECT 1 FROM portfolio_collaborators
    WHERE portfolio_collaborators.portfolio_id = portfolios.id
    AND portfolio_collaborators.user_email = (SELECT email FROM auth.users WHERE id = auth.uid())
    AND portfolio_collaborators.accepted = TRUE
  )
);

CREATE POLICY "Editor collaborators can update portfolios"
ON portfolios FOR UPDATE
USING (
  EXISTS (
    SELECT 1 FROM portfolio_collaborators
    WHERE portfolio_collaborators.portfolio_id = portfolios.id
    AND portfolio_collaborators.user_email = (SELECT email FROM auth.users WHERE id = auth.uid())
    AND portfolio_collaborators.role IN ('editor', 'admin')
    AND portfolio_collaborators.accepted = TRUE
  )
);
