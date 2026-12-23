import type { Metadata } from "next";
import StudyVisaGermanyPage from "@/components/pages/StudyVisaGermanyPage";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd } from "@/lib/seo/schema";
import { DEFAULT_OG_IMAGE, SITE_URL } from "@/lib/seo/site";

export const metadata: Metadata = {
  title: "Germany Study Visa from Pakistan: Requirements",
  description:
    "Germany study and Ausbildung visa from Pakistan: admission letter, proof of funds, documents and where to apply. Free information guide for students.",
  keywords: [
    "germany study visa from pakistan",
    "germany student visa requirements",
    "ausbildung visa pakistan",
  ],
  alternates: {
    canonical: `${SITE_URL}/study-visa/germany/`,
  },
  openGraph: {
    url: `${SITE_URL}/study-visa/germany/`,
    title: "Germany Study Visa from Pakistan | Travelaxis",
    description: "Germany Student/Ausbildung visa requirements for applicants from Pakistan.",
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
            { name: "Germany Study Visa", path: "/study-visa/germany" },
          ]),
        ]}
      />
      <StudyVisaGermanyPage />
    </>
  );
}
