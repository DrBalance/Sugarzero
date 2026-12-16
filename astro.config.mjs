// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import remarkBreaks from 'remark-breaks';

// 사이트 주소는 sugarzero.co.kr 루트로 고정한다.
export default defineConfig({
  site: 'https://sugarzero.co.kr',
  base: '/',
  trailingSlash: 'always',
  integrations: [sitemap()],
  // 줄바꿈 한 번도 그대로 줄바꿈으로 보이게 (VoiceBlog에서 쓴 글 그대로)
  markdown: { remarkPlugins: [remarkBreaks] },
});
