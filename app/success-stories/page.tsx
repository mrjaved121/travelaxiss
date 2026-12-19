import type { Metadata } from "next";
import SuccessStoriesPage from "@/components/pages/SuccessStoriesPage";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd, professionalServiceJsonLd } from "@/lib/seo/schema";
import { DEFAULT_OG_IMAGE, SITE_URL } from "@/lib/seo/site";
import { testimonials } from "@/components/data/testimonials";

export const metadata: Metadata = {
  title: "Success Stories",
  description:
    "Genuine client stories from people Travelaxis has helped with visit and study visa documentation.",
  alternates: {
    canonical: `${SITE_URL}/success-stories/`,
  },
  // No real client stories yet: keep the page out of search until testimonials are added.
  ...(testimonials.length === 0 ? { robots: { index: false, follow: true } } : {}),
  openGraph: {
    title: "Success Stories | Travelaxis",
    description:
      "Genuine client stories from people Travelaxis has helped with visit and study visa documentation.",
    url: `${SITE_URL}/success-stories/`,
    images: [DEFAULT_OG_IMAGE],
  },
};

export default function Page() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([{ name: "Success Stories", path: "/success-stories" }]),
          professionalServiceJsonLd,
        ]}
      />
      <SuccessStoriesPage />
    </>
  );
}
