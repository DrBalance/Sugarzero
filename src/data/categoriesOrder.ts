import list from './categories.json';

// categories.json: ["입문", "식사", ...] 또는 [{ "name": "입문", "description": "..." }]
export type Category = { name: string; description?: string };
export const categories: Category[] = (list as (string | Category)[]).map((c) =>
  typeof c === 'string' ? { name: c } : c,
);
