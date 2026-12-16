import type { Metadata } from "next";
import LahoreOfficePage, { lahoreFaqs } from "@/components/pages/LahoreOfficePage";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd, pakistanOfficeJsonLd } from "@/lib/seo/schema";
import { DEFAULT_OG_IMAGE, SITE_URL } from "@/lib/seo/site";

const description =
  "Visit visa consultant in DHA Phase 8, Lahore: help with Dubai, UK, USA, Schengen and Australia visit visa documents. Visits by appointment.";

export const metadata: Metadata = {
  title: "Visa Consultant in Lahore – Dubai, UK & Schengen Visit Visas",
  description,
  keywords: [
    "visa consultant in lahore",
    "dubai visa consultant in lahore",
    "visit visa consultant lahore",
    "visa agent dha lahore",
    "uk visit visa help lahore",
    "schengen visa consultant lahore",
  ],
  alternates: {
    canonical: `${SITE_URL}/lahore/`,
  },
  openGraph: {
    url: `${SITE_URL}/lahore/`,
    title: "Visa Consultant in Lahore | Travelaxis",
    description,
    images: [DEFAULT_OG_IMAGE],
  },
};

export default function Page() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([{ name: "Lahore Office", path: "/lahore" }]),
          {
            ...pakistanOfficeJsonLd,
            name: "Travelaxis — Lahore Office",
            url: `${SITE_URL}/lahore/`,
            openingHoursSpecification: [
              {
                "@type": "OpeningHoursSpecification",
                dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
                opens: "09:00",
                closes: "18:00",
              },
              {
                "@type": "OpeningHoursSpecification",
                dayOfWeek: "Saturday",
                opens: "10:00",
                closes: "14:00",
              },
            ],
          },
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: lahoreFaqs.map((f) => ({
              "@type": "Question",
              name: f.question,
              acceptedAnswer: { "@type": "Answer", text: f.answer },
            })),
          },
        ]}
      />
      <LahoreOfficePage />
    </>
  );
}
