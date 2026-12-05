import type { NextConfig } from 'next';
const development = process.env.NODE_ENV === 'development';
const config: NextConfig = {
  output: 'standalone', outputFileTracingRoot: process.cwd(), poweredByHeader: false,
  async redirects() {
    const siteUrl = new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3180');
    if (siteUrl.protocol !== 'https:') return [];

    return [{
      source: '/:path*',
      has: [
        { type: 'host', value: siteUrl.hostname.replaceAll('.', '\\.') },
        { type: 'header', key: 'cf-ray' },
        { type: 'header', key: 'x-forwarded-proto', value: 'http' },
      ],
      destination: `${siteUrl.origin}/:path*`,
      permanent: true,
    }];
  },
  async headers() {
    return [{ source: '/(.*)', headers: [
      { key: 'X-Content-Type-Options', value: 'nosniff' },
      { key: 'Referrer-Policy', value: 'no-referrer' },
      { key: 'X-Frame-Options', value: 'DENY' },
      { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
      { key: 'Content-Security-Policy', value: `default-src 'self'; script-src 'self' 'unsafe-inline'${development ? " 'unsafe-eval'" : ''}; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self'; frame-ancestors 'none'; base-uri 'self'; form-action 'self'` },
    ] }];
  },
};
export default config;
