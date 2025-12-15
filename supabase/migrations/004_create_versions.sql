-- Create versions table
CREATE TABLE IF NOT EXISTS portfolio_versions (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  portfolio_id UUID REFERENCES portfolios(id) ON DELETE CASCADE,
  version_number INTEGER NOT NULL,
  data JSONB NOT NULL,
  comment TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  created_by UUID REFERENCES auth.users(id)
);

-- Create index
CREATE INDEX portfolio_versions_portfolio_id_idx ON portfolio_versions(portfolio_id);
CREATE INDEX portfolio_versions_created_at_idx ON portfolio_versions(created_at);

-- RLS policies
ALTER TABLE portfolio_versions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view versions of their portfolios"
ON portfolio_versions FOR SELECT
USING (
  EXISTS (
    SELECT 1 FROM portfolios
    WHERE portfolios.id = portfolio_versions.portfolio_id
    AND portfolios.user_id = auth.uid()
  )
);

CREATE POLICY "Users can create versions for their portfolios"
ON portfolio_versions FOR INSERT
WITH CHECK (
  EXISTS (
    SELECT 1 FROM portfolios
    WHERE portfolios.id = portfolio_versions.portfolio_id
    AND portfolios.user_id = auth.uid()
  )
);

-- Function to automatically create version on portfolio update
CREATE OR REPLACE FUNCTION create_portfolio_version()
RETURNS TRIGGER AS $$
DECLARE
  latest_version INTEGER;
BEGIN
  -- Get the latest version number
  SELECT COALESCE(MAX(version_number), 0) INTO latest_version
  FROM portfolio_versions
  WHERE portfolio_id = NEW.id;

  -- Create new version
  INSERT INTO portfolio_versions (
    portfolio_id,
    version_number,
    data,
    comment,
    created_by
  ) VALUES (
    NEW.id,
    latest_version + 1,
    row_to_json(NEW)::jsonb,
    'Auto-saved version',
    NEW.user_id
  );

  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger to create version on update (but not too frequently)
CREATE TRIGGER portfolio_versioning
AFTER UPDATE ON portfolios
FOR EACH ROW
WHEN (OLD.updated_at < (NOW() - INTERVAL '5 minutes'))
EXECUTE FUNCTION create_portfolio_version();
