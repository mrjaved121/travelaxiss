import type { Metadata } from "next";
import StudyVisaPage from "@/components/pages/StudyVisaPage";
import { studyVisaFaqs } from "@/components/data/studyVisaFaqs";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd } from "@/lib/seo/schema";
import { DEFAULT_OG_IMAGE, SITE_URL } from "@/lib/seo/site";

export const metadata: Metadata = {
  title: "Study Visa Guides: UK, USA, Canada, Australia",
  description:
    "Free study visa guides for applicants from Pakistan: what the UK, USA, Canada, Australia and Germany ask for, and the official page where you apply.",
  keywords: [
    "study visa documentation",
    "student visa documents pakistan",
    "uk study visa from pakistan",
    "canada study permit from pakistan",
    "australia student visa from pakistan",
    "germany student visa from pakistan",
    "china student visa from pakistan",
    "europe student visa from pakistan",
  ],
  alternates: {
    canonical: `${SITE_URL}/services/study-visa/`,
  },
  openGraph: {
    url: `${SITE_URL}/services/study-visa/`,
    title: "Study Visa Guides | Travelaxis",
    description:
      "Free information for students heading to the UK, USA, Australia, Germany, other European countries, and China.",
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
            { name: "Study Visa", path: "/services/study-visa" },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: studyVisaFaqs.map((faq) => ({
              "@type": "Question",
              name: faq.q,
              acceptedAnswer: {
                "@type": "Answer",
                text: faq.a,
              },
            })),
          },
        ]}
      />
      <StudyVisaPage />
    </>
  );
}
