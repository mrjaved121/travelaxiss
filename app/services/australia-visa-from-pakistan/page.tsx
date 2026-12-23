import type { Metadata } from "next";
import AustraliaVisaFromPakistanPage from "@/components/pages/AustraliaVisaFromPakistanPage";
import VisitVisaGuide from "@/components/VisitVisaGuide";
import { australiaVisaFaqs } from "@/components/data/australiaVisaFaqs";
import { JsonLd } from "@/components/seo/JsonLd";
import { getVisitVisaGuide } from "@/lib/data/visit-visa-guides";
import { breadcrumbJsonLd, serviceJsonLd } from "@/lib/seo/schema";
import { DEFAULT_OG_IMAGE, SITE_URL } from "@/lib/seo/site";

const serviceGuide = getVisitVisaGuide("service-australia");
const serviceTitle = serviceGuide?.metaTitle ?? "Australia Visa from Pakistan: Visitor Visa 600 Help";

export const metadata: Metadata = {
  title: serviceGuide?.metaTitle && serviceTitle.length > 52 ? { absolute: serviceTitle } : serviceTitle,
  description:
    serviceGuide?.metaDescription ??
    "Australia visa from Pakistan: Visitor visa (subclass 600) checklist, timelines and how to apply, plus free information on student and partner routes.",
  keywords: [
    "australia visa from pakistan",
    "australia visa documentation pakistan",
    "australia partner visa from pakistan",
  ],
  alternates: {
    canonical: `${SITE_URL}/services/australia-visa-from-pakistan/`,
  },
  openGraph: {
    url: `${SITE_URL}/services/australia-visa-from-pakistan/`,
    title: "Australia Visa from Pakistan | Travelaxis",
    description:
      "Document preparation for Australia Visitor visa applicants in Pakistan.",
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
            { name: "Australia Visa from Pakistan", path: "/services/australia-visa-from-pakistan" },
          ]),
          serviceJsonLd({
            name: "Australia Visa Documentation from Pakistan",
            description:
              "Document preparation and application support for Australia Visitor visa applicants in Pakistan.",
            path: "/services/australia-visa-from-pakistan",
            serviceType: "Australia visa documentation consultancy",
          }),
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: australiaVisaFaqs.map((faq) => ({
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
      <AustraliaVisaFromPakistanPage guide={<VisitVisaGuide guideKey="service-australia" faqSchema={false} />} />
    </>
  );
}
