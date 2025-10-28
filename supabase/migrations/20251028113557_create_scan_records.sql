-- Create scan_records table
CREATE TABLE IF NOT EXISTS scan_records (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
    image_url TEXT,
    analysis JSONB,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    success BOOLEAN DEFAULT TRUE
);

-- Create index for better query performance
CREATE INDEX IF NOT EXISTS idx_scan_records_user_id ON scan_records(user_id);
CREATE INDEX IF NOT EXISTS idx_scan_records_created_at ON scan_records(created_at);

-- Enable RLS
ALTER TABLE scan_records ENABLE ROW LEVEL SECURITY;

-- Create policy for users to only see their own records
CREATE POLICY "Users can view their own scan records" ON scan_records
    FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own scan records" ON scan_records
    FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Create view for analytics
CREATE OR REPLACE VIEW scan_analytics AS
SELECT
    user_id,
    COUNT(*) as total_scans,
    COUNT(*) FILTER (WHERE created_at >= CURRENT_DATE - INTERVAL '30 days') as scans_this_month,
    ROUND(
        (COUNT(*) FILTER (WHERE success = true)::decimal / NULLIF(COUNT(*), 0)) * 100,
        2
    ) as success_rate
FROM scan_records
GROUP BY user_id;