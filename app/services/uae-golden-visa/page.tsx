import type { Metadata } from "next";
import UaeGoldenVisaPage from "@/components/pages/UaeGoldenVisaPage";
import { goldenVisaFaqs } from "@/components/data/uaeGoldenVisa";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd } from "@/lib/seo/schema";
import { DEFAULT_OG_IMAGE, SITE_URL } from "@/lib/seo/site";

export const metadata: Metadata = {
  title: "UAE Golden Visa from Pakistan: Types & Documents",
  description:
    "Free guide to the UAE Golden Visa for Pakistanis: 5 or 10-year residence, investor, talent, student and humanitarian categories, and the documents.",
  keywords: [
    "uae golden visa from pakistan",
    "golden visa for pakistani",
    "uae golden visa requirements",
    "dubai golden visa pakistan",
  ],
  alternates: {
    canonical: `${SITE_URL}/services/uae-golden-visa/`,
  },
  openGraph: {
    url: `${SITE_URL}/services/uae-golden-visa/`,
    title: "UAE Golden Visa from Pakistan | Travelaxis",
    description: "Free guide to Golden Visa categories, requirements and documents for Pakistani applicants.",
    images: [DEFAULT_OG_IMAGE],
  },
};

export default function Page() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Services", path: "/services" },
            { name: "UAE Golden Visa", path: "/services/uae-golden-visa" },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: goldenVisaFaqs.map((faq) => ({
              "@type": "Question",
              name: faq.q,
              acceptedAnswer: { "@type": "Answer", text: faq.a },
            })),
          },
        ]}
      />
      <UaeGoldenVisaPage />
    </>
  );
}
