export const institutionalOnly = process.env.INSTITUTIONAL_ONLY === 'true';
export const publicSite = institutionalOnly || process.env.PRODUCTION_READY === 'true';
