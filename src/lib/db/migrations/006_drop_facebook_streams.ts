export const name = '006_drop_facebook_streams';

export const sql = `
DELETE FROM custom_streams WHERE platform = 'facebook';
`;
