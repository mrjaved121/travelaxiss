import type { Metadata } from "next";
import StudyVisaUsaPage from "@/components/pages/StudyVisaUsaPage";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd } from "@/lib/seo/schema";
import { DEFAULT_OG_IMAGE, SITE_URL } from "@/lib/seo/site";

export const metadata: Metadata = {
  title: "USA F1 Student Visa from Pakistan: Requirements",
  description:
    "USA F1 student visa from Pakistan: Form I-20, SEVIS fee, DS-160, financial documents and the Embassy interview explained. Free guide for students.",
  keywords: [
    "usa student visa from pakistan",
    "f1 visa from pakistan",
    "us study visa requirements",
  ],
  alternates: {
    canonical: `${SITE_URL}/study-visa/usa/`,
  },
  openGraph: {
    url: `${SITE_URL}/study-visa/usa/`,
    title: "USA F1 Student Visa from Pakistan | Travelaxis",
    description: "USA F1 Student Visa requirements for applicants from Pakistan.",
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
            { name: "USA Study Visa", path: "/study-visa/usa" },
          ]),
        ]}
      />
      <StudyVisaUsaPage />
    </>
  );
}
