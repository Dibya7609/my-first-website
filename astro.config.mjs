import { defineConfig } from 'astro/config';

/** Project Pages need a base path. Namecheap (public_html) uses the default "/". */
function basePath() {
  const raw = process.env.BASE_PATH || '/';
  if (raw === '/' || raw === '') return '/';
  const withSlash = raw.startsWith('/') ? raw : `/${raw}`;
  return withSlash.endsWith('/') ? withSlash.slice(0, -1) : withSlash;
}

export default defineConfig({
  site: 'https://dotimellc.com',
  base: basePath(),
  trailingSlash: 'always',
  build: {
    format: 'directory',
  },
  compressHTML: true,
});
