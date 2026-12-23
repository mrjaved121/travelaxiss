import { ARTICLE_REVIEWER, DEFAULT_OG_IMAGE, SITE_BUSINESS, SITE_URL } from "./site";
import { blogDisplayDateToIso } from "./blog-dates";
import { faqItems } from "@/lib/data/faqs";
import { blogPostSummaries } from "@/components/data/blogIndex";
import { testimonials } from "@/components/data/testimonials";

/**
 * Built only from real entries in components/data/testimonials.ts — never fabricated.
 * When that array is empty (the default), both fields are omitted entirely rather
 * than emitting a zero/placeholder rating, since a ProfessionalService with no
 * aggregateRating is valid and honest; one with fake ratings is a spam-policy risk.
 */
const realReviews =
  testimonials.length > 0
    ? {
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: (
            testimonials.reduce((sum, t) => sum + t.rating, 0) / testimonials.length
          ).toFixed(1),
          reviewCount: testimonials.length,
        },
        review: testimonials.map((t) => ({
          "@type": "Review",
          author: { "@type": "Person", name: t.name },
          reviewRating: { "@type": "Rating", ratingValue: t.rating, bestRating: 5 },
          reviewBody: t.quote,
          datePublished: t.date,
        })),
      }
    : {};

export const professionalServiceJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": `${SITE_URL}/#organization`,
  name: "Travelaxis",
  description:
    "Visit visa documentation and application support for applicants in Pakistan and the UAE, for destinations worldwide",
  url: SITE_URL,
  logo: `${SITE_URL}/travelaxis-logo.png`,
  image: `${SITE_URL}/travelaxis-logo.png`,
  telephone: "+971589867555",
  email: "info@travelaxis.me",
  address: {
    "@type": "PostalAddress",
    ...(SITE_BUSINESS.addresses?.dubai ?? {
      streetAddress: "Al Qusais",
      addressLocality: "Dubai",
      addressCountry: "AE",
    }),
  },
  ...(SITE_BUSINESS.licenceNumber?.trim()
    ? {
        identifier: {
          "@type": "PropertyValue",
          propertyID: SITE_BUSINESS.licenceAuthority?.trim() || "Trade licence",
          value: SITE_BUSINESS.licenceNumber.trim(),
        },
      }
    : {}),
  areaServed: [
    { "@type": "Country", name: "United Arab Emirates" },
    { "@type": "Country", name: "Pakistan" },
  ],
  priceRange: "$$",
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "09:00",
      closes: "18:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Saturday"],
      opens: "10:00",
      closes: "14:00",
    },
  ],
  ...realReviews,
};

/**
 * Pakistan office as a branch LocalBusiness, linked to the main Dubai
 * ProfessionalService via parentOrganization. No separate PK phone line exists yet —
 * reuses the same UAE contact number rather than inventing a +92 one.
 */
export const pakistanOfficeJsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${SITE_URL}/#pakistan-office`,
  name: "Travelaxis — Pakistan Office",
  parentOrganization: {
    "@type": "ProfessionalService",
    "@id": `${SITE_URL}/#organization`,
    name: "Travelaxis",
  },
  telephone: "+971589867555",
  email: "info@travelaxis.me",
  address: {
    "@type": "PostalAddress",
    ...(SITE_BUSINESS.addresses?.lahore ?? {
      streetAddress: "DHA Phase 8",
      addressLocality: "Lahore",
      addressCountry: "PK",
    }),
  },
  areaServed: {
    "@type": "Country",
    name: "Pakistan",
  },
};

/** Reusable breadcrumb trail for any non-home page. `path` should include a leading slash, e.g. "/visit-visa/uae". */
export function breadcrumbJsonLd(
  trail: { name: string; path: string }[],
) {
  const items = [{ name: "Home", path: "/" }, ...trail];
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.path === "/" ? `${SITE_URL}/` : `${SITE_URL}${item.path}/`,
    })),
  };
}

/** schema.org/Service for a specific service sub-page (e.g. a visit visa page). */
export function serviceJsonLd({
  name,
  description,
  path,
  serviceType,
}: {
  name: string;
  description: string;
  path: string;
  serviceType: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    serviceType,
    url: `${SITE_URL}${path}/`,
    areaServed: [
      { "@type": "Country", name: "United Arab Emirates" },
      { "@type": "Country", name: "Pakistan" },
    ],
    provider: {
      "@type": "ProfessionalService",
      "@id": `${SITE_URL}/#organization`,
      name: "Travelaxis",
    },
  };
}

export function faqPageJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

