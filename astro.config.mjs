// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// 도메인 연결 전 github.io 주소로 미리 볼 때는
// 저장소 변수 BASE_PATH=/sugarzero/ , SITE_URL=https://drbalance.github.io 로 둔다.
const site = process.env.SITE_URL || 'https://sugarzero.co.kr';
const base = process.env.BASE_PATH || '/';

export default defineConfig({
  site,
  base,
  trailingSlash: 'always',
  integrations: [sitemap()],
});
