import type { Metadata } from "next";
import FAQPage from "@/components/pages/FAQPage";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd, faqPageJsonLd } from "@/lib/seo/schema";
import { DEFAULT_OG_IMAGE, SITE_URL } from "@/lib/seo/site";

export const metadata: Metadata = {
  title: "FAQ: Visit Visa Documentation Support",
  description:
    "Answers about our visit visa documentation support for Dubai, the UK, USA, Schengen, Australia and Canada: what we do, fees, timing and approval.",
  keywords: [
    "visa documentation FAQ",
    "dubai visit visa questions",
    "visa consultancy FAQ",
  ],
  alternates: {
    canonical: `${SITE_URL}/faq/`,
  },
  openGraph: {
    title: "FAQ | Visit Visa Documentation",
    description:
      "Answers to common questions about visit visa documentation support.",
    url: `${SITE_URL}/faq/`,
    images: [DEFAULT_OG_IMAGE],
  },
};

export default function Page() {
  return (
    <>
      <JsonLd data={[breadcrumbJsonLd([{ name: "FAQ", path: "/faq" }]), faqPageJsonLd()]} />
      <FAQPage />
    </>
  );
}
