-- Create analytics table
CREATE TABLE IF NOT EXISTS analytics (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  portfolio_id UUID REFERENCES portfolios(id) ON DELETE CASCADE,
  event_type TEXT NOT NULL, -- 'view', 'click', 'download'
  event_data JSONB,
  user_agent TEXT,
  ip_address TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create index for faster queries
CREATE INDEX analytics_portfolio_id_idx ON analytics(portfolio_id);
CREATE INDEX analytics_created_at_idx ON analytics(created_at);
CREATE INDEX analytics_event_type_idx ON analytics(event_type);

-- RLS policies
ALTER TABLE analytics ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view analytics for their portfolios"
ON analytics FOR SELECT
USING (
  EXISTS (
    SELECT 1 FROM portfolios
    WHERE portfolios.id = analytics.portfolio_id
    AND portfolios.user_id = auth.uid()
  )
);

CREATE POLICY "Anyone can insert analytics"
ON analytics FOR INSERT
WITH CHECK (true);

-- Create a view for analytics summary
CREATE OR REPLACE VIEW analytics_summary AS
SELECT
  portfolio_id,
  event_type,
  DATE(created_at) as date,
  COUNT(*) as count
FROM analytics
GROUP BY portfolio_id, event_type, DATE(created_at);
