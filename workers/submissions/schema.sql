-- D1 database: ami_submissions
CREATE TABLE IF NOT EXISTS submissions (
  id TEXT PRIMARY KEY,
  tool_name TEXT NOT NULL,
  website_url TEXT NOT NULL,
  category TEXT NOT NULL,
  subcategory TEXT,
  short_description TEXT NOT NULL,
  pricing TEXT NOT NULL,
  price_from TEXT,
  contact_name TEXT NOT NULL,
  contact_email TEXT NOT NULL,
  backlink_url TEXT,
  status TEXT NOT NULL DEFAULT 'new', -- new | auto_approved | pending_review | published | rejected
  backlink_verified INTEGER DEFAULT 0,
  backlink_check_result TEXT,
  backlink_checked_at TEXT,
  notes TEXT,
  ip_hash TEXT,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_submissions_status ON submissions(status);
CREATE INDEX IF NOT EXISTS idx_submissions_created_at ON submissions(created_at);
CREATE INDEX IF NOT EXISTS idx_submissions_ip_created ON submissions(ip_hash, created_at);
