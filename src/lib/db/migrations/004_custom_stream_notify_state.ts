export const name = '004_custom_stream_notify_state';

export const sql = `
ALTER TABLE custom_streams ADD COLUMN last_known_live INTEGER NOT NULL DEFAULT 0;
`;
