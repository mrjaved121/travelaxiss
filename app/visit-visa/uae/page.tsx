import type { Metadata } from "next";
import VisitVisaUaePage from "@/components/pages/VisitVisaUaePage";
import VisitVisaGuide from "@/components/VisitVisaGuide";
import { uaeVisitVisaFromPakistanFaqs } from "@/components/data/uaeVisitVisaFromPakistanFaqs";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd, serviceJsonLd, pakistanOfficeJsonLd } from "@/lib/seo/schema";
import { DEFAULT_OG_IMAGE, SITE_URL } from "@/lib/seo/site";

export const metadata: Metadata = {
  title: { absolute: "Dubai Visit Visa from Pakistan – Price, Documents & Apply" },
  description:
    "Dubai visa for Pakistani applicants: what the visit visa price is made of, requirements, sponsor routes and how to apply — from our Lahore & Dubai offices.",
  keywords: [
    "uae visit visa from pakistan",
    "dubai visit visa from pakistan",
    "dubai visit visa price in pakistan",
    "dubai visa for pakistani",
    "dubai visa from pakistan",
    "dubai visa fee for pakistani",
    "uae visit visa requirements from pakistan",
    "how to apply dubai visit visa from pakistan",
    "visit visa consultants in lahore",
  ],
  alternates: {
    canonical: `${SITE_URL}/visit-visa/uae/`,
  },
  openGraph: {
    url: `${SITE_URL}/visit-visa/uae/`,
    title: "Dubai Visit Visa from Pakistan | Travelaxis",
    description:
      "Requirements, sponsor routes, and document preparation for Dubai/UAE visit visa applicants in Pakistan.",
    images: [DEFAULT_OG_IMAGE],
  },
};

export default function Page() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Visit Visa Services", path: "/visit-visa" },
            { name: "Middle East", path: "/visit-visa/middle-east" },
            { name: "UAE Visit Visa", path: "/visit-visa/uae" },
          ]),
          serviceJsonLd({
            name: "Dubai/UAE Visit Visa Documentation from Pakistan",
            description:
              "Document preparation and application support for Pakistani nationals applying for a Dubai/UAE visit visa, including sponsor-route guidance and financial-proof review.",
            path: "/visit-visa/uae",
            serviceType: "Visit visa documentation consultancy",
          }),
          pakistanOfficeJsonLd,
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: uaeVisitVisaFromPakistanFaqs.map((faq) => ({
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
      <VisitVisaUaePage guide={<VisitVisaGuide guideKey="uae" faqSchema={false} />} />
    </>
  );
}
