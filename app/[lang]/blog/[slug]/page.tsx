import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import { ChevronDown } from "lucide-react";

import { cmsPageMetadata, type PageSource } from "@/components/sections/cms-page";
import { Sections } from "@/components/sections/sections";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { Container } from "@/components/ui/section";
import { intlLocales, isLang, type Lang } from "@/i18n/config";
import { fill, getMessages } from "@/i18n/messages";
import { plural } from "@/i18n/plural";
import { prepareArticle, splitArticle, type TocEntry } from "@/lib/blog/article";
import { absoluteUrl } from "@/lib/fleet/seo";
import { blogHref, findBlogRoute, getBlogPost, listBlogRoutes, type BlogPost, type BlogPostCard } from "@/lib/strapi";

type Props = PageProps<"/[lang]/blog/[slug]">;

/**
 * One blog post at the old site's URL, `/pl/blog/{slug}`. The list itself,
 * `/pl/blog`, is a CMS page (`app/[lang]/[...slug]`). A post has the car
 * page's frame: its header, cover and text in the main column, the newest posts
 * and the table of contents in the side one. From the first section that needs
 * the page's width (cars, cards…) on, its `sections` render like a CMS page's.
 * A post missing in `lang` is shown with the English text at its English slug,
 * `noindex` with an English canonical (`lib/strapi/modules/blog.ts`).
 */

/** Allowed to block: an unknown slug answers 404 and a wrongly cased one a 308 before rendering. */
export const instant = false;

export async function generateStaticParams({ params }: { params: { lang: string } }) {
  const routes = isLang(params.lang) ? await listBlogRoutes(params.lang) : [];
  const slugs = routes.map((route) => ({ slug: route.segments[0] }));
  // Cache Components refuses an empty list; this slug is not a valid uid, so it answers 404.
  return slugs.length > 0 ? slugs : [{ slug: "_" }];
}

const BLOG: PageSource = {
  listRoutes: listBlogRoutes,
  getPage: async (lang, documentId) => (await getBlogPost(lang, documentId))?.page ?? null,
  href: (lang, segments) => blogHref(lang, segments[0]),
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, slug } = await params;
  if (!isLang(lang)) {
    return {};
  }
  const found = await resolve(lang, slug);
  if (!found) {
    return {};
  }
  const metadata = await cmsPageMetadata(lang, found.route, found.post.page, BLOG);
  const { card } = found.post;
  return {
    ...metadata,
    description: metadata.description ?? card.excerpt ?? undefined,
    openGraph: {
      ...metadata.openGraph,
      type: "article",
      ...(card.publishedAt ? { publishedTime: card.publishedAt } : {}),
      ...(found.post.updatedAt ? { modifiedTime: found.post.updatedAt } : {}),
    },
  };
}

export default async function BlogPostRoute({ params }: Props) {
  const { lang, slug } = await params;
  if (!isLang(lang)) {
    notFound();
  }
  const found = await resolve(lang, slug);
  if (!found) {
    notFound();
  }
  const canonical = blogHref(lang, found.route.segments[0]);
  if (canonical !== blogHref(lang, decodeURIComponent(slug))) {
    permanentRedirect(canonical);
  }
  const { page, card, related } = found.post;
  const t = getMessages(lang);
  const date = card.publishedAt ? new Date(card.publishedAt) : null;
  const article = prepareArticle(page.sections);
  const { column, below } = splitArticle(article.sections);
  const toc = article.toc.length > 1 ? article.toc : [];
  return (
    <main className="flex flex-1 flex-col bg-surface">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData(lang, found.post, canonical)).replace(/</g, "\\u003c") }} />
      {/* The car page's frame: the breadcrumb at the page's left edge, the content and a side column. */}
      <Container className="grid gap-6 py-6 lg:grid-cols-[minmax(0,1fr)_20rem] lg:py-10">
        <article className="flex min-w-0 flex-col gap-6">
          <Breadcrumbs
            oneLine
            label={t.fleet.breadcrumbLabel}
            items={[
              { href: `/${lang}`, label: t.layout.breadcrumbHome },
              { href: `/${lang}/blog`, label: t.blocks.blogBreadcrumb },
              { href: canonical, label: page.title },
            ]}
          />
          <header className="flex flex-col gap-3">
            <h1 className="text-title text-balance text-blue-dark">{page.title}</h1>
            <p className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-muted-dark">
              {date ? (
                <>
                  <time dateTime={card.publishedAt ?? undefined}>{formatDate(lang, date)}</time>
                  <span aria-hidden>·</span>
                </>
              ) : null}
              <span>{fill(plural(lang, article.minutes, t.blocks.readingTime), { count: String(article.minutes) })}</span>
            </p>
            {card.excerpt ? <p className="text-lead text-pretty text-blue-dark/80">{card.excerpt}</p> : null}
          </header>
          {card.image ? (
            <Image
              src={card.image.url}
              alt={card.image.alt}
              width={card.image.width ?? 1200}
              height={card.image.height ?? 675}
              sizes="(min-width: 1024px) min(96vw - 360px, 936px), (min-width: 640px) calc(96vw - 16px), calc(100vw - 32px)"
              priority
              className="aspect-[16/9] w-full rounded-card object-cover"
            />
          ) : null}
          {toc.length > 0 ? (
            <details className="group rounded-card bg-white ring-1 ring-line lg:hidden">
              <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 px-4 font-semibold text-blue-dark outline-none focus-visible:ring-2 focus-visible:ring-blue-medium [&::-webkit-details-marker]:hidden">
                {fill(t.blocks.toc, { count: String(toc.length) })}
                <ChevronDown className="size-5 text-blue-medium transition-transform group-open:rotate-180 motion-reduce:transition-none" aria-hidden />
              </summary>
              <TocList toc={toc} className="border-t border-line p-2" />
            </details>
          ) : null}
          {column.length > 0 ? (
            // One white panel, as the car page's. Inside it the sections drop the page gutter and keep a smaller rhythm and titles.
            <div className="overflow-clip rounded-card bg-white px-4 py-2 ring-1 ring-line [--spacing-gutter:0px] [--spacing-section-sm:0.75rem] [--spacing-section:1.25rem] [--text-title:var(--text-subtitle)] sm:px-8 sm:py-4">
              <Sections sections={column} lang={lang} title={page.title} pickupId={null} titled headingTop={article.headingTop} />
            </div>
          ) : null}
        </article>

        <aside className="flex min-w-0 flex-col gap-6">
          {related.length > 0 ? <RelatedPosts lang={lang} posts={related} title={t.blocks.relatedPosts} /> : null}
          {toc.length > 0 ? (
            // Follows the reader under the site header; long lists scroll inside.
            <nav
              aria-label={fill(t.blocks.toc, { count: String(toc.length) })}
              className="hidden max-h-[calc(100dvh-var(--site-header,5rem)-2rem)] flex-col gap-2 overflow-y-auto rounded-card bg-white p-3 ring-1 ring-line lg:sticky lg:top-[calc(var(--site-header,5rem)+1rem)] lg:flex lg:transition-[top] lg:duration-300 lg:ease-in-out motion-reduce:transition-none"
            >
              <p className="px-2 pt-2 text-lg font-semibold text-blue-dark">{fill(t.blocks.toc, { count: String(toc.length) })}</p>
              <TocList toc={toc} />
            </nav>
          ) : null}
        </aside>
      </Container>
      {below.length > 0 ? <Sections sections={below} lang={lang} title={page.title} pickupId={null} titled headingTop={article.headingTop} /> : null}
    </main>
  );
}

