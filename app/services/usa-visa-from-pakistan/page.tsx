import type { Metadata } from "next";
import UsaVisaFromPakistanPage from "@/components/pages/UsaVisaFromPakistanPage";
import VisitVisaGuide from "@/components/VisitVisaGuide";
import { usaVisaFaqs } from "@/components/data/usaVisaFaqs";
import { JsonLd } from "@/components/seo/JsonLd";
import { getVisitVisaGuide } from "@/lib/data/visit-visa-guides";
import { breadcrumbJsonLd, serviceJsonLd } from "@/lib/seo/schema";
import { DEFAULT_OG_IMAGE, SITE_URL } from "@/lib/seo/site";

const serviceGuide = getVisitVisaGuide("service-usa");
const serviceTitle = serviceGuide?.metaTitle ?? "USA Visa from Pakistan – B1/B2 Visitor & F1 Student Routes";

export const metadata: Metadata = {
  title: serviceGuide?.metaTitle && serviceTitle.length > 52 ? { absolute: serviceTitle } : serviceTitle,
  description:
    serviceGuide?.metaDescription ??
    "Find the right USA visa route from Pakistan: B1/B2 Visitor or F1 Student. DS-160, Embassy Islamabad interview prep, checklists & timelines.",
  keywords: [
    "usa visa from pakistan",
    "us visa documentation pakistan",
    "ds-160 pakistan",
  ],
  alternates: {
    canonical: `${SITE_URL}/services/usa-visa-from-pakistan/`,
  },
  openGraph: {
    url: `${SITE_URL}/services/usa-visa-from-pakistan/`,
    title: "USA Visa from Pakistan | Travelaxis",
    description:
      "Document preparation for USA B1/B2 visitor and F1 student visa applicants in Pakistan.",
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
            { name: "USA Visa from Pakistan", path: "/services/usa-visa-from-pakistan" },
          ]),
          serviceJsonLd({
            name: "USA Visa Documentation from Pakistan",
            description:
              "Document preparation and interview-readiness support for USA B1/B2 visitor and F1 student visa applicants in Pakistan.",
            path: "/services/usa-visa-from-pakistan",
            serviceType: "USA visa documentation consultancy",
          }),
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: usaVisaFaqs.map((faq) => ({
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
      <UsaVisaFromPakistanPage guide={<VisitVisaGuide guideKey="service-usa" faqSchema={false} />} />
    </>
  );
}
