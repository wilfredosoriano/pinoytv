export const name = '002_custom_streams';

export const sql = `
CREATE TABLE IF NOT EXISTS custom_streams (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  platform TEXT NOT NULL,
  identifier TEXT NOT NULL,
  created_at INTEGER NOT NULL
);
`;