const formatDate = (lang: Lang, date: Date) => new Intl.DateTimeFormat(intlLocales[lang], { day: "numeric", month: "long", year: "numeric" }).format(date);

function TocList({ toc, className = "" }: { toc: TocEntry[]; className?: string }) {
  return (
    <ol className={`flex flex-col ${className}`}>
      {toc.map((entry) => (
        <li key={entry.id}>
          <a
            href={`#${entry.id}`}
            className="flex min-h-10 items-center rounded-lg px-2 py-1.5 text-sm font-medium text-blue-dark outline-none transition-colors hover:bg-tint focus-visible:ring-2 focus-visible:ring-blue-medium motion-reduce:transition-none"
          >
            {entry.text}
          </a>
        </li>
      ))}
    </ol>
  );
}

/** The newest posts beside the article (under it on phones): small photo, title, date. */
function RelatedPosts({ lang, posts, title }: { lang: Lang; posts: BlogPostCard[]; title: string }) {
  return (
    <section aria-labelledby="related-posts" className="flex flex-col gap-2 rounded-card bg-white p-3 ring-1 ring-line">
      <h2 id="related-posts" className="px-2 pt-2 text-lg font-semibold text-blue-dark">
        {title}
      </h2>
      <ul className="flex flex-col">
        {posts.map((post) => (
          <li key={post.id}>
            <Link
              href={post.href}
              className="flex items-center gap-3 rounded-lg p-2 outline-none transition-colors hover:bg-tint focus-visible:ring-2 focus-visible:ring-blue-medium motion-reduce:transition-none"
            >
              {post.image ? (
                <Image src={post.image.url} alt="" width={post.image.width ?? 640} height={post.image.height ?? 360} sizes="96px" className="h-16 w-24 shrink-0 rounded-lg object-cover" />
              ) : null}
              <span className="flex min-w-0 flex-col gap-1">
                <span className="line-clamp-3 text-sm font-semibold text-blue-dark">{post.title}</span>
                {post.publishedAt ? (
                  <time dateTime={post.publishedAt} className="text-xs text-muted-dark">
                    {formatDate(lang, new Date(post.publishedAt))}
                  </time>
                ) : null}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

async function resolve(lang: Lang, slug: string) {
  const route = await findBlogRoute(lang, slug);
  if (!route) {
    return null;
  }
  const post = await getBlogPost(lang, route.documentId);
  return post ? { route, post } : null;
}

/** `BlogPosting` for search engines: the post's text language, dates and cover. */
function structuredData(lang: Lang, post: BlogPost, href: string) {
  const { page, card, updatedAt } = post;
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: page.title,
    ...(card.excerpt ? { description: card.excerpt } : {}),
    inLanguage: intlLocales[lang],
    mainEntityOfPage: absoluteUrl(href),
    ...(card.publishedAt ? { datePublished: card.publishedAt } : {}),
    ...(updatedAt ? { dateModified: updatedAt } : {}),
    ...(card.image ? { image: card.image.url } : {}),
    publisher: { "@type": "Organization", name: "MobiCars" },
  };
}
