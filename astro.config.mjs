// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// 배포할 때는 GitHub Actions가 Pages 설정에서 주소를 읽어 넣는다 (.github/workflows/deploy.yml).
const site = process.env.SITE_URL || 'https://sugarzero.co.kr';
const base = process.env.BASE_PATH || '/';

export default defineConfig({
  site,
  base,
  trailingSlash: 'always',
  integrations: [sitemap()],
});
