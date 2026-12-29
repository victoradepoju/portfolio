import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkGfm from "remark-gfm";
import remarkRehype from "remark-rehype";
import rehypeSlug from "rehype-slug";
import rehypeHighlight from "rehype-highlight";
import rehypeStringify from "rehype-stringify";

const POSTS_DIR = path.join(process.cwd(), "content", "posts");

export type PostMeta = {
  slug: string;
  title: string;
  summary: string;
  date: string; // ISO yyyy-mm-dd
  minutes: number;
  cover?: string;
  thumb?: string; // small image for post lists (falls back to cover)
};

export type Post = PostMeta & { html: string };

function toIsoDate(value: unknown): string {
  if (value instanceof Date) return value.toISOString().slice(0, 10);
  return String(value ?? "1970-01-01").slice(0, 10);
}

function slugFromFile(file: string): string {
  return file.replace(/\.mdx?$/, "").replace(/^\d{4}-\d{2}-\d{2}-/, "");
}

function readPost(file: string) {
  const raw = fs.readFileSync(path.join(POSTS_DIR, file), "utf8");
  const { data, content } = matter(raw);
  const words = (content.match(/\w+/g) ?? []).length;
  const meta: PostMeta = {
    slug: (data.slug as string | undefined) ?? slugFromFile(file),
    title: (data.title as string | undefined) ?? slugFromFile(file),
    summary: (data.summary as string | undefined) ?? "",
    date: toIsoDate(data.date),
    minutes: Math.max(1, Math.ceil(words / 220)),
    cover: data.cover as string | undefined,
    thumb: (data.thumb ?? data.cover) as string | undefined,
  };
  return { meta, content, draft: data.draft === true };
}

function postFiles(): string[] {
  if (!fs.existsSync(POSTS_DIR)) return [];
  return fs.readdirSync(POSTS_DIR).filter((f) => /\.mdx?$/.test(f));
}

export function getAllPosts(): PostMeta[] {
  return postFiles()
    .map(readPost)
    .filter((p) => !p.draft)
    .map((p) => p.meta)
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

async function render(markdown: string): Promise<string> {
  const file = await unified()
    .use(remarkParse)
    .use(remarkGfm)
    .use(remarkRehype)
    .use(rehypeSlug)
    .use(rehypeHighlight, { plainText: ["text"] })
    .use(rehypeStringify)
    .process(markdown);
  return String(file);
}

export async function getPost(slug: string): Promise<Post | null> {
  const found = postFiles()
    .map(readPost)
    .find((p) => !p.draft && p.meta.slug === slug);
  if (!found) return null;
  return { ...found.meta, html: await render(found.content) };
}

export function formatDate(iso: string): string {
  const d = new Date(iso + "T00:00:00Z");
  return d.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}
