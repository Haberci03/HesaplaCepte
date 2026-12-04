import { CALCULATORS, type CalculatorHref } from "./calculators";
import { getAllPosts, type BlogPostMeta } from "./blog";
import type { RelatedItem } from "@/app/components/RelatedContent";

const MAX_RELATED_CALCULATORS = 3;
const MAX_OTHER_POSTS = 3;

// Bir hesaplayıcı sayfası için "İlgili Hesaplayıcılar" bölümünün öğelerini
// üretir: aynı kategorideki diğer hesaplayıcılar (en fazla 3) ve varsa
// frontmatter'ında relatedCalculator bu hesaplayıcıya eşleşen blog yazıları.
export function getRelatedCalculatorItems(
  currentHref: CalculatorHref
): RelatedItem[] {
  const current = CALCULATORS.find((c) => c.href === currentHref);
  if (!current) return [];

  const relatedCalculators: RelatedItem[] = CALCULATORS.filter(
    (c) => c.category === current.category && c.href !== currentHref
  )
    .slice(0, MAX_RELATED_CALCULATORS)
    .map((c) => ({ href: c.href, title: c.label }));

  const relatedPosts: RelatedItem[] = getAllPosts()
    .filter((post) => post.relatedCalculator === currentHref)
    .map((post) => ({
      href: `/blog/${post.slug}`,
      title: post.title,
      description: post.description,
      badge: "Blog Yazısı",
    }));

  return [...relatedCalculators, ...relatedPosts];
}

// Frontmatter'daki related listesini yazılara çevirir. Bilinmeyen slug, yazının
// kendi slug'ı, tekrar ve fazla eleman yoksayılır; her biri build çıktısına
// uyarı olarak yazılır.
function resolveRelated(
  current: BlogPostMeta,
  posts: BlogPostMeta[]
): BlogPostMeta[] {
  const picked: BlogPostMeta[] = [];

  for (const slug of current.related ?? []) {
    const post = posts.find((p) => p.slug === slug);
    let problem: string | undefined;
    if (slug === current.slug) problem = "yazının kendi slug'ı";
    else if (!post) problem = "böyle bir yazı yok";
    else if (picked.includes(post)) problem = "listede tekrar ediyor";
    else if (picked.length >= MAX_OTHER_POSTS)
      problem = `en fazla ${MAX_OTHER_POSTS} yazı gösterilir`;

    if (problem || !post) {
      console.warn(
        `[related] ${current.slug}: "${slug}" yoksayıldı (${problem}).`
      );
      continue;
    }
    picked.push(post);
  }

  return picked;
}

// Bir blog yazısı için "Diğer Yazılar" bölümünün öğelerini üretir: önce
// frontmatter'daki related listesi (yazıldığı sırayla), kalan yerler bu yazı
// hariç en yeni tarihli yazılarla doldurulur (aynı tarihte slug alfabetik).
export function getOtherBlogPostItems(currentSlug: string): RelatedItem[] {
  const posts = getAllPosts();
  const current = posts.find((p) => p.slug === currentSlug);
  const picked = current ? resolveRelated(current, posts) : [];

  const newest = posts
    .filter((post) => post.slug !== currentSlug && !picked.includes(post))
    .sort(
      (a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug)
    );

  return [...picked, ...newest]
    .slice(0, MAX_OTHER_POSTS)
    .map((post) => ({
      href: `/blog/${post.slug}`,
      title: post.title,
      description: post.description,
    }));
}
