export const name = '007_drop_tiktok_streams';

export const sql = `
DELETE FROM custom_streams WHERE platform = 'tiktok';
`;