type BlogEntry = {
  title: string;
  metaDescription: string;
  /** Falls back to DEFAULT_OG_IMAGE when a post has no dedicated image. */
  image?: string;
  /** Display date from blog data, e.g. "April 9, 2026" */
  date?: string;
  /** Optional ISO yyyy-MM-dd when content was revised; defaults to published date */
  dateModifiedIso?: string;
  /** Blog category, emitted as `articleSection`. */
  category?: string;
  /** Optional per-post target keywords, emitted as `keywords`. */
  keywords?: string[];
};

export function blogListingJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Travelaxis Blog",
    description:
      "Guides on visit visas, plus free general information on study, work and UAE residence rules.",
    numberOfItems: blogPostSummaries.length,
    itemListElement: blogPostSummaries.map((post, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: post.title,
      url: `${SITE_URL}/blog/${post.id}/`,
    })),
  };
}

/** Strips `[label](url)` markdown-link syntax down to plain `label` text, for schema fields that must read as plain prose. */
function stripMarkdownLinks(text: string): string {
  return text.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");
}

/** FAQPage schema for a blog post's own embedded FAQ section(s), if any. Returns null when the post has no FAQs. */
export function blogFaqJsonLd(blog: {
  content?: { sections?: { faqs?: { question: string; answer: string }[] }[] };
}) {
  const faqs = (blog.content?.sections ?? []).flatMap(
    (section) => section.faqs ?? [],
  );
  if (faqs.length === 0) return null;

  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: stripMarkdownLinks(faq.question),
      acceptedAnswer: {
        "@type": "Answer",
        text: stripMarkdownLinks(faq.answer),
      },
    })),
  };
}

/**
 * HowTo schema for a blog post's step-by-step section, detected from the
 * "Step N: ..." subsection title pattern our guides consistently use.
 * Returns null when no section matches — never forces a partial/loose fit.
 */
export function blogHowToJsonLd(blog: {
  title: string;
  content?: {
    sections?: {
      heading?: string;
      subsections?: { title?: string; content?: string }[];
    }[];
  };
}) {
  const stepPattern = /^Step\s+\d+\s*:\s*/i;

  const stepSection = (blog.content?.sections ?? []).find((section) =>
    (section.subsections ?? []).length >= 2 &&
    (section.subsections ?? []).every((sub) => stepPattern.test(sub.title ?? "")),
  );

  if (!stepSection) return null;

  const steps = (stepSection.subsections ?? [])
    .filter((sub) => sub.title && sub.content)
    .map((sub) => ({
      "@type": "HowToStep",
      name: sub.title!.replace(stepPattern, ""),
      text: stripMarkdownLinks(sub.content!),
    }));

  if (steps.length < 2) return null;

  return {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: stepSection.heading || blog.title,
    step: steps,
  };
}

export function blogPostingJsonLd(slug: string, blog: BlogEntry) {
  const datePublished = blog.date
    ? blogDisplayDateToIso(blog.date)
    : blogDisplayDateToIso("April 9, 2026");
  const dateModified =
    blog.dateModifiedIso && /^\d{4}-\d{2}-\d{2}$/.test(blog.dateModifiedIso)
      ? blog.dateModifiedIso
      : datePublished;

  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: blog.title,
    description: blog.metaDescription,
    image: blog.image ?? DEFAULT_OG_IMAGE.url,
    inLanguage: "en",
    ...(blog.category ? { articleSection: blog.category } : {}),
    ...(blog.keywords?.length ? { keywords: blog.keywords.join(", ") } : {}),
    datePublished,
    dateModified,
    // Person author only once a real reviewer is set in SITE_BUSINESS (lib/seo/site.ts).
    author: ARTICLE_REVIEWER
      ? {
          "@type": "Person",
          name: ARTICLE_REVIEWER.name,
          ...(ARTICLE_REVIEWER.jobTitle ? { jobTitle: ARTICLE_REVIEWER.jobTitle } : {}),
          ...(ARTICLE_REVIEWER.url ? { url: ARTICLE_REVIEWER.url } : {}),
          worksFor: { "@type": "Organization", "@id": `${SITE_URL}/#organization`, name: "Travelaxis" },
        }
      : {
          "@type": "Organization",
          "@id": `${SITE_URL}/#organization`,
          name: "Travelaxis",
          url: SITE_URL,
        },
    publisher: {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: "Travelaxis",
      logo: { "@type": "ImageObject", url: `${SITE_URL}/travelaxis-logo.png` },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${SITE_URL}/blog/${slug}/`,
    },
  };
}
