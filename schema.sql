CREATE TABLE IF NOT EXISTS submissions (
  id TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(16)))),
  city TEXT NOT NULL,
  age_range TEXT NOT NULL,
  occupation TEXT NOT NULL,
  ai_tools TEXT NOT NULL,        -- JSON array: '["ChatGPT","Claude"]'
  daily_usage TEXT NOT NULL,
  created_at TEXT DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS idx_submissions_city ON submissions(city);
CREATE INDEX IF NOT EXISTS idx_submissions_occupation ON submissions(occupation);
