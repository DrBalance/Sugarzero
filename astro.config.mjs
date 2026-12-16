// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import remarkBreaks from 'remark-breaks';

// 배포할 때는 GitHub Actions가 Pages 설정에서 주소를 읽어 넣는다 (.github/workflows/deploy.yml).
const site = process.env.SITE_URL || 'https://sugarzero.co.kr';
const base = process.env.BASE_PATH || '/';

export default defineConfig({
  site,
  base,
  trailingSlash: 'always',
  integrations: [sitemap()],
  // 줄바꿈 한 번도 그대로 줄바꿈으로 보이게 (VoiceBlog에서 쓴 글 그대로)
  markdown: { remarkPlugins: [remarkBreaks] },
});
