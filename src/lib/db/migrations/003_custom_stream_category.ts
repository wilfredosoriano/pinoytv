export const name = '003_custom_stream_category';

export const sql = `
ALTER TABLE custom_streams ADD COLUMN category TEXT NOT NULL DEFAULT 'Uncategorized';
`;
