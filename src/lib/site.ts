const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const origin = process.env.SITE_URL || (host ? `https://${host}` : `http://localhost:${process.env.PORT || 3000}`);

export const siteUrl = new URL(origin).origin;
