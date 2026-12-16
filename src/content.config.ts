import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// 글 하나 = 마크다운 파일 하나 (src/content/posts/<영문-주소>.md)
// VoiceBlog의 sugarzero 글쓰기 탭이 이 형식으로 커밋합니다.
const source = z.union([
  z.string(),
  z.object({ title: z.string(), url: z.string().optional() }),
]);

const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: ({ image }) => z.object({
    title: z.string(),
    description: z.string().optional(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    category: z.string().default('기타'),
    tags: z.array(z.string()).default([]),
    sources: z.array(source).default([]),
    // 확장용: 연재 묶음(책 목차), 관련 책·용품 링크
    series: z.string().optional(),
    order: z.number().optional(),
    product_link: z.string().optional(),
    // 대표 이미지: 글 옆 images/<주소>/ 폴더의 webp (VoiceBlog가 올림)
    image: image().optional(),
    draft: z.boolean().default(false), // true 이면 사이트에 나오지 않습니다
  }),
});

export const collections = { posts };
