/*
 * Blog posts are Markdown files in src/posts/. The file name (without .md) is the post's URL slug,
 * so src/posts/my-first-post.md is served at /blog/my-first-post.
 *
 * Drafts go in src/posts/drafts/. They show up in `npm run dev` but are left out of production builds
 * entirely, so their text never ships to visitors. Move a file up to src/posts/ to publish it.
 *
 * src/posts/examples/ holds a sample post showing the supported formatting. It's never loaded.
 *
 * Each file starts with frontmatter:
 *
 *   ---
 *   title: My first post
 *   date: 2026-12-09
 *   summary: One or two sentences shown on the blog list.
 *   tags: rails, react
 *   ---
 *
 * title and date (YYYY-MM-DD) are required.
 */

export type Post = {
  slug: string;
  title: string;
  date: Date;
  summary?: string;
  tags: string[];
  draft: boolean;
  body: string;
}

// Bundled at build time; nothing is fetched at runtime
const published = import.meta.glob<string>("../posts/*.md", { query: "?raw", import: "default", eager: true });
// In production builds this branch is removed, along with the drafts it imports
const drafts = import.meta.env.DEV
  ? import.meta.glob<string>("../posts/drafts/*.md", { query: "?raw", import: "default", eager: true })
  : {};
const files = { ...published, ...drafts };

const FRONTMATTER = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/;

const parseFrontmatter = (block: string) => {
  const fields: Record<string, string> = {};
  for (const line of block.split(/\r?\n/)) {
    const match = line.match(/^(\w+):\s*(.*)$/);
    if (match) fields[match[1]] = match[2].trim().replace(/^["']|["']$/g, "");
  }
  return fields;
}

// YYYY-MM-DD as a local date, so it doesn't shift a day in time zones west of UTC
const parseDate = (value: string, path: string) => {
  const match = value.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!match) throw new Error(`${path}: date must be YYYY-MM-DD, got "${value}"`);
  return new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]));
}

const parsePost = (path: string, raw: string): Post => {
  const match = raw.match(FRONTMATTER);
  if (!match) throw new Error(`${path}: missing frontmatter`);
  const fields = parseFrontmatter(match[1]);
  if (!fields.title) throw new Error(`${path}: missing title`);
  if (!fields.date) throw new Error(`${path}: missing date`);

  return {
    slug: path.split("/").pop()!.replace(/\.md$/, ""),
    title: fields.title,
    date: parseDate(fields.date, path),
    summary: fields.summary || undefined,
    tags: fields.tags ? fields.tags.split(",").map((tag) => tag.trim()).filter(Boolean) : [],
    draft: path.includes("/drafts/"),
    body: match[2].trim(),
  };
}

/** Newest first */
export const POSTS: Post[] = Object.entries(files)
  .map(([path, raw]) => parsePost(path, raw))
  .sort((a, b) => b.date.getTime() - a.date.getTime());

export const findPost = (slug: string | undefined) => POSTS.find((post) => post.slug === slug);

export const formatPostDate = (date: Date) =>
  date.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
