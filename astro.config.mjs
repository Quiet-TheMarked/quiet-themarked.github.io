import { defineConfig } from 'astro/config';
export default defineConfig({
  site: 'https://quiet-themarked.github.io', output: 'static', trailingSlash: 'always',
  i18n: { defaultLocale: 'en', locales: [{ path: 'en', codes: ['en-US'] }, { path: 'pt-br', codes: ['pt-BR'] }], routing: { prefixDefaultLocale: false } },
});
