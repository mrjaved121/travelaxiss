import type { Metadata } from "next";
import StudyVisaAustraliaPage from "@/components/pages/StudyVisaAustraliaPage";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd } from "@/lib/seo/schema";
import { DEFAULT_OG_IMAGE, SITE_URL } from "@/lib/seo/site";

export const metadata: Metadata = {
  title: "Australia Student Visa from Pakistan: Documents",
  description:
    "Australia student visa (subclass 500) from Pakistan: CoE, the Genuine Student requirement, funds, OSHC and documents. Free information guide for students.",
  keywords: [
    "australia student visa from pakistan",
    "subclass 500 visa requirements",
    "australia study visa pakistan",
  ],
  alternates: {
    canonical: `${SITE_URL}/study-visa/australia/`,
  },
  openGraph: {
    url: `${SITE_URL}/study-visa/australia/`,
    title: "Australia Student Visa from Pakistan | Travelaxis",
    description: "Australia Subclass 500 Student Visa requirements for applicants from Pakistan.",
    images: [DEFAULT_OG_IMAGE],
  },
};

export default function Page() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Study Visa Guides", path: "/services/study-visa" },
            { name: "Australia Study Visa", path: "/study-visa/australia" },
          ]),
        ]}
      />
      <StudyVisaAustraliaPage />
    </>
  );
}
