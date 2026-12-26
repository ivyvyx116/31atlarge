import { defineConfig } from 'astro/config';

const url = new URL(process.env.PAGES_URL || 'https://31atlarge.com');
export default defineConfig({
  site: url.origin,
  base: url.pathname,
  trailingSlash: 'always',
  output: 'static',
  redirects: { '/blank-1': url.pathname.replace(/\/$/, '') + '/cv/' }
});
