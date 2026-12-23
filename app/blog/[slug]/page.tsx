import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import BlogDetailPage from "@/components/pages/BlogDetailPage";
import { relatedPosts } from "@/lib/blog/related";
import { JsonLd } from "@/components/seo/JsonLd";
import { blogData } from "@/components/data/blogContent";
import { blogRedirects } from "@/components/data/blogRedirects";
import { blogDisplayDateToIso } from "@/lib/seo/blog-dates";
import { blogFaqJsonLd, blogHowToJsonLd, blogPostingJsonLd, breadcrumbJsonLd } from "@/lib/seo/schema";
import { DEFAULT_OG_IMAGE, SITE_URL } from "@/lib/seo/site";
import { resolveBlogCta } from "@/lib/blog/info-only";

/** Redirect targets are blog slugs, or absolute site paths when they start with "/". */
function redirectPath(target: string): string {
  return target.startsWith("/") ? target : `/blog/${target}/`;
}

export function generateStaticParams() {
  const slugs = new Set([...Object.keys(blogData), ...Object.keys(blogRedirects)]);
  return [...slugs].map((slug) => ({ slug }));
}

type Props = { params: Promise<{ slug: string }> };

const blogKeywords =
  "visit visa documentation, visa application support, visa guides pakistan";

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;

  const target = blogRedirects[slug];
  if (target) {
    const url = `${SITE_URL}${redirectPath(target)}`;
    return {
      title: "Redirecting…",
      robots: { index: false, follow: true },
      alternates: { canonical: url },
    };
  }

  const blog = blogData[slug];
  if (!blog) {
    return {
      title: "Article not found",
      robots: { index: false, follow: true },
    };
  }

  const url = `${SITE_URL}/blog/${slug}/`;
  const publishedIso = blog.date ? blogDisplayDateToIso(blog.date) : undefined;
  const postKeywords: string[] | undefined = blog.keywords;

  return {
    // The layout adds " | Travelaxis"; skip it when the result would pass ~65 characters (Google cuts long titles).
    title: blog.metaTitle.length > 52 ? { absolute: blog.metaTitle } : blog.metaTitle,
    description: blog.metaDescription,
    keywords: postKeywords ?? blogKeywords.split(", ").map((k) => k.trim()),
    alternates: {
      canonical: url,
    },
    openGraph: {
      type: "article",
      title: blog.metaTitle,
      description: blog.metaDescription,
      url,
      images: [blog.image ? { url: blog.image } : DEFAULT_OG_IMAGE],
      publishedTime: publishedIso,
      modifiedTime: blog.dateModifiedIso ?? publishedIso,
      section: blog.category,
      ...(postKeywords ? { tags: postKeywords } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: blog.metaTitle,
      description: blog.metaDescription,
      images: [blog.image ?? DEFAULT_OG_IMAGE.url],
    },
  };
}

export default async function Page({ params }: Props) {
  const { slug } = await params;

  const target = blogRedirects[slug];
  if (target) {
    const targetPath = redirectPath(target);
    return (
      <>
        <meta httpEquiv="refresh" content={`0; url=${targetPath}`} />
        <section className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
          <p className="text-[#4B5B70]">
            {target.startsWith("/") ? "This guide has been retired." : "This guide has moved."}{" "}
            <Link href={targetPath} className="font-semibold underline-offset-2 hover:underline" style={{ color: "var(--teal-800)" }}>
              Continue to the current page
            </Link>
            .
          </p>
        </section>
      </>
    );
  }

  const blog = blogData[slug];
  if (!blog) {
    notFound();
  }

  const faqSchema = blogFaqJsonLd(blog);
  const howToSchema = blogHowToJsonLd(blog);

  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Blog", path: "/blog" },
            { name: blog.title, path: `/blog/${slug}` },
          ]),
          blogPostingJsonLd(slug, blog),
          ...(faqSchema ? [faqSchema] : []),
          ...(howToSchema ? [howToSchema] : []),
        ]}
      />
      <BlogDetailPage
        blog={{ ...blog, cta: resolveBlogCta(slug, blog) }}
        related={relatedPosts(slug, JSON.stringify(blog.content))}
      />
    </>
  );
}
