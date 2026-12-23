import type { Metadata } from "next";
import StudyVisaUkPage from "@/components/pages/StudyVisaUkPage";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd } from "@/lib/seo/schema";
import { DEFAULT_OG_IMAGE, SITE_URL } from "@/lib/seo/site";

export const metadata: Metadata = {
  title: "UK Study Visa from Pakistan – Requirements & Apply",
  description:
    "UK study visa from Pakistan: CAS, financial evidence, documents, how to apply online with UKVI and what to check first. Free guide for students.",
  keywords: [
    "uk study visa from pakistan",
    "uk student visa requirements",
    "uk cas visa pakistan",
  ],
  alternates: {
    canonical: `${SITE_URL}/study-visa/uk/`,
  },
  openGraph: {
    url: `${SITE_URL}/study-visa/uk/`,
    title: "UK Study Visa from Pakistan | Travelaxis",
    description: "UK Student Visa requirements for applicants from Pakistan.",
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
            { name: "UK Study Visa", path: "/study-visa/uk" },
          ]),
        ]}
      />
      <StudyVisaUkPage />
    </>
  );
}
