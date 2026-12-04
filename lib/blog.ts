import fs from "fs";
import path from "path";
import matter from "gray-matter";

const BLOG_DIR = path.join(process.cwd(), "content/blog");

export interface BlogPostMeta {
  slug: string;
  title: string;
  description: string;
  date: string;
  updated?: string; // YYYY-MM-DD, içerik güncellendiyse
  relatedCalculator?: string;
  related?: string[]; // "Diğer Yazılar" için elle seçilen yazı slug'ları
}

export interface BlogPost extends BlogPostMeta {
  content: string;
}

function getMarkdownFiles(): string[] {
  if (!fs.existsSync(BLOG_DIR)) return [];
  return fs.readdirSync(BLOG_DIR).filter((file) => file.endsWith(".md"));
}

// YAML tırnaksız YYYY-MM-DD değerini Date nesnesine çevirir; her iki yazımı da
// aynı biçimde metne döndürür.
function toDateString(value: unknown): string | undefined {
  if (value instanceof Date) return value.toISOString().slice(0, 10);
  return typeof value === "string" && value ? value : undefined;
}

function toSlugList(value: unknown): string[] | undefined {
  if (value === undefined || value === null) return undefined;
  return (Array.isArray(value) ? value : [value]).map(String);
}

function readMeta(file: string): BlogPostMeta {
  const raw = fs.readFileSync(path.join(BLOG_DIR, file), "utf-8");
  const { data } = matter(raw);

  return {
    slug: data.slug,
    title: data.title,
    description: data.description,
    date: data.date,
    updated: toDateString(data.updated),
    relatedCalculator: data.relatedCalculator,
    related: toSlugList(data.related),
  };
}

// Sayfa zaten frontmatter'daki title'ı büyük bir <h1> olarak gösterir; içerik
// aynı başlığı tekrarlayan bir "# Başlık" satırıyla başlıyorsa bunu kırpar.
function stripLeadingH1(content: string): string {
  const trimmed = content.trimStart();
  const match = trimmed.match(/^#\s+[^\n]+\n?/);
  return match ? trimmed.slice(match[0].length).trimStart() : content;
}

function readPost(file: string): BlogPost {
  const raw = fs.readFileSync(path.join(BLOG_DIR, file), "utf-8");
  const { data, content } = matter(raw);

  return {
    slug: data.slug,
    title: data.title,
    description: data.description,
    date: data.date,
    updated: toDateString(data.updated),
    relatedCalculator: data.relatedCalculator,
    related: toSlugList(data.related),
    content: stripLeadingH1(content),
  };
}

// Yazıları tarihe göre yeniden eskiye sıralı döner.
export function getAllPosts(): BlogPostMeta[] {
  return getMarkdownFiles()
    .map(readMeta)
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getPostBySlug(slug: string): BlogPost | null {
  const post = getMarkdownFiles()
    .map(readPost)
    .find((p) => p.slug === slug);
  return post ?? null;
}
